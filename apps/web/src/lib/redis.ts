import Redis, { type RedisOptions } from "ioredis";

class RedisClientWrapper {
  private static instance: Redis | null = null;
  private static connectionPromise: Promise<void> | null = null;

  private constructor() {}

  public static async getInstance(): Promise<Redis> {
    if (!RedisClientWrapper.instance) {
      const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";

      const options: RedisOptions = {
        enableReadyCheck: false,
        lazyConnect: true,
        connectTimeout: 10000,
        commandTimeout: 5000,
        keepAlive: 0,
        maxRetriesPerRequest: 3,
        family: 4,
      };

      RedisClientWrapper.instance = new Redis(redisUrl, options);

      RedisClientWrapper.instance.on("error", (err) => {
        console.error("Redis Client Error:", err);
      });

      RedisClientWrapper.instance.on("connect", () => {
        console.log("✅ Redis connected");
      });

      RedisClientWrapper.instance.on("ready", () => {
        console.log("✅ Redis client ready");
      });

      RedisClientWrapper.instance.on("close", () => {
        console.log("❌ Redis connection closed");
      });

      RedisClientWrapper.instance.on("reconnecting", () => {
        console.log("♻️ Redis reconnecting...");
      });
    }

    return RedisClientWrapper.instance;
  }

  public static async connect(): Promise<void> {
    if (!RedisClientWrapper.connectionPromise) {
      RedisClientWrapper.connectionPromise = (async () => {
        const client = await RedisClientWrapper.getInstance();
        if (client.status !== "ready" && client.status !== "connecting") {
          await client.connect();
        }
      })();
    }

    return RedisClientWrapper.connectionPromise;
  }

  public static async disconnect(): Promise<void> {
    if (RedisClientWrapper.instance) {
      await RedisClientWrapper.instance.quit();
      RedisClientWrapper.instance = null;
      RedisClientWrapper.connectionPromise = null;
    }
  }

  public static getConnectionStatus(): string | null {
    return RedisClientWrapper.instance?.status || null;
  }

  public static async cleanup(): Promise<void> {
    if (RedisClientWrapper.instance) {
      try {
        await RedisClientWrapper.instance.disconnect();
      } catch (err) {
        console.error("Error during Redis cleanup:", err);
      } finally {
        RedisClientWrapper.instance = null;
        RedisClientWrapper.connectionPromise = null;
      }
    }
  }
}

export const getRedisClient = (): Promise<Redis> => RedisClientWrapper.getInstance();
export const connectRedis = (): Promise<void> => RedisClientWrapper.connect();
export const disconnectRedis = (): Promise<void> => RedisClientWrapper.disconnect();
export const cleanupRedis = (): Promise<void> => RedisClientWrapper.cleanup();
export const getRedisStatus = (): string | null => RedisClientWrapper.getConnectionStatus();
