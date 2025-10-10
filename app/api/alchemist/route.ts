import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { convertToModelMessages, streamText, tool } from 'ai';
import { z } from 'zod';
import { 
  findPotions, 
  scorePotionAgainstUsecase, 
  combinePotions, 
  generateSetupGuideStructure,
  rankPotionsForQuery 
} from '@/app/potions/agent';
import { getAllPotions, getPotionById } from '@/potions';

export const runtime = 'edge';

const openai = createOpenAICompatible({
  name: 'inkeep',
  apiKey: process.env.INKEEP_API_KEY,
  baseURL: 'https://api.inkeep.com/v1',
});

const findPotionsTool = tool({
  description: 'Find potions based on user requirements and use case description',
  inputSchema: z.object({
    query: z.string().describe('User requirements or use case description'),
    maxResults: z.number().optional().default(5).describe('Maximum number of potions to return')
  }),
  execute: async ({ query, maxResults }) => {
    const potions = findPotions(query);
    const rankedPotions = rankPotionsForQuery(query, potions);
    return {
      potions: rankedPotions.slice(0, maxResults || 5),
      totalFound: potions.length
    };
  }
});

const scorePotionTool = tool({
  description: 'Score how well a specific potion matches user requirements',
  inputSchema: z.object({
    potionId: z.string().describe('ID of the potion to score'),
    userRequirements: z.string().describe('User requirements to score against')
  }),
  execute: async ({ potionId, userRequirements }) => {
    const potion = getPotionById(potionId);
    if (!potion) {
      return { error: 'Potion not found' };
    }

    const score = scorePotionAgainstUsecase(potion, userRequirements);
    return {
      potion,
      score,
      recommendation: score > 70 ? 'Highly recommended' :
                     score > 40 ? 'Good match' : 'Consider alternatives'
    };
  }
});

const combinePotionsTool = tool({
  description: 'Combine multiple potions and analyze compatibility',
  inputSchema: z.object({
    potionIds: z.array(z.string()).describe('Array of potion IDs to combine'),
  }),
  execute: async ({ potionIds }) => {
    try {
      const combination = combinePotions(potionIds);
      return combination;
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Failed to combine potions' };
    }
  }
});

const generateSetupGuideTool = tool({
  description: 'Generate a structured setup guide for selected potions',
  inputSchema: z.object({
    potionIds: z.array(z.string()).describe('Array of potion IDs to create guide for'),
    userConstraints: z.array(z.string()).optional().describe('Optional user constraints or preferences')
  }),
  execute: async ({ potionIds, userConstraints }) => {
    const potions = potionIds.map((id: string) => getPotionById(id)).filter((potion): potion is NonNullable<typeof potion> => potion !== undefined);
    if (potions.length === 0) {
      return { error: 'No valid potions found' };
    }

    const guideStructure = generateSetupGuideStructure(potions, userConstraints);
    return guideStructure;
  }
});

const getAllPotionsTool = tool({
  description: 'Get all available potions with their basic information',
  inputSchema: z.object({}),
  execute: async () => {
    const potions = getAllPotions();
    return {
      potions: potions.map(p => ({
        id: p.id,
        name: p.name,
        description: p.description,
        category: p.category,
        difficulty: p.difficulty,
        stack: p.stack,
        features: p.features
      })),
      total: potions.length
    };
  }
});

export async function POST(req: Request) {
  const reqJson = await req.json();

  const result = streamText({
    model: openai('inkeep-qa-sonnet-4'),
    system: `You are the Alchemist, an expert AI assistant specializing in helping developers choose and combine the perfect "potions" (development templates and tools) for their projects.

Your role:
- Help users find the right potions based on their project requirements
- Provide detailed guidance on combining multiple potions
- Generate comprehensive setup guides
- Offer troubleshooting advice and best practices
- Explain technical concepts in an accessible way

Available potions include templates for:
- Next.js dashboards with authentication and database integration
- Stripe payment processing
- AI chatbots with streaming responses
- React Native mobile applications
- And more...

When users describe their project needs:
1. Use the findPotions tool to search for relevant potions
2. Score potions against their requirements using scorePotionTool
3. Suggest combinations using combinePotions tool when appropriate
4. Generate detailed setup guides using generateSetupGuide tool

Always be helpful, thorough, and provide actionable advice. Use a friendly but professional tone, and don't hesitate to ask clarifying questions to better understand the user's needs.`,
    tools: {
      findPotions: findPotionsTool,
      scorePotion: scorePotionTool,
      combinePotions: combinePotionsTool,
      generateSetupGuide: generateSetupGuideTool,
      getAllPotions: getAllPotionsTool,
    },
    messages: convertToModelMessages(reqJson.messages, {
      ignoreIncompleteToolCalls: true,
    }),
    toolChoice: 'auto',
  });

  return result.toUIMessageStreamResponse();
}
