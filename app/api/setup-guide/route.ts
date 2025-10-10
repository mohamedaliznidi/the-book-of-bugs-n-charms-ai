import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';
import { z } from 'zod';
import { getPotionById } from '@/potions';
import { generateSetupGuideStructure } from '@/app/potions/agent';

export const runtime = 'edge';

const openai = createOpenAICompatible({
  name: 'inkeep',
  apiKey: process.env.INKEEP_API_KEY,
  baseURL: 'https://api.inkeep.com/v1',
});

const SetupGuideRequestSchema = z.object({
  potionIds: z.array(z.string()),
  userRequirements: z.string().optional(),
  userConstraints: z.array(z.string()).optional(),
  includeCodeExamples: z.boolean().default(true),
  includeDeployment: z.boolean().default(false),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { potionIds, userRequirements, userConstraints, includeCodeExamples, includeDeployment } = 
      SetupGuideRequestSchema.parse(body);

    // Get potions
    const potions = potionIds.map(id => getPotionById(id)).filter((potion): potion is NonNullable<typeof potion> => potion !== undefined);
    if (potions.length === 0) {
      return Response.json({ error: 'No valid potions found' }, { status: 400 });
    }

    // Generate basic structure
    const guideStructure = generateSetupGuideStructure(potions, userConstraints);

    // Create detailed prompt for LLM
    const prompt = createSetupGuidePrompt(
      potions, 
      guideStructure, 
      userRequirements, 
      includeCodeExamples, 
      includeDeployment
    );

    // Generate detailed guide using LLM
    const result = await generateText({
      model: openai('inkeep-qa-sonnet-4'),
      prompt,
    });

    // Combine structure with generated content
    const completeGuide = {
      ...guideStructure,
      content: result.text,
      generatedAt: new Date().toISOString(),
      potionIds,
    };

    return Response.json(completeGuide);
  } catch (error) {
    console.error('Setup guide generation error:', error);
    return Response.json(
      { error: 'Failed to generate setup guide' }, 
      { status: 500 }
    );
  }
}

function createSetupGuidePrompt(
  potions: any[],
  guideStructure: any,
  userRequirements?: string,
  includeCodeExamples = true,
  includeDeployment = false
): string {
  const potionNames = potions.map(p => p.name).join(', ');
  const combinedStack = [...new Set(potions.flatMap(p => p.stack))];
  const combinedFeatures = [...new Set(potions.flatMap(p => p.features))];

  return `Create a comprehensive, step-by-step setup guide for building an application using: ${potionNames}.

## Project Overview
- **Technologies**: ${combinedStack.join(', ')}
- **Features**: ${combinedFeatures.join(', ')}
- **User Requirements**: ${userRequirements || 'Not specified'}

## Guide Requirements
- Write in clear, beginner-friendly language
- Provide detailed explanations for each step
- Include command-line instructions
- ${includeCodeExamples ? 'Include relevant code examples and file snippets' : 'Focus on setup instructions without detailed code examples'}
- ${includeDeployment ? 'Include deployment instructions' : 'Focus on development setup only'}
- Mention potential issues and solutions
- Provide links to official documentation where relevant

## Structure to Follow
1. **Prerequisites** - System requirements, tools needed
2. **Initial Setup** - Project creation and basic configuration
3. **Dependencies Installation** - Package installation and configuration
4. **Environment Configuration** - Environment variables and secrets
5. **Core Implementation** - Key features and integrations
6. **Testing** - How to test the setup
7. **Development Workflow** - Running and developing the application
${includeDeployment ? '8. **Deployment** - Production deployment steps' : ''}

## Environment Variables Needed
${guideStructure.envVars.map((env: any) => `- **${env.name}**: ${env.description} ${env.required ? '(Required)' : '(Optional)'}`).join('\n')}

## Installation Steps Context
${potions.map(potion => `
### ${potion.name}
${potion.installSteps.map((step: string, i: number) => `${i + 1}. ${step}`).join('\n')}
`).join('\n')}

Please create a cohesive, well-structured guide that combines these potions effectively. Use markdown formatting and make it ready for download as a complete setup guide.`;
}


