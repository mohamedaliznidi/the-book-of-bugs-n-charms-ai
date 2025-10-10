export interface Potion {
  id: string;
  name: string;
  description: string;
  stack: string[];
  features: string[];
  repo: string;
  mixins?: string[];
  installSteps: string[];
  category?: 'frontend' | 'fullstack' | 'backend' | 'mobile' | 'ai' | 'devtools';
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  tags?: string[];
  author?: string;
  lastUpdated?: string;
  stars?: number;
  downloads?: number;
  license?: string;
  documentation?: string;
  demo?: string;
  screenshots?: string[];
  requirements?: {
    node?: string;
    npm?: string;
    os?: string[];
  };
  envVars?: {
    name: string;
    description: string;
    required: boolean;
    example?: string;
  }[];
}

export interface PotionSearchFilters {
  category?: string;
  stack?: string[];
  features?: string[];
  difficulty?: string;
  tags?: string[];
}

export interface PotionCombination {
  potions: Potion[];
  combinedStack: string[];
  combinedFeatures: string[];
  combinedInstallSteps: string[];
  conflicts?: string[];
  recommendations?: string[];
}

export interface AlchemistQuery {
  userRequirements: string;
  constraints?: string[];
  preferences?: {
    stack?: string[];
    difficulty?: string;
    timeline?: string;
  };
}

export interface SetupGuide {
  title: string;
  description: string;
  potions: Potion[];
  steps: {
    title: string;
    description: string;
    commands?: string[];
    files?: {
      path: string;
      content: string;
    }[];
    notes?: string[];
  }[];
  envVars: {
    name: string;
    description: string;
    required: boolean;
    example?: string;
  }[];
  nextSteps?: string[];
  troubleshooting?: {
    issue: string;
    solution: string;
  }[];
}
