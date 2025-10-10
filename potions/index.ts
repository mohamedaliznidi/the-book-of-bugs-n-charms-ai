import { nextjsDashboard } from './templates/nextjs-dashboard';
import { stripeCheckout } from './templates/stripe-checkout';
import { aiChatbot } from './templates/ai-chatbot';
import { reactNativeApp } from './templates/react-native-app';
import type { Potion, PotionSearchFilters } from './types';

export const POTIONS: Potion[] = [
  nextjsDashboard,
  stripeCheckout,
  aiChatbot,
  reactNativeApp,
];

export function getAllPotions(): Potion[] {
  return POTIONS;
}

export function getPotionById(id: string): Potion | undefined {
  return POTIONS.find(potion => potion.id === id);
}

export function searchPotions(query: string, filters?: PotionSearchFilters): Potion[] {
  let results = POTIONS;

  // Apply filters
  if (filters) {
    if (filters.category) {
      results = results.filter(potion => potion.category === filters.category);
    }
    
    if (filters.difficulty) {
      results = results.filter(potion => potion.difficulty === filters.difficulty);
    }
    
    if (filters.stack && filters.stack.length > 0) {
      results = results.filter(potion => 
        filters.stack!.some(tech => 
          potion.stack.some(potionTech => 
            potionTech.toLowerCase().includes(tech.toLowerCase())
          )
        )
      );
    }
    
    if (filters.features && filters.features.length > 0) {
      results = results.filter(potion => 
        filters.features!.some(feature => 
          potion.features.some(potionFeature => 
            potionFeature.toLowerCase().includes(feature.toLowerCase())
          )
        )
      );
    }
    
    if (filters.tags && filters.tags.length > 0) {
      results = results.filter(potion => 
        potion.tags && filters.tags!.some(tag => 
          potion.tags!.some(potionTag => 
            potionTag.toLowerCase().includes(tag.toLowerCase())
          )
        )
      );
    }
  }

  // Apply text search
  if (query.trim()) {
    const searchTerm = query.toLowerCase();
    results = results.filter(potion => 
      potion.name.toLowerCase().includes(searchTerm) ||
      potion.description.toLowerCase().includes(searchTerm) ||
      potion.stack.some(tech => tech.toLowerCase().includes(searchTerm)) ||
      potion.features.some(feature => feature.toLowerCase().includes(searchTerm)) ||
      (potion.tags && potion.tags.some(tag => tag.toLowerCase().includes(searchTerm)))
    );
  }

  return results;
}

export function getUniqueCategories(): string[] {
  const categories = POTIONS
    .map(potion => potion.category)
    .filter((category): category is NonNullable<typeof category> => category !== undefined);
  return [...new Set(categories)];
}

export function getUniqueStackTechnologies(): string[] {
  const technologies = POTIONS
    .flatMap(potion => potion.stack);
  return [...new Set(technologies)].sort();
}

export function getUniqueFeatures(): string[] {
  const features = POTIONS
    .flatMap(potion => potion.features);
  return [...new Set(features)].sort();
}

export function getUniqueTags(): string[] {
  const tags = POTIONS
    .flatMap(potion => potion.tags || []);
  return [...new Set(tags)].sort();
}

// Export types for use in other files
export type { Potion, PotionSearchFilters, PotionCombination, AlchemistQuery, SetupGuide } from './types';
