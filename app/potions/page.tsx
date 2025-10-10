'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, Star, ExternalLink, Tag, Zap } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonVariants } from '@/components/ui/button';
import { getAllPotions, searchPotions, getUniqueCategories, getUniqueStackTechnologies } from '@/potions';
import type { PotionSearchFilters } from '@/potions';

export default function PotionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<PotionSearchFilters>({});
  const [showFilters, setShowFilters] = useState(false);

  const allPotions = getAllPotions();
  const categories = getUniqueCategories();
  const technologies = getUniqueStackTechnologies();

  const filteredPotions = useMemo(() => {
    return searchPotions(searchQuery, filters);
  }, [searchQuery, filters]);

  const handleFilterChange = (key: keyof PotionSearchFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value === prev[key] ? undefined : value
    }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-fd-background">
      {/* Header */}
      <div className="border-b bg-fd-card">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-fd-foreground mb-4">
              🧪 Potions Library
            </h1>
            <p className="text-lg text-fd-muted-foreground mb-6">
              Structured templates and magical combinations for your next project
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-fd-muted-foreground size-5" />
              <input
                type="text"
                placeholder="Search potions by name, technology, or feature..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-fd-border rounded-lg bg-fd-background text-fd-foreground placeholder:text-fd-muted-foreground focus:outline-none focus:ring-2 focus:ring-fd-ring"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="sticky top-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-fd-foreground">Filters</h3>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={cn(
                    buttonVariants({ size: 'icon-sm', color: 'ghost' }),
                    'lg:hidden'
                  )}
                >
                  <Filter className="size-4" />
                </button>
              </div>

              <div className={cn(
                'space-y-6',
                showFilters ? 'block' : 'hidden lg:block'
              )}>
                {/* Category Filter */}
                <div>
                  <h4 className="font-medium text-fd-foreground mb-2">Category</h4>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <button
                        key={category}
                        onClick={() => handleFilterChange('category', category)}
                        className={cn(
                          'w-full text-left px-3 py-2 rounded-md text-sm transition-colors',
                          filters.category === category
                            ? 'bg-fd-primary text-fd-primary-foreground'
                            : 'text-fd-muted-foreground hover:text-fd-foreground hover:bg-fd-accent'
                        )}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Difficulty Filter */}
                <div>
                  <h4 className="font-medium text-fd-foreground mb-2">Difficulty</h4>
                  <div className="space-y-2">
                    {['beginner', 'intermediate', 'advanced'].map(difficulty => (
                      <button
                        key={difficulty}
                        onClick={() => handleFilterChange('difficulty', difficulty)}
                        className={cn(
                          'w-full text-left px-3 py-2 rounded-md text-sm transition-colors capitalize',
                          filters.difficulty === difficulty
                            ? 'bg-fd-primary text-fd-primary-foreground'
                            : 'text-fd-muted-foreground hover:text-fd-foreground hover:bg-fd-accent'
                        )}
                      >
                        {difficulty}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {(Object.keys(filters).length > 0 || searchQuery) && (
                  <button
                    onClick={clearFilters}
                    className={cn(
                      buttonVariants({ color: 'outline', size: 'sm' }),
                      'w-full'
                    )}
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Potions Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-fd-muted-foreground">
                {filteredPotions.length} potion{filteredPotions.length !== 1 ? 's' : ''} found
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPotions.map(potion => (
                <Link
                  key={potion.id}
                  href={`/potions/${potion.id}`}
                  className="group block"
                >
                  <div className="h-full border border-fd-border rounded-lg bg-fd-card hover:shadow-lg transition-all duration-200 hover:border-fd-primary/50">
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-fd-foreground group-hover:text-fd-primary transition-colors">
                            {potion.name}
                          </h3>
                          <p className="text-sm text-fd-muted-foreground mt-1">
                            {potion.description}
                          </p>
                        </div>
                        {potion.stars && (
                          <div className="flex items-center gap-1 text-xs text-fd-muted-foreground">
                            <Star className="size-3" />
                            {potion.stars > 1000 ? `${Math.floor(potion.stars / 1000)}k` : potion.stars}
                          </div>
                        )}
                      </div>

                      {/* Category & Difficulty */}
                      <div className="flex items-center gap-2 mb-4">
                        {potion.category && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-fd-accent text-fd-accent-foreground text-xs">
                            <Tag className="size-3" />
                            {potion.category}
                          </span>
                        )}
                        {potion.difficulty && (
                          <span className={cn(
                            'px-2 py-1 rounded-md text-xs font-medium',
                            potion.difficulty === 'beginner' && 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                            potion.difficulty === 'intermediate' && 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
                            potion.difficulty === 'advanced' && 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          )}>
                            {potion.difficulty}
                          </span>
                        )}
                      </div>

                      {/* Stack */}
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-1">
                          {potion.stack.slice(0, 4).map(tech => (
                            <span
                              key={tech}
                              className="px-2 py-1 bg-fd-muted text-fd-muted-foreground text-xs rounded"
                            >
                              {tech}
                            </span>
                          ))}
                          {potion.stack.length > 4 && (
                            <span className="px-2 py-1 bg-fd-muted text-fd-muted-foreground text-xs rounded">
                              +{potion.stack.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mb-4">
                        <div className="flex items-center gap-1 mb-2">
                          <Zap className="size-3 text-fd-muted-foreground" />
                          <span className="text-xs font-medium text-fd-muted-foreground">Features</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {potion.features.slice(0, 3).map(feature => (
                            <span
                              key={feature}
                              className="text-xs text-fd-muted-foreground"
                            >
                              {feature}
                            </span>
                          )).reduce((prev, curr, index) => [
                            ...prev,
                            index > 0 && <span key={`sep-${index}`} className="text-fd-muted-foreground">•</span>,
                            curr
                          ], [] as React.ReactNode[])}
                          {potion.features.length > 3 && (
                            <>
                              <span className="text-fd-muted-foreground">•</span>
                              <span className="text-xs text-fd-muted-foreground">
                                +{potion.features.length - 3} more
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-fd-border">
                        <span className="text-xs text-fd-muted-foreground">
                          {potion.author}
                        </span>
                        <ExternalLink className="size-4 text-fd-muted-foreground group-hover:text-fd-primary transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredPotions.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-fd-foreground mb-2">No potions found</h3>
                <p className="text-fd-muted-foreground mb-4">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
                <button
                  onClick={clearFilters}
                  className={cn(buttonVariants({ color: 'primary' }))}
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
