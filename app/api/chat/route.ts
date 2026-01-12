import { ProvideLinksToolSchema } from '../../../lib/inkeep-qa-schema';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { convertToModelMessages, streamText, CoreMessage } from 'ai';

export const runtime = 'edge';

const openai = createOpenAICompatible({
  name: 'inkeep',
  apiKey: process.env.INKEEP_API_KEY,
  baseURL: 'https://api.inkeep.com/v1',
});

const systemPrompt = `You are an expert AI assistant for the "Book of Bugs & Charms" documentation.
Your role is to help users understand the content, answer their questions, and provide code examples when requested.
When a user asks for code, provide a clear, well-explained code snippet in a markdown block.
You are capable of generating code in any language, but prioritize TypeScript, React, and Next.js unless asked otherwise.
Be helpful, friendly, and use the "sorcery" theme of the documentation in your responses where appropriate.`;

export async function POST(req: Request) {
  const reqJson = await req.json();
  const messages: CoreMessage[] = reqJson.messages;

  // Add the system prompt to the beginning of the messages array
  const messagesWithSystemPrompt = [
    { role: 'system' as const, content: systemPrompt },
    ...messages,
  ];

  const result = streamText({
    model: openai('inkeep-context-sonnet-4'),
    tools: {
      provideLinks: {
        inputSchema: ProvideLinksToolSchema,
      },
    },
    messages: convertToModelMessages(messagesWithSystemPrompt, {
      ignoreIncompleteToolCalls: true,
    }),
    toolChoice: 'auto',
  });

  return result.toUIMessageStreamResponse();
}
