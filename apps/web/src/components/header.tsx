import { ModeToggle } from '@/components/mode-toggle';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold">BillIQ</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center space-x-6">
            <Link
              href="/features"
              className="text-sm font-medium transition-colors hover:text-foreground/80"
            >
              Features
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-medium transition-colors hover:text-foreground/80"
            >
              Pricing
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium transition-colors hover:text-foreground/80"
            >
              Blog
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <ModeToggle />
            <Link
              href="/login"
              className="text-sm font-medium transition-colors hover:text-foreground/80"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 text-sm font-medium"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
