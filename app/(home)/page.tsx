import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col justify-center text-center">
      <h1 className="mb-4 text-2xl font-bold">The Book of Spells & Charms</h1>
      <p className="text-fd-muted-foreground mb-8">
        Your magical guide to web development and beyond
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link
          href="/grimoire"
          className="text-fd-foreground font-semibold underline hover:text-fd-primary transition-colors"
        >
          📚 Browse the Grimoire
        </Link>
        <span className="text-fd-muted-foreground hidden sm:inline">•</span>
        <Link
          href="/potions"
          className="text-fd-foreground font-semibold underline hover:text-fd-primary transition-colors"
        >
          🧪 Explore Potions
        </Link>
      </div>

      <p className="text-sm text-fd-muted-foreground mt-8 max-w-2xl mx-auto">
        Discover structured templates, magical combinations, and AI-powered guidance
        for your next development project.
      </p>
    </main>
  );
}
