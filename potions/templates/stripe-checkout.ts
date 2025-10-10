import type { Potion } from '../types';

export const stripeCheckout: Potion = {
  id: 'stripe-checkout',
  name: 'Stripe Checkout Integration',
  description: 'Complete Stripe payment integration with checkout, webhooks, and subscription management',
  stack: ['Stripe', 'Next.js', 'TypeScript', 'Webhook handling'],
  features: ['Payment processing', 'Subscription management', 'Webhook handling', 'Customer portal', 'Invoice generation'],
  repo: 'https://github.com/stripe/stripe-samples',
  category: 'fullstack',
  difficulty: 'intermediate',
  tags: ['payments', 'stripe', 'subscription', 'saas'],
  author: 'Stripe',
  lastUpdated: '2024-01-10',
  stars: 8500,
  license: 'MIT',
  demo: 'https://stripe.com/docs/checkout/quickstart',
  documentation: 'https://stripe.com/docs',
  requirements: {
    node: '>=16.0.0',
    npm: '>=7.0.0',
    os: ['Windows', 'macOS', 'Linux']
  },
  installSteps: [
    'npm install stripe @stripe/stripe-js',
    'npm install @types/stripe --save-dev',
    'Create Stripe account and get API keys',
    'Set up webhook endpoint in Stripe dashboard',
    'Configure environment variables',
    'Implement checkout session creation',
    'Set up webhook handler for payment events',
    'Test with Stripe test cards'
  ],
  envVars: [
    {
      name: 'STRIPE_SECRET_KEY',
      description: 'Your Stripe secret key',
      required: true,
      example: 'sk_test_...'
    },
    {
      name: 'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY',
      description: 'Your Stripe publishable key',
      required: true,
      example: 'pk_test_...'
    },
    {
      name: 'STRIPE_WEBHOOK_SECRET',
      description: 'Webhook endpoint secret for verifying webhook signatures',
      required: true,
      example: 'whsec_...'
    }
  ]
};
