import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "App Background Pattern | Billiq AI",
  description: "Background pattern demonstration for the application",
};

export default function AppBgPatternPage() {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">App Background Patterns</h1>
          <p className="text-lg text-gray-600">
            Various background pattern demonstrations for the application
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Gradient Pattern</h3>
            <div className="h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded" />
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Dot Pattern</h3>
            <div
              className="h-32 bg-gray-100 rounded"
              style={{
                backgroundImage: "radial-gradient(circle, #6366f1 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Grid Pattern</h3>
            <div
              className="h-32 bg-gray-100 rounded"
              style={{
                backgroundImage:
                  "linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Wave Pattern</h3>
            <div className="h-32 bg-gradient-to-r from-cyan-400 to-blue-500 rounded relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
