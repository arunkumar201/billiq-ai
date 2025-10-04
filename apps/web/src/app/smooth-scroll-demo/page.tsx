import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smooth Scroll Demo | Billiq AI",
  description: "Smooth scrolling demonstration page",
};

export default function SmoothScrollDemoPage() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-16">
        <section className="text-center">
          <h1 className="text-4xl font-bold mb-4">Smooth Scroll Demo</h1>
          <p className="text-lg text-muted-foreground">
            A demonstration of smooth scrolling behavior
          </p>
        </section>

        {Array.from({ length: 10 }, (_, i) => (
          <section key={i} className="py-16 border-b">
            <h2 className="text-2xl font-semibold mb-4">Section {i + 1}</h2>
            <p className="text-muted-foreground">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
