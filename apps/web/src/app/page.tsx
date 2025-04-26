'use client';
import { authClient } from '@/lib/auth-client';

import { Button } from '@billiq/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@billiq/ui/card';
import { ArrowRight, CheckCircle2, Github } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

const features = [
  'Smart invoice generation',
  'Automated payment tracking',
  'Real-time financial insights',
  'Multi-currency support',
  'Customizable templates',
  'Secure payment processing',
];

export default function Home() {
  const session = authClient.useSession();
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 py-24 text-center bg-gradient-to-b from-background via-background/80 to-background/40">
        <div className="mx-auto max-w-3xl space-y-8">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Streamline Your{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Billing
            </span>{' '}
            Process
          </h1>
          <p className="mx-auto max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            Transform your billing and invoicing workflow with our powerful platform. Save time,
            reduce errors, and get paid faster.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            {session?.data ? (
              <div className="flex flex-col items-center gap-4">
                <div className="flex gap-2">
                  <Button size="lg" asChild>
                    <Link href="/">
                      Go to Dashboard
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={async () => {
                      try {
                        setIsSigningOut(true);
                        await authClient.signOut();
                        router.push('/auth/sign-in');
                      } catch (error) {
                        console.error(error);
                        toast.error('Failed to sign out');
                      } finally {
                        setIsSigningOut(false);
                      }
                    }}
                    disabled={isSigningOut}
                  >
                    Sign Out
                  </Button>
                </div>

                <div className="mt-4 text-sm text-muted-foreground">
                  <p className="font-bold">
                    Welcome back,
                    <span className="text-primary"> {session?.data?.user?.name}</span>
                  </p>
                  <p className="text-muted-foreground">{session?.data?.user?.email}</p>
                </div>
              </div>
            ) : (
              <>
                <Button size="lg" asChild>
                  <Link href="/auth/sign-up">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/auth/sign-in">Sign In</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature} className="bg-card/50 backdrop-blur-sm transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <CheckCircle2 className="mr-2 h-5 w-5 text-primary" />
                  {feature}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="border-t">
        <div className="container mx-auto px-4 py-24">
          <div className="flex flex-col items-center gap-8 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Ready to get started?
            </h2>
            <p className="mx-auto max-w-[42rem] leading-normal text-muted-foreground sm:text-lg sm:leading-8">
              Join thousands of businesses that use Billiq to streamline their billing process.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/auth/sign-up">Create Account</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="https://github.com/your-repo" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  Star on GitHub
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Billiq. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
                Terms
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
