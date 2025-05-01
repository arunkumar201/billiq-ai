import { Button } from '@billiq/ui/components/ui/button';

export default function ApiReferencePage() {
  return (
    <>
      {/* title or header */}
      <div className="flex flex-col items-center justify-center h-fit">
        <h1 className="text-4xl font-bold">API Reference</h1>
        <p className="text-lg">Use our API to integrate Billiq with your existing systems.</p>
        <Button>Get Started</Button>
      </div>
    </>
  );
}
