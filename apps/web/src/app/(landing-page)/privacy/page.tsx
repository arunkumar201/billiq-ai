import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Billiq - How we handle your data and protect your privacy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="relative">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />

        {/* Content */}
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mb-10">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="lead">
              At Billiq, we take your privacy seriously. This Privacy Policy describes how your
              personal information is collected, used, and shared when you visit or make a purchase
              from our website.
            </p>

            <h2>Information We Collect</h2>
            <p>
              When you visit the Site, we automatically collect certain information about your
              device, including information about your web browser, IP address, time zone, and some
              of the cookies that are installed on your device.
            </p>

            <h2>How We Use Your Information</h2>
            <p>
              We use the information that we collect generally to fulfill any orders placed through
              the Site (including processing your payment information, arranging for shipping, and
              providing you with invoices and/or order confirmations). Additionally, we use this
              information to:
            </p>
            <ul>
              <li>Communicate with you</li>
              <li>Screen our orders for potential risk or fraud</li>
              <li>
                When in line with the preferences you have shared with us, provide you with
                information or advertising relating to our products or services
              </li>
              <li>Improve and optimize our Site</li>
            </ul>

            <h2>Data Retention</h2>
            <p>
              When you place an order through the Site, we will maintain your Order Information for
              our records unless and until you ask us to delete this information.
            </p>

            <h2>Changes</h2>
            <p>
              We may update this privacy policy from time to time in order to reflect, for example,
              changes to our practices or for other operational, legal or regulatory reasons.
            </p>

            <h2>Contact Us</h2>
            <p>
              For more information about our privacy practices, if you have questions, or if you
              would like to make a complaint, please contact us by e-mail at{" "}
              <a
                href="mailto:privacy@billiq.ai"
                className="text-primary hover:text-primary/80 underline"
              >
                privacy@billiq.ai
              </a>
              .
            </p>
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
