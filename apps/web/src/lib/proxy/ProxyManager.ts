import { Proxy as DbProxy, PrismaClient } from "@billiq/database";
import { RedisClientType } from "redis";
import { v4 as uuidv4 } from "uuid";
import { connectRedis, getRedisClient } from "../redis";

export interface ProxyConfig {
  protocol: "http" | "https" | "socks4" | "socks5";
  host: string;
  port: number;
  username?: string;
  password?: string;
  country?: string;
}

export interface ProxyDetails {
  id: string;
  url: string;
  healthy: boolean;
  lastUsed: Date | null;
  failureCount: number;
  responseTime: number | null;
  lockedBy: string | null;
  lockedUntil: Date | null;
  lastHealthCheck: Date | null;
  protocol: string;
  host: string;
  port: number;
  username: string | null;
  password: string | null;
}

export class ProxyManager {
  private prisma: PrismaClient;
  private redis: RedisClientType | undefined;
  private instanceId: string;
  private readonly MAX_FAILURE_COUNT = 3;
  private readonly FAILURE_COOLDOWN = 10 * 60 * 1000;
  private readonly PROXY_LOCK_DURATION = 30 * 1000; // 30 seconds
  private readonly HEALTH_CHECK_INTERVAL = 5 * 60 * 1000; // 5 minutes
  private readonly HEALTH_CHECK_TIMEOUT = 10 * 1000; // 10 seconds

  private constructor() {
    this.prisma = new PrismaClient();
    this.instanceId = `proxy-manager-${uuidv4()}`;
  }

  private static instance: ProxyManager;

  public static getInstance(): ProxyManager {
    if (!ProxyManager.instance) {
      ProxyManager.instance = new ProxyManager();
      ProxyManager.instance.initialize();
    }
    return ProxyManager.instance;
  }

  public async initialize(): Promise<void> {
    await connectRedis();
    this.redis = await getRedisClient();
    // Initialize Redis connection
    if (this.redis && !this.redis.isOpen) {
      await this.redis.connect();
    }
    await this.healthCheckAllProxies();
  }

  private async healthCheckAllProxies(): Promise<void> {
    const proxies = await this.prisma.proxy.findMany();

    await Promise.all(
      proxies.map(async (proxy) => {
        const isHealthy = await this.checkProxyHealth(proxy);
        const now = new Date();

        await this.prisma.proxy.update({
          where: { id: proxy.id },
          data: {
            healthy: isHealthy,
            lastHealthCheck: now,
            ...(isHealthy ? { failureCount: 0 } : { failureCount: { increment: 1 } }),
          },
        });
      }),
    );
  }

  private async checkProxyHealth(proxy: DbProxy): Promise<boolean> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.HEALTH_CHECK_TIMEOUT);

    try {
      const startTime = Date.now();
      const response = await fetch("http://httpbin.org/ip", {
        method: "GET",
        signal: controller.signal,
        cache: "no-store",
        headers: { "User-Agent": "ProxyHealthChecker/1.0" },
      });

      clearTimeout(timeoutId);
      const responseTime = Date.now() - startTime;

      await this.prisma.proxy.update({
        where: { id: proxy.id },
        data: { responseTime },
      });

      return response.ok;
    } catch (error) {
      clearTimeout(timeoutId);
      return false;
    }
  }
  public async getNextProxy(): Promise<ProxyDetails | null> {
    if (!this.redis) {
      this.redis = await getRedisClient();
    }

    const now = new Date();
    const lockedUntil = new Date(Date.now() + this.PROXY_LOCK_DURATION);

    try {
      const proxy = await this.prisma.$transaction(async (tx) => {
        // Find and lock an available proxy
        const availableProxy = await tx.proxy.findFirst({
          where: {
            healthy: true,
            OR: [{ lockedUntil: null }, { lockedUntil: { lt: now } }],
            failureCount: { lt: this.MAX_FAILURE_COUNT },
          },
          orderBy: [{ failureCount: "asc" }, { lastUsed: "asc" }],
        });

        if (!availableProxy) return null;

        // Update the proxy to mark it as locked
        const updatedProxy = await tx.proxy.update({
          where: { id: availableProxy.id },
          data: {
            lockedBy: this.instanceId,
            lockedUntil,
            lastUsed: now,
          },
        });

        if (!this.redis) {
          this.redis = await getRedisClient();
        }

        await this.redis.set(
          `proxy:lock:${availableProxy.id}`,
          JSON.stringify({
            lockedBy: this.instanceId,
            lockedUntil: lockedUntil.toISOString(),
          }),
          { PX: this.PROXY_LOCK_DURATION },
        );

        return {
          id: updatedProxy.id,
          url: updatedProxy.url,
          healthy: updatedProxy.healthy,
          lastUsed: updatedProxy.lastUsed,
          failureCount: updatedProxy.failureCount,
          responseTime: updatedProxy.responseTime,
          lockedBy: updatedProxy.lockedBy,
          lockedUntil: updatedProxy.lockedUntil,
          lastHealthCheck: updatedProxy.lastHealthCheck,
          protocol: updatedProxy.protocol,
          host: updatedProxy.host,
          port: updatedProxy.port,
          username: updatedProxy.username,
          password: updatedProxy.password,
        };
      });

      return proxy;
    } catch (error) {
      console.error("Error getting next proxy:", error);
      throw error;
    }
  }

  public async releaseProxy(proxyId: string): Promise<void> {
    if (!this.redis) {
      this.redis = await getRedisClient();
    }
    try {
      await Promise.all([
        this.prisma.proxy.update({
          where: { id: proxyId },
          data: {
            lockedBy: null,
            lockedUntil: null,
          },
        }),
        this.redis.del(`proxy:lock:${proxyId}`),
      ]);
    } catch (error) {
      console.error("Error releasing proxy:", error);
      throw error;
    }
  }

  public async markProxyAsFailed(proxyId: string): Promise<void> {
    if (!this.redis) {
      this.redis = await getRedisClient();
    }
    await this.prisma.proxy.update({
      where: { id: proxyId },
      data: {
        failureCount: { increment: 1 },
        healthy: false,
        lockedBy: null,
        lockedUntil: null,
      },
    });
    await this.redis.del(`proxy:lock:${proxyId}`);
  }

  public async markProxyAsSuccessful(proxyId: string): Promise<void> {
    if (!this.redis) {
      this.redis = await getRedisClient();
    }
    await this.prisma.proxy.update({
      where: { id: proxyId },
      data: {
        failureCount: 0,
        healthy: true,
        lockedBy: null,
        lockedUntil: null,
      },
    });
    await this.redis.del(`proxy:lock:${proxyId}`);
  }

  public async addProxy(config: ProxyConfig): Promise<void> {
    const url = `${config.protocol}://${config.host}:${config.port}`;

    await this.prisma.proxy.upsert({
      where: { url },
      create: {
        url,
        protocol: config.protocol,
        host: config.host,
        port: config.port,
        username: config.username,
        password: config.password,
      },
      update: {
        protocol: config.protocol,
        host: config.host,
        port: config.port,
        username: config.username,
        password: config.password,
        healthy: true,
        failureCount: 0,
      },
    });
  }

  public async removeProxy(proxyId: string): Promise<void> {
    if (!this.redis) {
      this.redis = await getRedisClient();
    }
    await Promise.all([
      this.prisma.proxy.delete({ where: { id: proxyId } }),
      this.redis.del(`proxy:lock:${proxyId}`),
    ]);
  }

  public async getProxyStats() {
    const [total, healthy, unhealthy, allProxies] = await Promise.all([
      this.prisma.proxy.count(),
      this.prisma.proxy.count({ where: { healthy: true } }),
      this.prisma.proxy.count({ where: { healthy: false } }),
      this.prisma.proxy.findMany({
        where: { healthy: true },
        select: {
          id: true,
          url: true,
          protocol: true,
          host: true,
          port: true,
          username: true,
          password: true,
          failureCount: true,
          responseTime: true,
          lastUsed: true,
          lockedBy: true,
          lockedUntil: true,
          lastHealthCheck: true,
        },
      }),
    ]);

    const avgResponseTime = await this.prisma.proxy.aggregate({
      _avg: { responseTime: true },
      where: { healthy: true, responseTime: { not: null } },
    });

    return {
      total,
      healthy,
      unhealthy,
      averageResponseTime: avgResponseTime._avg.responseTime || 0,
      proxies: allProxies,
    };
  }

  public async close(): Promise<void> {
    if (!this.redis) {
      this.redis = await getRedisClient();
    }
    await Promise.all([this.prisma.$disconnect(), this.redis.quit()]);
  }
}

export const proxyManager = ProxyManager.getInstance();
