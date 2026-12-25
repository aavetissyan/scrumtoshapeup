import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-[720px] mx-auto px-6 py-24">
        <p className="text-sm uppercase tracking-wide text-foreground/60 mb-3">
          404
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
          This page wandered off the cycle
        </h1>
        <p className="text-lg text-foreground/75 mb-8 leading-relaxed">
          The link may be outdated, or the chapter may have moved. Head back to
          the guide overview and pick up where you left off.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Back to the guide
          </Link>
          <Link
            href="/shape-up-101/"
            className="inline-flex items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            Start with Shape Up 101
          </Link>
        </div>
      </main>
    </div>
  );
}
