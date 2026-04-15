import Anthropic from '@anthropic-ai/sdk';

if (!process.env.ANTHROPIC_API_KEY) {
  console.warn('⚠️  ANTHROPIC_API_KEY is not set. AI features will use mock responses.');
}

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || 'placeholder',
});

export const AI_MODEL = 'claude-sonnet-4-5';

export async function generateAIResponse(
  prompt: string,
  maxTokens = 1024
): Promise<string> {
  if (!process.env.ANTHROPIC_API_KEY) {
    return getMockResponse(prompt);
  }

  try {
    const message = await anthropic.messages.create({
      model: AI_MODEL,
      max_tokens: maxTokens,
      messages: [{ role: 'user', content: prompt }],
    });

    const content = message.content[0];
    if (content.type === 'text') return content.text;
    throw new Error('Unexpected response type');
  } catch (error) {
    console.error('AI generation error:', error);
    throw error;
  }
}

export async function streamAIResponse(
  prompt: string,
  onChunk: (text: string) => void,
  maxTokens = 1024
): Promise<string> {
  if (!process.env.ANTHROPIC_API_KEY) {
    const mock = getMockResponse(prompt);
    // Simulate streaming
    for (const char of mock) {
      onChunk(char);
      await new Promise((r) => setTimeout(r, 8));
    }
    return mock;
  }

  const stream = anthropic.messages.stream({
    model: AI_MODEL,
    max_tokens: maxTokens,
    messages: [{ role: 'user', content: prompt }],
  });

  let fullText = '';

  for await (const chunk of stream) {
    if (
      chunk.type === 'content_block_delta' &&
      chunk.delta.type === 'text_delta'
    ) {
      const text = chunk.delta.text;
      fullText += text;
      onChunk(text);
    }
  }

  return fullText;
}

// ─── Mock responses for demo mode ───────────────────────────────────────────

function getMockResponse(prompt: string): string {
  if (prompt.includes('Money Story') || prompt.includes('story')) {
    return JSON.stringify([
      { id: '1', type: 'INTRO', title: 'Your March Story', body: 'You earned ₹85,000 and spent ₹73,145 this month. Your savings rate is 14% — decent, but there\'s room to grow.', stat: '₹85K', statLabel: 'monthly income', emoji: '👋', gradient: 'from-violet-600 to-indigo-700' },
      { id: '2', type: 'WARNING', title: 'Shopping ate your wallet', body: 'Shopping was your top expense at ₹20,799 — that\'s 28% of everything you spent. The Nike sneakers alone cost ₹12,999.', stat: '28%', statLabel: 'went to shopping', emoji: '🛍️', gradient: 'from-pink-600 to-rose-700' },
      { id: '3', type: 'PATTERN', title: 'Food delivery habit', body: '20 food delivery orders in 31 days. That\'s ₹7,700 gone to Swiggy and Zomato. You order food every 1.5 days on average.', stat: '20x', statLabel: 'delivery orders', emoji: '🍜', gradient: 'from-orange-600 to-amber-700' },
      { id: '4', type: 'WIN', title: 'Investing like a pro', body: 'Six consecutive months of ₹8,000 SIP contributions. That\'s discipline that will pay off — big.', stat: '6 months', statLabel: 'investment streak', emoji: '📈', gradient: 'from-emerald-600 to-teal-700' },
      { id: '5', type: 'ADVICE', title: 'One move to level up', body: 'Cut food delivery by half and skip one impulse purchase per month. That frees up ₹7,300 — enough to boost your savings rate to 22%.', stat: '+₹7.3K', statLabel: 'monthly savings unlock', emoji: '💡', gradient: 'from-blue-600 to-violet-700' },
      { id: '6', type: 'OUTRO', title: 'You\'re building something', body: 'At 14% savings rate you\'re not bad — but you could be great. Next month, try one weekend without impulse buying.', stat: '14%', statLabel: 'savings rate', emoji: '🎯', gradient: 'from-teal-600 to-cyan-700' },
    ]);
  }

  if (prompt.includes('stupid') || prompt.includes('impulse')) {
    return JSON.stringify({
      stupidSpends: [
        { description: 'Nike Air Max Sneakers', amount: 12999, reason: 'Impulse purchase on a weekend — you already own 3 pairs of running shoes', severity: 'HIGH', alternative: 'Wait 48 hours before buying anything over ₹5,000' },
        { description: 'Zomato + Swiggy (20 orders)', amount: 7700, reason: 'Ordering food every 1.5 days is a habit, not convenience', severity: 'HIGH', alternative: 'Meal prep on Sundays — saves ~₹4,000/month' },
        { description: 'Weekend entertainment splurge', amount: 6800, reason: 'Concerts + movies 2 weekends in a row without a budget', severity: 'MEDIUM', alternative: 'Set a ₹2,000 weekend entertainment cap' },
      ],
      totalWasted: 27499,
      roast: 'You basically paid for someone\'s rent with your weekend spending. Nike shareholders thank you.',
      topFix: 'Implement a 48-hour rule for purchases over ₹3,000 — it eliminates 80% of impulse buys.',
    });
  }

  if (prompt.includes('afford') || prompt.includes('trip') || prompt.includes('chat')) {
    return 'Based on your current savings rate of 14%, you have ₹11,855 left after expenses this month. If you\'re planning a trip to Goa (typically ₹15,000–₹25,000), you could save up in 2–3 months by pausing one of your impulse spending categories. Your shopping budget alone could fund the trip if you keep it in check for 2 months. Want me to create a savings plan for this goal? 🏖️';
  }

  return 'Looking at your financial data, your biggest opportunity is reducing weekend impulse spending. You\'re spending 3.2x more on weekends — cutting that by just 30% would add ₹5,400 to your monthly savings. Want a specific breakdown?';
}
