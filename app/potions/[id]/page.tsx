import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Star, Download, Copy, MessageCircle, Zap, Settings, Tag, FileText } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonVariants } from '@/components/ui/button';
import { getPotionById } from '@/potions';
import { AlchemistChat } from '@/components/alchemist-chat';
import { SetupGuideGenerator } from '@/components/setup-guide-generator';

interface PotionPageProps {
  params: Promise<{ id: string }>;
}

export default async function PotionPage({ params }: PotionPageProps) {
  const { id } = await params;
  const potion = getPotionById(id);

  if (!potion) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-fd-background">
      {/* Header */}
      <div className="border-b bg-fd-card">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/potions"
              className={cn(
                buttonVariants({ color: 'ghost', size: 'sm' }),
                'mb-4 gap-2'
              )}
            >
              <ArrowLeft className="size-4" />
              Back to Potions
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-fd-foreground mb-2">
                  {potion.name}
                </h1>
                <p className="text-lg text-fd-muted-foreground mb-4">
                  {potion.description}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {potion.category && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-fd-accent text-fd-accent-foreground text-sm">
                      <Tag className="size-3" />
                      {potion.category}
                    </span>
                  )}
                  {potion.difficulty && (
                    <span className={cn(
                      'px-3 py-1 rounded-md text-sm font-medium',
                      potion.difficulty === 'beginner' && 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                      potion.difficulty === 'intermediate' && 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
                      potion.difficulty === 'advanced' && 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    )}>
                      {potion.difficulty}
                    </span>
                  )}
                  {potion.stars && (
                    <div className="flex items-center gap-1 text-sm text-fd-muted-foreground">
                      <Star className="size-4" />
                      {potion.stars.toLocaleString()} stars
                    </div>
                  )}
                  {potion.author && (
                    <span className="text-sm text-fd-muted-foreground">
                      by {potion.author}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={potion.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ color: 'primary' }),
                    'gap-2'
                  )}
                >
                  <ExternalLink className="size-4" />
                  View Repository
                </a>
                {potion.demo && (
                  <a
                    href={potion.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ color: 'outline' }),
                      'gap-2'
                    )}
                  >
                    <ExternalLink className="size-4" />
                    Live Demo
                  </a>
                )}
                {potion.documentation && (
                  <a
                    href={potion.documentation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ color: 'ghost' }),
                      'gap-2'
                    )}
                  >
                    <ExternalLink className="size-4" />
                    Docs
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Tech Stack */}
              <section>
                <h2 className="text-xl font-semibold text-fd-foreground mb-4">Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {potion.stack.map(tech => (
                    <span
                      key={tech}
                      className="px-3 py-2 bg-fd-muted text-fd-muted-foreground rounded-md font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {/* Features */}
              <section>
                <h2 className="text-xl font-semibold text-fd-foreground mb-4 flex items-center gap-2">
                  <Zap className="size-5" />
                  Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {potion.features.map(feature => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 p-3 border border-fd-border rounded-md"
                    >
                      <div className="size-2 bg-fd-primary rounded-full" />
                      <span className="text-fd-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Installation Steps */}
              <section>
                <h2 className="text-xl font-semibold text-fd-foreground mb-4 flex items-center gap-2">
                  <Settings className="size-5" />
                  Installation Steps
                </h2>
                <div className="space-y-3">
                  {potion.installSteps.map((step, index) => (
                    <div
                      key={index}
                      className="flex gap-4 p-4 border border-fd-border rounded-md"
                    >
                      <div className="flex-shrink-0 size-6 bg-fd-primary text-fd-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-fd-foreground">{step}</p>
                        {step.includes('npm ') || step.includes('npx ') || step.includes('yarn ') && (
                          <button
                            onClick={() => navigator.clipboard.writeText(step)}
                            className={cn(
                              buttonVariants({ color: 'ghost', size: 'sm' }),
                              'mt-2 gap-2'
                            )}
                          >
                            <Copy className="size-3" />
                            Copy command
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Environment Variables */}
              {potion.envVars && potion.envVars.length > 0 && (
                <section>
                  <h2 className="text-xl font-semibold text-fd-foreground mb-4">Environment Variables</h2>
                  <div className="space-y-3">
                    {potion.envVars.map(envVar => (
                      <div
                        key={envVar.name}
                        className="p-4 border border-fd-border rounded-md"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <code className="px-2 py-1 bg-fd-muted text-fd-muted-foreground rounded text-sm font-mono">
                            {envVar.name}
                          </code>
                          {envVar.required && (
                            <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-xs rounded">
                              Required
                            </span>
                          )}
                        </div>
                        <p className="text-fd-muted-foreground text-sm mb-2">
                          {envVar.description}
                        </p>
                        {envVar.example && (
                          <div className="mt-2">
                            <p className="text-xs text-fd-muted-foreground mb-1">Example:</p>
                            <code className="block px-3 py-2 bg-fd-muted text-fd-muted-foreground rounded text-sm font-mono">
                              {envVar.name}={envVar.example}
                            </code>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Mixins */}
              {potion.mixins && potion.mixins.length > 0 && (
                <section>
                  <h2 className="text-xl font-semibold text-fd-foreground mb-4">Compatible Mixins</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {potion.mixins.map(mixin => (
                      <Link
                        key={mixin}
                        href={`/potions/${mixin}`}
                        className="p-3 border border-fd-border rounded-md hover:border-fd-primary/50 transition-colors"
                      >
                        <span className="text-fd-foreground hover:text-fd-primary">
                          {mixin}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Setup Guide Generator */}
              <div className="border border-fd-border rounded-lg p-4">
                <h3 className="font-semibold text-fd-foreground mb-4 flex items-center gap-2">
                  <FileText className="size-5" />
                  Setup Guide
                </h3>
                <p className="text-sm text-fd-muted-foreground mb-4">
                  Generate a complete, downloadable setup guide for this potion.
                </p>
                <SetupGuideGenerator
                  potionIds={[potion.id]}
                  potionNames={[potion.name]}
                />
              </div>

              {/* Alchemist Chat */}
              <div className="border border-fd-border rounded-lg p-4">
                <h3 className="font-semibold text-fd-foreground mb-4 flex items-center gap-2">
                  <MessageCircle className="size-5" />
                  Ask the Alchemist
                </h3>
                <p className="text-sm text-fd-muted-foreground mb-4">
                  Get personalized guidance for implementing this potion in your project.
                </p>
                <AlchemistChat potionId={potion.id} />
              </div>

              {/* Quick Info */}
              <div className="border border-fd-border rounded-lg p-4">
                <h3 className="font-semibold text-fd-foreground mb-4">Quick Info</h3>
                <div className="space-y-3 text-sm">
                  {potion.license && (
                    <div className="flex justify-between">
                      <span className="text-fd-muted-foreground">License:</span>
                      <span className="text-fd-foreground">{potion.license}</span>
                    </div>
                  )}
                  {potion.lastUpdated && (
                    <div className="flex justify-between">
                      <span className="text-fd-muted-foreground">Updated:</span>
                      <span className="text-fd-foreground">{potion.lastUpdated}</span>
                    </div>
                  )}
                  {potion.requirements?.node && (
                    <div className="flex justify-between">
                      <span className="text-fd-muted-foreground">Node.js:</span>
                      <span className="text-fd-foreground">{potion.requirements.node}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Tags */}
              {potion.tags && potion.tags.length > 0 && (
                <div className="border border-fd-border rounded-lg p-4">
                  <h3 className="font-semibold text-fd-foreground mb-4">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {potion.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-fd-muted text-fd-muted-foreground text-xs rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
