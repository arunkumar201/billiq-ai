import Link from 'next/link';
export default async function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-background to-muted">
      <div className="container relative flex flex-col items-center justify-center gap-8 px-4 py-16">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Welcome to Billiq
          </h1>
          <p className="max-w-[42rem] text-muted-foreground sm:text-xl sm:leading-8">
            Streamline your billing and invoicing process with our powerful platform
          </p>
        </div>

        <div className="grid w-full max-w-md gap-6">
          {/* navbar */}
          <div className="flex items-center justify-between">
            <Link href="/auth/sign-in">Sign in</Link>
            <Link href="auth/sign-up">Sign up</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
