import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const title = searchParams.get("title") || "BilliqAI - All-in-One AI Generation Studio";
    const description =
      searchParams.get("description") || "Create stunning AI content with our unified platform";
    const _type = searchParams.get("type") || "default";

    return new ImageResponse(
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1a1a1a",
          backgroundImage: `
              radial-gradient(circle at 25px 25px, rgba(52, 152, 219, 0.3) 2%, transparent 0%),
              radial-gradient(circle at 75px 75px, rgba(155, 89, 182, 0.3) 2%, transparent 0%)
            `,
          backgroundSize: "100px 100px",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {/* Logo/Brand Section */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: 40,
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              backgroundColor: "#3498db",
              borderRadius: "12px",
              marginRight: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: "bold",
              color: "white",
            }}
          >
            B
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: "700",
              color: "white",
              letterSpacing: "-0.02em",
            }}
          >
            BilliqAI
          </div>
        </div>

        {/* Main Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            maxWidth: 900,
            padding: "0 40px",
          }}
        >
          <h1
            style={{
              fontSize: 64,
              fontWeight: "800",
              lineHeight: 1.1,
              marginBottom: 24,
              background: "linear-gradient(135deg, #3498db 0%, #9b59b6 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            {/* biome-ignore lint/style/useTemplate: <explanation> */}
            {title.length > 50 ? title?.substring(0, 50) + "..." : title}
          </h1>

          <p
            style={{
              fontSize: 24,
              color: "#a0a0a0",
              lineHeight: 1.4,
              marginBottom: 40,
              maxWidth: 700,
            }}
          >
            {/* biome-ignore lint/style/useTemplate: <explanation> */}
            {description.length > 100 ? `${description.substring(0, 100)}...` : description}
          </p>

          {/* Feature Pills */}
          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {["AI Images", "AI Videos", "Voice Synthesis", "Custom Agents"].map((feature) => (
              <div
                key={feature}
                style={{
                  backgroundColor: "rgba(52, 152, 219, 0.2)",
                  border: "1px solid rgba(52, 152, 219, 0.4)",
                  borderRadius: "20px",
                  padding: "8px 16px",
                  fontSize: 16,
                  color: "#3498db",
                  fontWeight: "600",
                }}
              >
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 40,
            display: "flex",
            alignItems: "center",
            fontSize: 18,
            color: "#666",
          }}
        >
          billiq.ai
        </div>
      </div>,
      {
        width: 1200,
        height: 630,
      },
    );
  } catch (e: any) {
    console.log(`Failed to generate OG image: ${e.message}`);
    return new Response("Failed to generate the image", {
      status: 500,
    });
  }
}
