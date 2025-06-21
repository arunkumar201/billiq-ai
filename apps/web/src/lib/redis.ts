import { createClient, RedisClientType } from "redis";

class RedisClientWrapper {
  private static instance: RedisClientType | null = null;
  private static connectionPromise: Promise<void> | null = null;

  private constructor() {}

  public static async getInstance(): Promise<RedisClientType> {
    if (!RedisClientWrapper.instance) {
      RedisClientWrapper.instance = createClient({
        url: process.env.REDIS_URL || "redis://localhost:6379",
        socket: {
          reconnectStrategy: (retries) => {
            if (retries > 10) {
              console.error("Too many Redis connection attempts");
              return new Error("Max retries reached");
            }
            return Math.min(retries * 100, 5000);
          },
        },
      });

      RedisClientWrapper.instance.on("error", (err) => {
        console.error("Redis Client Error:", err);
      });

      RedisClientWrapper.instance.on("connect", () => {
        console.log("Redis connected");
      });

      RedisClientWrapper.instance.on("end", () => {
        console.log("Redis connection closed");
      });

      RedisClientWrapper.instance.on("ready", () => {
        console.log("Redis client ready");
      });
    }

    return RedisClientWrapper.instance;
  }

  public static async connect(): Promise<void> {
    if (!RedisClientWrapper.connectionPromise) {
      RedisClientWrapper.connectionPromise = (async () => {
        const client = await RedisClientWrapper.getInstance();
        if (!client.isOpen) {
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
}

export const getRedisClient = (): Promise<RedisClientType> => RedisClientWrapper.getInstance();
export const connectRedis = (): Promise<void> => RedisClientWrapper.connect();
export const disconnectRedis = (): Promise<void> => RedisClientWrapper.disconnect();
