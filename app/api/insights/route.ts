import { NextResponse } from 'next/server';
import { generateAIResponse } from '@/lib/ai/client';
import { spendingInsightsPrompt, buildTransactionContext } from '@/lib/ai/prompts';
import { SAMPLE_TRANSACTIONS, SAMPLE_INSIGHTS, SAMPLE_DASHBOARD } from '@/lib/sample-data';

export async function GET() {
  try {
    const useAI = !!process.env.ANTHROPIC_API_KEY;

    if (!useAI) {
      return NextResponse.json({ insights: SAMPLE_INSIGHTS });
    }

    const context = buildTransactionContext(SAMPLE_TRANSACTIONS);
    const prompt = spendingInsightsPrompt(context, SAMPLE_DASHBOARD.topCategories);
    const raw = await generateAIResponse(prompt, 1024);

    const jsonMatch = raw.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('Invalid response');

    const aiInsights = JSON.parse(jsonMatch[0]).map(
      (ins: { type: string; title: string; body: string }, i: number) => ({
        id: `ins_${i}`,
        userId: 'demo',
        ...ins,
        month: '2025-03',
        createdAt: new Date().toISOString(),
      })
    );

    return NextResponse.json({ insights: aiInsights });
  } catch (error) {
    console.error('Insights API error:', error);
    return NextResponse.json({ insights: SAMPLE_INSIGHTS });
  }
}
