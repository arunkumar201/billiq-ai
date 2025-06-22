import { proxyManager } from "@/lib/proxy/ProxyManager";

export const STATIC_PROXIES = [
  {
    protocol: "http" as const,
    host: "proxy1.provider.com",
    port: 8080,
    username: "user1",
    password: "pass1",
  },
  {
    protocol: "http" as const,
    host: "proxy2.provider.com",
    port: 8080,
    username: "user2",
    password: "pass2",
  },
];

async function seedProxies() {
  try {
    await proxyManager.initialize();

    for (const proxy of STATIC_PROXIES) {
      await proxyManager.addProxy(proxy);
      console.log(`Added proxy: ${proxy.protocol}://${proxy.host}:${proxy.port}`);
    }

    console.log("Successfully seeded proxies");
  } catch (error) {
    console.error("Failed to seed proxies:", error);
    process.exit(1);
  } finally {
    await proxyManager.close();
  }
}
