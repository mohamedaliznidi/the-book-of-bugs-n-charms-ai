import type { Potion } from '../types';

export const nextjsDashboard: Potion = {
  id: 'nextjs-dashboard',
  name: 'Next.js Dashboard',
  description: 'Modern dashboard template with Next.js, shadcn/ui, and Supabase integration',
  stack: ['Next.js', 'React', 'TypeScript', 'Shadcn/ui', 'Supabase', 'Tailwind CSS'],
  features: ['Authentication', 'Dashboard', 'Dark mode', 'Responsive design', 'Real-time data'],
  repo: 'https://github.com/shadcn-ui/next-template',
  mixins: ['stripe-checkout', 'ai-chatbot'],
  category: 'fullstack',
  difficulty: 'intermediate',
  tags: ['dashboard', 'admin', 'saas', 'template'],
  author: 'shadcn',
  lastUpdated: '2024-01-15',
  stars: 15000,
  license: 'MIT',
  demo: 'https://ui.shadcn.com',
  documentation: 'https://ui.shadcn.com/docs',
  requirements: {
    node: '>=18.0.0',
    npm: '>=8.0.0',
    os: ['Windows', 'macOS', 'Linux']
  },
  installSteps: [
    'npx create-next-app@latest my-dashboard --typescript --tailwind --eslint',
    'cd my-dashboard',
    'npx shadcn-ui@latest init',
    'npx shadcn-ui@latest add button card input label',
    'npm install @supabase/supabase-js',
    'npm install @supabase/auth-helpers-nextjs',
    'npm install lucide-react',
    'Set up environment variables: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY',
    'Run: npm run dev'
  ],
  envVars: [
    {
      name: 'NEXT_PUBLIC_SUPABASE_URL',
      description: 'Your Supabase project URL',
      required: true,
      example: 'https://your-project.supabase.co'
    },
    {
      name: 'NEXT_PUBLIC_SUPABASE_ANON_KEY',
      description: 'Your Supabase anonymous key',
      required: true,
      example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
    },
    {
      name: 'SUPABASE_SERVICE_ROLE_KEY',
      description: 'Your Supabase service role key (for server-side operations)',
      required: false,
      example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
    }
  ]
};
