import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Billiq - Our agreements and policies for using our platform',
};

export default function TermsOfServicePage() {
  return (
    <div className="container max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="relative">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />

        {/* Content */}
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
            Terms of Service
          </h1>
          <p className="text-muted-foreground mb-10">
            Last updated:{' '}
            {new Date().toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="lead">
              These Terms of Service govern your use of the Billiq platform. By accessing or using
              our service, you agree to be bound by these Terms.
            </p>

            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Billiq service, you acknowledge that you have read,
              understood, and agree to be bound by these Terms of Service.
            </p>

            <h2>2. Description of Service</h2>
            <p>
              Billiq provides an AI-powered billing and invoicing platform designed to help
              businesses automate their financial operations. We reserve the right to modify,
              suspend, or discontinue any aspect of the service at any time.
            </p>

            <h2>3. User Accounts</h2>
            <p>
              To access certain features of our service, you may be required to create an account.
              You are responsible for maintaining the confidentiality of your account information
              and for all activities that occur under your account.
            </p>

            <h2>4. User Responsibilities</h2>
            <p>
              You agree to use our service only for lawful purposes and in accordance with these
              Terms. You are prohibited from:
            </p>
            <ul>
              <li>Using the service to violate any applicable law or regulation</li>
              <li>Attempting to gain unauthorized access to other user accounts or our systems</li>
              <li>Uploading any harmful or malicious code</li>
              <li>Interfering with the proper functioning of the service</li>
            </ul>

            <h2>5. Intellectual Property</h2>
            <p>
              The service and its original content, features, and functionality are owned by Billiq
              and are protected by international copyright, trademark, and other intellectual
              property laws.
            </p>

            <h2>6. Payment Terms</h2>
            <p>
              Certain aspects of our service may require payment. By subscribing to a paid plan, you
              agree to pay all fees associated with the plan you select. We reserve the right to
              change our pricing at any time.
            </p>

            <h2>7. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Billiq shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages resulting from your use or
              inability to use the service.
            </p>

            <h2>8. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the
              state of California, without regard to its conflict of law provisions.
            </p>

            <h2>9. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. We will provide notice of
              significant changes by posting the updated Terms on our website.
            </p>

            <h2>10. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at{' '}
              <a
                href="mailto:legal@billiq.ai"
                className="text-primary hover:text-primary/80 underline"
              >
                legal@billiq.ai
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
