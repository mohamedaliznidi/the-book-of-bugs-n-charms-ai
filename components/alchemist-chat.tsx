'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, MessageCircle, Sparkles, Download } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonVariants } from '@/components/ui/button';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { Markdown } from '@/components/markdown';

interface AlchemistChatProps {
  potionId: string;
}

export function AlchemistChat({ potionId }: AlchemistChatProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/alchemist',
    }),
  });

  // Add welcome message if no messages exist
  const displayMessages = messages.length === 0 ? [
    {
      id: 'welcome',
      role: 'assistant' as const,
      parts: [{ type: 'text' as const, text: `Hello! I'm the Alchemist 🧙‍♂️ I can help you with this potion and suggest how to combine it with others for your project. What would you like to know?` }]
    }
  ] : messages;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input && input.trim()) {
      sendMessage({ text: input });
      setInput('');
    }
  };

  const downloadSetupGuide = () => {
    // Find the last message that contains setup guide information
    const setupMessage = messages
      .slice()
      .reverse()
      .find(msg => {
        if (msg.role !== 'assistant') return false;
        const textContent = msg.parts
          .filter(part => part.type === 'text')
          .map(part => part.text)
          .join('');
        return textContent.toLowerCase().includes('setup') && textContent.length > 200;
      });

    if (setupMessage) {
      const textContent = setupMessage.parts
        .filter(part => part.type === 'text')
        .map(part => part.text)
        .join('');
      const blob = new Blob([textContent], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${potionId}-setup-guide.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className={cn(
          buttonVariants({ color: 'primary' }),
          'w-full gap-2'
        )}
      >
        <Sparkles className="size-4" />
        Start Chat with Alchemist
      </button>
    );
  }

  return (
    <div className="border border-fd-border rounded-lg bg-fd-background">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-3 border-b border-fd-border">
        <div className="flex items-center gap-2">
          <div className="size-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
            <Sparkles className="size-4 text-white" />
          </div>
          <div>
            <h4 className="font-medium text-fd-foreground">Alchemist</h4>
            <p className="text-xs text-fd-muted-foreground">AI Assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 2 && (
            <button
              onClick={downloadSetupGuide}
              className={cn(
                buttonVariants({ color: 'ghost', size: 'icon-sm' }),
                'text-fd-muted-foreground hover:text-fd-foreground'
              )}
              title="Download setup guide"
            >
              <Download className="size-4" />
            </button>
          )}
          <button
            onClick={() => setIsExpanded(false)}
            className={cn(
              buttonVariants({ color: 'ghost', size: 'icon-sm' }),
              'text-fd-muted-foreground hover:text-fd-foreground'
            )}
          >
            ×
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="h-80 overflow-y-auto p-3 space-y-4">
        {displayMessages.map((message) => (
          <div
            key={message.id}
            className={cn(
              'flex gap-3',
              message.role === 'user' ? 'justify-end' : 'justify-start'
            )}
          >
            {message.role === 'assistant' && (
              <div className="size-6 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Sparkles className="size-3 text-white" />
              </div>
            )}
            
            <div
              className={cn(
                'max-w-[80%] rounded-lg px-3 py-2 text-sm',
                message.role === 'user'
                  ? 'bg-fd-primary text-fd-primary-foreground ml-auto'
                  : 'bg-fd-muted text-fd-muted-foreground'
              )}
            >
              {message.role === 'assistant' ? (
                <Markdown text={message.parts
                  .filter(part => part.type === 'text')
                  .map(part => part.text)
                  .join('')} />
              ) : (
                <p>{message.parts
                  .filter(part => part.type === 'text')
                  .map(part => part.text)
                  .join('')}</p>
              )}
            </div>

            {message.role === 'user' && (
              <div className="size-6 bg-fd-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <MessageCircle className="size-3 text-fd-accent-foreground" />
              </div>
            )}
          </div>
        ))}
        
        {(status === 'submitted' || status === 'streaming') && (
          <div className="flex gap-3 justify-start">
            <div className="size-6 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <Sparkles className="size-3 text-white" />
            </div>
            <div className="bg-fd-muted text-fd-muted-foreground rounded-lg px-3 py-2 text-sm">
              <div className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" />
                <span>Alchemist is thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-fd-border p-3">
        <form onSubmit={handleFormSubmit} className="flex gap-2">
          <input
            type="text"
            value={input || ''}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about this potion, combinations, or setup..."
            className="flex-1 px-3 py-2 border border-fd-border rounded-md bg-fd-background text-fd-foreground placeholder:text-fd-muted-foreground focus:outline-none focus:ring-2 focus:ring-fd-ring text-sm"
            disabled={status !== 'ready'}
          />

          {(status === 'submitted' || status === 'streaming') ? (
            <button
              type="button"
              onClick={stop}
              className={cn(
                buttonVariants({ color: 'secondary', size: 'icon' }),
                'flex-shrink-0'
              )}
            >
              <Loader2 className="size-4 animate-spin" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input || !input.trim() || status !== 'ready'}
              className={cn(
                buttonVariants({ color: 'primary', size: 'icon' }),
                'flex-shrink-0'
              )}
            >
              <Send className="size-4" />
            </button>
          )}
        </form>

        <div className="mt-2 flex flex-wrap gap-1">
          {[
            'How do I set this up?',
            'What can I combine this with?',
            'Show me a complete guide',
            'Any troubleshooting tips?'
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInput(suggestion)}
              className="px-2 py-1 text-xs bg-fd-accent text-fd-accent-foreground rounded hover:bg-fd-accent/80 transition-colors"
              disabled={status !== 'ready'}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
