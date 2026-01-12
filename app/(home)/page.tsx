import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col justify-center text-center animated-container">
      <h1 className="mb-4 text-2xl font-bold animate-fade-in-down">
        The Book of Spells & Charms
      </h1>
      <p
        className="text-fd-muted-foreground mb-8 animate-fade-in-up"
        style={{ animationDelay: '0.5s' }}
      >
        Your magical guide to web development and beyond
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link
          href="/grimoire"
          className="link-style"
          style={{ animationDelay: '1s' }}
        >
          📚 Browse the Grimoire
        </Link>
        <span
          className="text-fd-muted-foreground hidden sm:inline animate-fade-in-up"
          style={{ animationDelay: '1s' }}
        >
          •
        </span>
        <Link
          href="/potions"
          className="link-style"
          style={{ animationDelay: '1.2s' }}
        >
          🧪 Explore Potions
        </Link>
      </div>

      <p
        className="text-sm text-fd-muted-foreground mt-8 max-w-2xl mx-auto animate-fade-in-up"
        style={{ animationDelay: '1.5s' }}
      >
        Discover structured templates, magical combinations, and AI-powered guidance
        for your next development project.
      </p>
    </main>
  );
}
