import { NextRequest, NextResponse } from 'next/server';
import { generateAIResponse } from '@/lib/ai/client';
import { monthlyStoryPrompt, buildTransactionContext } from '@/lib/ai/prompts';
import { SAMPLE_TRANSACTIONS, SAMPLE_MONEY_STORY } from '@/lib/sample-data';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get('month') || '2025-03';
  const useAI = searchParams.get('ai') === 'true' && !!process.env.ANTHROPIC_API_KEY;

  try {
    if (!useAI) {
      // Return sample story for demo
      return NextResponse.json({ cards: SAMPLE_MONEY_STORY, month, generated: false });
    }

    const context = buildTransactionContext(SAMPLE_TRANSACTIONS, month);
    const prompt = monthlyStoryPrompt(context, month);
    const raw = await generateAIResponse(prompt, 2048);

    // Parse the JSON response
    const jsonMatch = raw.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('Invalid AI response format');

    const cards = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ cards, month, generated: true });
  } catch (error) {
    console.error('Story API error:', error);
    // Fallback to sample story
    return NextResponse.json({ cards: SAMPLE_MONEY_STORY, month, generated: false });
  }
}
