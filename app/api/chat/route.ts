import { NextRequest, NextResponse } from 'next/server';
import { streamAIResponse } from '@/lib/ai/client';
import { chatPrompt, buildTransactionContext } from '@/lib/ai/prompts';
import { SAMPLE_TRANSACTIONS } from '@/lib/sample-data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, history } = body;

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const context = buildTransactionContext(SAMPLE_TRANSACTIONS);
    const prompt = chatPrompt(message, context);

    // Check if streaming is requested
    const streaming = request.headers.get('Accept') === 'text/event-stream';

    if (streaming) {
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          try {
            await streamAIResponse(
              prompt,
              (chunk) => {
                controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: chunk })}\n\n`));
              },
              800
            );
            controller.enqueue(encoder.encode('data: [DONE]\n\n'));
            controller.close();
          } catch (err) {
            controller.error(err);
          }
        },
      });

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
        },
      });
    }

    // Non-streaming
    const { generateAIResponse } = await import('@/lib/ai/client');
    const response = await generateAIResponse(prompt, 1024);

    return NextResponse.json({
      id: `msg_${Date.now()}`,
      role: 'assistant',
      content: response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({ error: 'AI service unavailable' }, { status: 500 });
  }
}
