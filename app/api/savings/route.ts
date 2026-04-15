import { NextRequest, NextResponse } from 'next/server';
import { generateAIResponse } from '@/lib/ai/client';
import { savingsAdvicePrompt } from '@/lib/ai/prompts';
import { generateMonthlyProjections } from '@/lib/utils';
import { SAMPLE_GOALS } from '@/lib/sample-data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { income, expenses } = body;

    if (!income || !expenses) {
      return NextResponse.json({ error: 'Income and expenses required' }, { status: 400 });
    }

    const savings = income - expenses;
    const projections = generateMonthlyProjections(savings, 12);

    const useAI = !!process.env.ANTHROPIC_API_KEY;

    if (!useAI) {
      return NextResponse.json({
        projections,
        savings,
        savingsRate: Math.round((savings / income) * 100),
        advice: {
          headline: `You save ₹${savings.toLocaleString('en-IN')} per month — that's ${Math.round((savings / income) * 100)}% of your income.`,
          assessment: 'Based on your current trajectory, you are building wealth steadily. The ideal savings rate is 20-30% of income.',
          topRecommendation: 'Automate your savings on salary day — move money to a separate account before you can spend it.',
        },
      });
    }

    const prompt = savingsAdvicePrompt(income, expenses, SAMPLE_GOALS);
    const raw = await generateAIResponse(prompt, 1024);

    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid response');

    const advice = JSON.parse(jsonMatch[0]);

    return NextResponse.json({ projections, savings, savingsRate: Math.round((savings / income) * 100), advice });
  } catch (error) {
    console.error('Savings API error:', error);
    return NextResponse.json({ error: 'Failed to calculate savings' }, { status: 500 });
  }
}
