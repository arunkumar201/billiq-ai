import { type ProxyDetails, proxyManager } from "@/lib/proxy/ProxyManager";
import { type NextRequest, NextResponse } from "next/server";
import { STATIC_PROXIES } from "scripts/seedProxies";
import { z } from "zod";

const proxySchema = z.object({
  secret: z.string().min(1, "Secret is required"),
  country: z.string().optional(),
});

function constructProxyUrl(
  proxy: {
    protocol: string;
    host: string;
    port: number;
    username?: string | null;
    password?: string | null;
  },
  country?: string,
): string {
  const { protocol, host, port, username, password } = proxy;
  const auth = username && password ? `${username}:${password}@` : "";
  const countryPrefix = country ? `${country}.` : "";
  return `${protocol}://${auth}${countryPrefix}${host}:${port}`;
}

export async function GET(req: NextRequest) {
  try {
    const params = Object.fromEntries(req.nextUrl.searchParams);
    const validation = proxySchema.safeParse(params);
    const isSeed = req.nextUrl.searchParams.get("seed") === "true";

    if (isSeed) {
      await seedProxies();
      return NextResponse.json({
        status: "success",
        data: {
          message: "Proxies seeded successfully",
        },
      });
    }

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid request", details: validation.error.issues },
        { status: 400 },
      );
    }

    const { secret, country } = validation.data;

    if (secret !== process.env.PROXY_SECRET) {
      return NextResponse.json({ error: "Invalid proxy secret" }, { status: 403 });
    }

    const stats = await proxyManager.getProxyStats();
    const currentProxy = await proxyManager.getNextProxy();
    console.log("Current Proxy:", currentProxy);
    let proxies = currentProxy ? [currentProxy] : [];

    if (!proxies.length) {
      proxies = [...stats.proxies] as ProxyDetails[];
      console.log("Proxies:", proxies);
    }
    const proxiesWithUrls = proxies?.map((proxy) => ({
      ...proxy,
      url: constructProxyUrl(proxy),
      countryUrl: country ? constructProxyUrl(proxy, country) : undefined,
    }));

    const { proxies: _, ...proxyStats } = stats;
    return NextResponse.json({
      status: "success",
      data: {
        stats: proxyStats,
        proxies: proxiesWithUrls,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Error in proxy API:", error);
    return NextResponse.json(
      {
        status: "error",
        error: "Internal server error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    );
  }
}

//post req - for unlock and relase
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { secret, proxyId } = body;

    if (secret !== process.env.PROXY_SECRET) {
      return NextResponse.json({ error: "Invalid proxy secret" }, { status: 403 });
    }
    if (proxyId.trim().length === 0) {
      return NextResponse.json({ error: "Invalid proxy ID" }, { status: 400 });
    }

    await proxyManager.releaseProxy(proxyId);
    return NextResponse.json({
      status: "success",
      data: {
        message: "Proxy released successfully",
      },
    });
  } catch (error: unknown) {
    console.error("Error in proxy API:", error);
    const message =
      typeof error === "object" && error !== null && "message" in error
        ? String((error as { message?: unknown }).message)
        : "Internal server error";
    return NextResponse.json(
      {
        status: "error",
        error: message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    );
  }
}

export async function seedProxies() {
  let isInitialized = false;

  try {
    if (!isInitialized) {
      await proxyManager.initialize();
      isInitialized = true;
    }

    for (const proxy of STATIC_PROXIES) {
      await proxyManager.addProxy(proxy);
      console.log(`Added proxy: ${proxy.protocol}://${proxy.host}:${proxy.port}`);
    }

    console.log("Successfully seeded proxies");
  } catch (error) {
    console.error("Failed to seed proxies:", error);
    throw error;
  }
}
