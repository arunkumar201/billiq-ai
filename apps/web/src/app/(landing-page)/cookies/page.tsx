import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy for Billiq - How we use cookies and similar technologies",
};

export default function CookiePolicyPage() {
  return (
    <div className="container max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="relative">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 h-64 w-64 rounded-full bg-indigo-500/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 h-64 w-64 rounded-full bg-teal-500/5 blur-3xl" />

        {/* Content */}
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            Cookie Policy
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
              This Cookie Policy explains how Billiq uses cookies and similar technologies to
              recognize you when you visit our website. It explains what these technologies are and
              why we use them, as well as your rights to control our use of them.
            </p>

            <h2>What are cookies?</h2>
            <p>
              Cookies are small data files that are placed on your computer or mobile device when
              you visit a website. Cookies are widely used by website owners in order to make their
              websites work, or to work more efficiently, as well as to provide reporting
              information.
            </p>

            <h2>Why do we use cookies?</h2>
            <p>
              We use cookies for several reasons. Some cookies are required for technical reasons in
              order for our Website to operate, and we refer to these as "essential" or "strictly
              necessary" cookies. Other cookies also enable us to track and target the interests of
              our users to enhance the experience on our Website. Third parties serve cookies
              through our Website for advertising, analytics and other purposes.
            </p>

            <h2>Types of cookies we use</h2>
            <p>
              The specific types of cookies served through our Website and the purposes they perform
              include:
            </p>

            <h3>Essential Cookies</h3>
            <p>
              These cookies are strictly necessary to provide you with services available through
              our Website and to use some of its features, such as access to secure areas.
            </p>

            <h3>Performance and Functionality Cookies</h3>
            <p>
              These cookies are used to enhance the performance and functionality of our Website but
              are non-essential to their use. However, without these cookies, certain functionality
              may become unavailable.
            </p>

            <h3>Analytics and Customization Cookies</h3>
            <p>
              These cookies collect information that is used either in aggregate form to help us
              understand how our Website is being used or how effective our marketing campaigns are,
              or to help us customize our Website for you.
            </p>

            <h3>Advertising Cookies</h3>
            <p>
              These cookies are used to make advertising messages more relevant to you. They perform
              functions like preventing the same ad from continuously reappearing, ensuring that ads
              are properly displayed for advertisers, and in some cases selecting advertisements
              that are based on your interests.
            </p>

            <h2>How can you control cookies?</h2>
            <p>
              You have the right to decide whether to accept or reject cookies. You can exercise
              your cookie rights by setting your preferences in the Cookie Consent Manager. The
              Cookie Consent Manager allows you to select which categories of cookies you accept or
              reject. Essential cookies cannot be rejected as they are strictly necessary to provide
              you with services.
            </p>
            <p>
              You can also set or amend your web browser controls to accept or refuse cookies. If
              you choose to reject cookies, you may still use our website though your access to some
              functionality and areas of our website may be restricted.
            </p>

            <h2>Updates to this Cookie Policy</h2>
            <p>
              We may update this Cookie Policy from time to time in order to reflect, for example,
              changes to the cookies we use or for other operational, legal or regulatory reasons.
              Please therefore re-visit this Cookie Policy regularly to stay informed about our use
              of cookies and related technologies.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about our use of cookies or other technologies, please email
              us at{" "}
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
