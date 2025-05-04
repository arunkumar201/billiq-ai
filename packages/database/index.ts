import { PrismaClient } from "./generated/client";
declare global {
  // eslint-disable-next-line no-var
  var cachedPrisma: PrismaClient | undefined;
}

const createPrismaClient = () => {
  return new PrismaClient({
    datasources: { db: { url: process.env.DATABASE_URL } },
    ...(process.env.DEBUG === "1" && {
      log: ["query", "info"],
    }),
  });
};

export const db: PrismaClient =
  globalThis.cachedPrisma ||
  (() => {
    const client = createPrismaClient();

    if (process.env.NODE_ENV === "development") {
      globalThis.cachedPrisma = client;
    }

    return client;
  })();

export * from "./generated/client";
