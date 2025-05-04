import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Licenses",
  description: "Open source licenses and attributions for Billiq",
};

interface License {
  name: string;
  version: string;
  license: string;
  url: string;
}

export default function LicensesPage() {
  // Sample licenses - in a real app, these would be generated from your dependencies
  const licenses: License[] = [
    {
      name: "React",
      version: "18.2.0",
      license: "MIT",
      url: "https://github.com/facebook/react",
    },
    {
      name: "Next.js",
      version: "14.0.3",
      license: "MIT",
      url: "https://github.com/vercel/next.js",
    },
    {
      name: "Tailwind CSS",
      version: "3.3.0",
      license: "MIT",
      url: "https://github.com/tailwindlabs/tailwindcss",
    },
    {
      name: "Framer Motion",
      version: "10.16.4",
      license: "MIT",
      url: "https://github.com/framer/motion",
    },
    {
      name: "Lucide React",
      version: "0.294.0",
      license: "ISC",
      url: "https://github.com/lucide-icons/lucide",
    },
    {
      name: "Radix UI",
      version: "1.0.0",
      license: "MIT",
      url: "https://github.com/radix-ui/primitives",
    },
    {
      name: "Zod",
      version: "3.22.4",
      license: "MIT",
      url: "https://github.com/colinhacks/zod",
    },
    {
      name: "Zustand",
      version: "4.4.6",
      license: "MIT",
      url: "https://github.com/pmndrs/zustand",
    },
  ];

  return (
    <div className="container max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="relative">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 h-64 w-64 rounded-full bg-chart-4/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 -translate-x-1/3 translate-y-1/3 h-64 w-64 rounded-full bg-chart-1/5 blur-3xl" />

        {/* Content */}
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            Open Source Licenses
          </h1>
          <p className="text-muted-foreground mb-10">
            Billiq is built on the shoulders of giants. We're grateful to the open source community
            for their contributions.
          </p>

          <div className="space-y-8">
            <div className="prose prose-gray dark:prose-invert max-w-none">
              <p>
                This page lists the open source software we use to build and run Billiq. Each
                project's license requires us to include their copyright and permission notice.
              </p>
            </div>

            <div className="bg-card/50 border border-border/50 rounded-xl overflow-hidden backdrop-blur-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50 bg-muted/50">
                      <th className="px-6 py-3 text-left font-medium">Package</th>
                      <th className="px-6 py-3 text-left font-medium">Version</th>
                      <th className="px-6 py-3 text-left font-medium">License</th>
                      <th className="px-6 py-3 text-left font-medium">URL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {licenses.map((lib) => (
                      <tr key={lib.name} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{lib.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{lib.version}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                            {lib.license}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <a
                            href={lib.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:text-primary/80 underline"
                          >
                            GitHub
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="prose prose-gray dark:prose-invert max-w-none">
              <h2>MIT License</h2>
              <p className="text-muted-foreground text-sm">
                Most of the libraries we use are licensed under the MIT License, which permits use,
                modification, and distribution with attribution.
              </p>

              <div className="bg-muted/30 p-4 rounded-lg text-sm">
                <p>
                  Permission is hereby granted, free of charge, to any person obtaining a copy of
                  this software and associated documentation files (the "Software"), to deal in the
                  Software without restriction, including without limitation the rights to use,
                  copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the
                  Software, and to permit persons to whom the Software is furnished to do so,
                  subject to the following conditions:
                </p>
                <p className="mt-2">
                  The above copyright notice and this permission notice shall be included in all
                  copies or substantial portions of the Software.
                </p>
                <p className="mt-2">
                  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
                  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
                  FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
                  COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN
                  AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
                  WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
            <Link href="/" className="text-primary hover:text-primary/80">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
