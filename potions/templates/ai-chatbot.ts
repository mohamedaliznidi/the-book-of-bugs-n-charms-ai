import type { Potion } from '../types';

export const aiChatbot: Potion = {
  id: 'ai-chatbot',
  name: 'AI Chatbot with Vercel AI SDK',
  description: 'Intelligent chatbot with streaming responses, conversation memory, and multiple AI provider support',
  stack: ['Vercel AI SDK', 'OpenAI', 'Next.js', 'React', 'TypeScript'],
  features: ['Streaming responses', 'Conversation memory', 'Multiple AI providers', 'Function calling', 'Chat UI'],
  repo: 'https://github.com/vercel/ai-chatbot',
  category: 'ai',
  difficulty: 'intermediate',
  tags: ['ai', 'chatbot', 'openai', 'streaming', 'llm'],
  author: 'Vercel',
  lastUpdated: '2024-01-20',
  stars: 12000,
  license: 'MIT',
  demo: 'https://chat.vercel.ai',
  documentation: 'https://sdk.vercel.ai',
  requirements: {
    node: '>=18.0.0',
    npm: '>=8.0.0',
    os: ['Windows', 'macOS', 'Linux']
  },
  installSteps: [
    'npm install ai @ai-sdk/openai @ai-sdk/react',
    'npm install zod (for function calling schemas)',
    'Set up OpenAI API key',
    'Create chat API route',
    'Implement streaming chat UI',
    'Add conversation persistence',
    'Configure function calling tools',
    'Test with various prompts'
  ],
  envVars: [
    {
      name: 'OPENAI_API_KEY',
      description: 'Your OpenAI API key',
      required: true,
      example: 'sk-...'
    },
    {
      name: 'ANTHROPIC_API_KEY',
      description: 'Your Anthropic API key (optional)',
      required: false,
      example: 'sk-ant-...'
    },
    {
      name: 'DATABASE_URL',
      description: 'Database URL for conversation persistence',
      required: false,
      example: 'postgresql://...'
    }
  ]
};
