import { getAllPotions, getPotionById, searchPotions } from '@/potions';
import type { Potion, PotionCombination, AlchemistQuery, SetupGuide } from '@/potions';

/**
 * Find potions based on a natural language query
 */
export function findPotions(query: string): Potion[] {
  // Extract keywords from the query
  const keywords = extractKeywords(query);
  
  // Search for potions using extracted keywords
  const results = searchPotions(query);
  
  // If no direct results, try fuzzy matching
  if (results.length === 0) {
    return fuzzySearchPotions(keywords);
  }
  
  return results;
}

/**
 * Score a potion against user requirements using simple heuristics
 */
export function scorePotionAgainstUsecase(
  potion: Potion, 
  userRequirements: string
): number {
  let score = 0;
  const requirements = userRequirements.toLowerCase();
  
  // Check if potion name matches requirements
  if (requirements.includes(potion.name.toLowerCase())) {
    score += 30;
  }
  
  // Check stack technologies
  potion.stack.forEach(tech => {
    if (requirements.includes(tech.toLowerCase())) {
      score += 20;
    }
  });
  
  // Check features
  potion.features.forEach(feature => {
    if (requirements.includes(feature.toLowerCase())) {
      score += 15;
    }
  });
  
  // Check category
  if (potion.category && requirements.includes(potion.category)) {
    score += 10;
  }
  
  // Check tags
  potion.tags?.forEach(tag => {
    if (requirements.includes(tag.toLowerCase())) {
      score += 10;
    }
  });
  
  // Check description
  const descriptionWords = potion.description.toLowerCase().split(' ');
  const requirementWords = requirements.split(' ');
  const commonWords = descriptionWords.filter(word => 
    requirementWords.includes(word) && word.length > 3
  );
  score += commonWords.length * 5;
  
  return Math.min(score, 100); // Cap at 100
}

/**
 * Combine multiple potions into a cohesive setup
 */
export function combinePotions(potionIds: string[]): PotionCombination {
  const potions = potionIds.map(id => getPotionById(id)).filter(Boolean) as Potion[];
  
  if (potions.length === 0) {
    throw new Error('No valid potions found');
  }
  
  // Combine stacks and remove duplicates
  const combinedStack = [...new Set(potions.flatMap(p => p.stack))];
  
  // Combine features and remove duplicates
  const combinedFeatures = [...new Set(potions.flatMap(p => p.features))];
  
  // Merge installation steps intelligently
  const combinedInstallSteps = mergeInstallationSteps(potions);
  
  // Detect potential conflicts
  const conflicts = detectConflicts(potions);
  
  // Generate recommendations
  const recommendations = generateRecommendations(potions);
  
  return {
    potions,
    combinedStack,
    combinedFeatures,
    combinedInstallSteps,
    conflicts,
    recommendations
  };
}

/**
 * Generate a detailed setup guide for selected potions
 */
export function generateSetupGuideStructure(
  selectedPotions: Potion[],
  userConstraints?: string[]
): Omit<SetupGuide, 'steps'> {
  const title = generateGuideTitle(selectedPotions);
  const description = generateGuideDescription(selectedPotions);
  
  // Combine environment variables
  const envVars = selectedPotions
    .flatMap(p => p.envVars || [])
    .filter((envVar, index, arr) => 
      arr.findIndex(e => e.name === envVar.name) === index
    );
  
  // Generate next steps
  const nextSteps = generateNextSteps(selectedPotions);
  
  // Generate troubleshooting tips
  const troubleshooting = generateTroubleshooting(selectedPotions);
  
  return {
    title,
    description,
    potions: selectedPotions,
    envVars,
    nextSteps,
    troubleshooting
  };
}

/**
 * Rank potions based on user query using LLM-like scoring
 */
export function rankPotionsForQuery(query: string, potions: Potion[]): Potion[] {
  const scoredPotions = potions.map(potion => ({
    potion,
    score: scorePotionAgainstUsecase(potion, query)
  }));
  
  return scoredPotions
    .sort((a, b) => b.score - a.score)
    .map(item => item.potion);
}

// Helper functions

function extractKeywords(query: string): string[] {
  const stopWords = ['i', 'want', 'need', 'a', 'an', 'the', 'with', 'for', 'and', 'or'];
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(word => word.length > 2 && !stopWords.includes(word));
}

function fuzzySearchPotions(keywords: string[]): Potion[] {
  const allPotions = getAllPotions();
  
  return allPotions.filter(potion => {
    const searchText = [
      potion.name,
      potion.description,
      ...potion.stack,
      ...potion.features,
      ...(potion.tags || [])
    ].join(' ').toLowerCase();
    
    return keywords.some(keyword => searchText.includes(keyword));
  });
}

function mergeInstallationSteps(potions: Potion[]): string[] {
  const steps: string[] = [];
  const seenCommands = new Set<string>();
  
  // Group similar commands
  const npmInstalls: string[] = [];
  const otherSteps: string[] = [];
  
  potions.forEach(potion => {
    potion.installSteps.forEach(step => {
      if (step.startsWith('npm install') || step.startsWith('yarn add')) {
        const packages = step.replace(/^(npm install|yarn add)\s+/, '');
        if (!seenCommands.has(packages)) {
          npmInstalls.push(packages);
          seenCommands.add(packages);
        }
      } else if (!seenCommands.has(step)) {
        otherSteps.push(step);
        seenCommands.add(step);
      }
    });
  });
  
  // Combine npm installs
  if (npmInstalls.length > 0) {
    steps.push(`npm install ${npmInstalls.join(' ')}`);
  }
  
  // Add other steps
  steps.push(...otherSteps);
  
  return steps;
}

function detectConflicts(potions: Potion[]): string[] {
  const conflicts: string[] = [];
  
  // Check for conflicting frameworks
  const frameworks = ['React', 'Vue', 'Angular', 'Svelte'];
  const usedFrameworks = potions
    .flatMap(p => p.stack)
    .filter(tech => frameworks.includes(tech));
  
  if (new Set(usedFrameworks).size > 1) {
    conflicts.push(`Multiple frontend frameworks detected: ${[...new Set(usedFrameworks)].join(', ')}`);
  }
  
  // Check for conflicting CSS frameworks
  const cssFrameworks = ['Tailwind CSS', 'Bootstrap', 'Material-UI', 'Chakra UI'];
  const usedCssFrameworks = potions
    .flatMap(p => p.stack)
    .filter(tech => cssFrameworks.includes(tech));
  
  if (new Set(usedCssFrameworks).size > 1) {
    conflicts.push(`Multiple CSS frameworks detected: ${[...new Set(usedCssFrameworks)].join(', ')}`);
  }
  
  return conflicts;
}

function generateRecommendations(potions: Potion[]): string[] {
  const recommendations: string[] = [];
  
  // Check if authentication is needed
  const hasAuth = potions.some(p => 
    p.features.some(f => f.toLowerCase().includes('auth'))
  );
  
  if (!hasAuth && potions.length > 1) {
    recommendations.push('Consider adding authentication for a complete application');
  }
  
  // Check for database needs
  const hasDatabase = potions.some(p => 
    p.stack.some(tech => ['Supabase', 'Firebase', 'MongoDB', 'PostgreSQL'].includes(tech))
  );
  
  if (!hasDatabase && potions.some(p => p.category === 'fullstack')) {
    recommendations.push('Consider adding a database solution for data persistence');
  }
  
  // Check for testing
  const hasTesting = potions.some(p => 
    p.features.some(f => f.toLowerCase().includes('test'))
  );
  
  if (!hasTesting) {
    recommendations.push('Consider adding testing setup for better code quality');
  }
  
  return recommendations;
}

function generateGuideTitle(potions: Potion[]): string {
  if (potions.length === 1) {
    return `${potions[0].name} Setup Guide`;
  }
  
  const mainPotion = potions[0];
  const additionalCount = potions.length - 1;
  
  return `${mainPotion.name} with ${additionalCount} Integration${additionalCount > 1 ? 's' : ''}`;
}

function generateGuideDescription(potions: Potion[]): string {
  const features = [...new Set(potions.flatMap(p => p.features))];
  const stack = [...new Set(potions.flatMap(p => p.stack))];
  
  return `Complete setup guide for building an application with ${stack.slice(0, 3).join(', ')}${stack.length > 3 ? ` and ${stack.length - 3} more technologies` : ''}. This guide covers ${features.slice(0, 3).join(', ')}${features.length > 3 ? ` and ${features.length - 3} more features` : ''}.`;
}

function generateNextSteps(potions: Potion[]): string[] {
  const steps = [
    'Test your application thoroughly',
    'Set up continuous integration/deployment',
    'Configure monitoring and analytics',
    'Optimize for production deployment',
    'Add comprehensive documentation'
  ];
  
  // Add specific next steps based on potions
  if (potions.some(p => p.features.includes('Authentication'))) {
    steps.unshift('Configure user roles and permissions');
  }
  
  if (potions.some(p => p.stack.includes('Stripe'))) {
    steps.unshift('Set up webhook endpoints for payment processing');
  }
  
  return steps.slice(0, 5);
}

function generateTroubleshooting(potions: Potion[]): { issue: string; solution: string }[] {
  const troubleshooting = [
    {
      issue: 'Build errors during installation',
      solution: 'Ensure you have the correct Node.js version installed and clear npm cache with `npm cache clean --force`'
    },
    {
      issue: 'Environment variables not loading',
      solution: 'Check that your .env file is in the project root and restart your development server'
    }
  ];
  
  // Add specific troubleshooting based on potions
  if (potions.some(p => p.stack.includes('Supabase'))) {
    troubleshooting.push({
      issue: 'Supabase connection issues',
      solution: 'Verify your Supabase URL and API keys are correct and that your database is accessible'
    });
  }
  
  if (potions.some(p => p.stack.includes('Stripe'))) {
    troubleshooting.push({
      issue: 'Stripe webhook verification failing',
      solution: 'Ensure your webhook secret is correctly configured and matches your Stripe dashboard settings'
    });
  }
  
  return troubleshooting;
}
