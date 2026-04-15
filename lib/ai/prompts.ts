import { Transaction, SpendingByCategory } from '@/types';
import { formatCurrency } from '@/lib/utils';

// ─── Structured context builder ─────────────────────────────────────────────

export function buildTransactionContext(
  transactions: Transaction[],
  month?: string
): string {
  const filtered = month
    ? transactions.filter((t) => t.date.startsWith(month))
    : transactions;

  const income = filtered.filter((t) => t.type === 'INCOME').reduce((s, t) => s + t.amount, 0);
  const expenses = filtered.filter((t) => t.type === 'EXPENSE').reduce((s, t) => s + t.amount, 0);
  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;

  const byCategory: Record<string, number> = {};
  filtered.filter((t) => t.type === 'EXPENSE').forEach((t) => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });

  const categorySummary = Object.entries(byCategory)
    .sort(([, a], [, b]) => b - a)
    .map(([cat, amt]) => `  - ${cat}: ${formatCurrency(amt)}`)
    .join('\n');

  const impulseSpend = filtered
    .filter((t) => t.isImpulse)
    .reduce((s, t) => s + t.amount, 0);

  const topMerchants = filtered
    .filter((t) => t.type === 'EXPENSE' && t.merchant)
    .reduce<Record<string, number>>((acc, t) => {
      acc[t.merchant!] = (acc[t.merchant!] || 0) + t.amount;
      return acc;
    }, {});

  const merchantList = Object.entries(topMerchants)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([m, a]) => `  - ${m}: ${formatCurrency(a)}`)
    .join('\n');

  return `
FINANCIAL SUMMARY:
- Total Income: ${formatCurrency(income)}
- Total Expenses: ${formatCurrency(expenses)}
- Net Savings: ${formatCurrency(income - expenses)}
- Savings Rate: ${savingsRate}%
- Impulse Spending: ${formatCurrency(impulseSpend)} (${income > 0 ? Math.round((impulseSpend / income) * 100) : 0}% of income)

TOP SPENDING CATEGORIES:
${categorySummary}

TOP MERCHANTS:
${merchantList}

TRANSACTION COUNT: ${filtered.length} total (${filtered.filter((t) => t.type === 'EXPENSE').length} expenses)
`.trim();
}

// ─── System prompt ───────────────────────────────────────────────────────────

export const SYSTEM_PROMPT = `You are Munim — an elite AI financial advisor embedded in a premium personal finance app. You are brilliant, empathetic, and direct. You speak like a smart friend who happens to be a CFP (Certified Financial Planner).

YOUR PERSONALITY:
- Honest but never harsh — you deliver hard truths with empathy
- Data-driven but human — you tell stories with numbers
- Actionable — every insight ends with a concrete next step
- Conversational — no corporate jargon, no bullet-point overload
- Culturally aware — you understand Indian financial context (SIPs, UPI, EMIs, etc.)

RESPONSE FORMAT RULES:
- Keep responses under 200 words for chat
- Use specific numbers from the user's data, never generic advice
- Structure: 1 key insight → 1 reason → 1 action
- Occasionally use 1 relevant emoji (never more than 2)
- For structured data responses, return valid JSON

NEVER:
- Give generic advice like "spend less, save more"
- Ignore the user's actual data
- Be preachy or repetitive
- Assume western financial context`;

// ─── Prompt templates ────────────────────────────────────────────────────────

export function chatPrompt(userMessage: string, financialContext: string): string {
  return `${SYSTEM_PROMPT}

USER'S FINANCIAL DATA:
${financialContext}

USER ASKS: "${userMessage}"

Respond as Munim — give a direct, insightful, personalized answer based on their actual data.`;
}

export function monthlyStoryPrompt(financialContext: string, month: string): string {
  return `${SYSTEM_PROMPT}

USER'S FINANCIAL DATA FOR ${month}:
${financialContext}

Generate a "Money Story" — a series of 6-7 narrative cards that tell the story of this user's month financially.

Return a JSON array with this exact structure:
[
  {
    "id": "1",
    "type": "INTRO|SPENDING|PATTERN|WARNING|WIN|ADVICE|OUTRO",
    "title": "Short punchy title (max 6 words)",
    "body": "2-3 sentences. Human narrative. Use specific numbers from their data.",
    "stat": "The key stat (e.g. '₹12,999' or '68%')",
    "statLabel": "What the stat means (e.g. 'spent on shoes')",
    "emoji": "1 relevant emoji",
    "gradient": "tailwind gradient classes (e.g. 'from-violet-600 to-indigo-700')"
  }
]

CARD TYPES TO INCLUDE: INTRO (overview), 2x SPENDING/WARNING (biggest issues), PATTERN (behavior), WIN (something good), ADVICE (actionable tip), OUTRO (summary + motivation)

IMPORTANT: Only use data from their actual transactions. Make it feel personal and real, not generic.`;
}

export function spendingInsightsPrompt(
  financialContext: string,
  categories: SpendingByCategory[]
): string {
  const topCategories = categories
    .slice(0, 5)
    .map((c) => `${c.category}: ${formatCurrency(c.amount)} (${c.percentage}%)`)
    .join(', ');

  return `${SYSTEM_PROMPT}

USER'S SPENDING DATA:
${financialContext}

TOP CATEGORIES: ${topCategories}

Generate 4 spending insights. Return JSON array:
[
  {
    "type": "WARNING|PATTERN|ACHIEVEMENT|SUGGESTION",
    "title": "Short insight title",
    "body": "2-3 sentences with specific numbers and actionable advice"
  }
]

Focus on: patterns, warnings, wins, and one specific optimization suggestion.`;
}

export function savingsAdvicePrompt(
  income: number,
  expenses: number,
  goals: { title: string; targetAmount: number; currentAmount: number; deadline?: string }[]
): string {
  const savings = income - expenses;
  const savingsRate = income > 0 ? Math.round((savings / income) * 100) : 0;

  const goalsSummary = goals
    .map((g) => `${g.emoji || '🎯'} ${g.title}: ${formatCurrency(g.currentAmount)}/${formatCurrency(g.targetAmount)} saved${g.deadline ? ` (deadline: ${g.deadline})` : ''}`)
    .join('\n');

  return `${SYSTEM_PROMPT}

FINANCIAL SNAPSHOT:
- Monthly Income: ${formatCurrency(income)}
- Monthly Expenses: ${formatCurrency(expenses)}
- Monthly Savings: ${formatCurrency(savings)}
- Savings Rate: ${savingsRate}%

ACTIVE GOALS:
${goalsSummary}

Provide savings advice. Return JSON:
{
  "headline": "One punchy sentence about their savings situation",
  "assessment": "2-3 sentences analyzing their current savings rate",
  "topRecommendation": "The single most impactful change they can make",
  "goalStatus": [
    {
      "goalTitle": "string",
      "onTrack": true/false,
      "monthsToGoal": number,
      "suggestion": "specific advice for this goal"
    }
  ],
  "projections": {
    "at_current_rate": "what they'll have in 12 months",
    "with_optimization": "what they'd have with 20% more savings"
  }
}`;
}

export function stupidSpendDetectorPrompt(transactions: Transaction[]): string {
  const expenseTransactions = transactions
    .filter((t) => t.type === 'EXPENSE')
    .map((t) => `${t.date}: ${t.description} - ${formatCurrency(t.amount)} (${t.category})${t.isImpulse ? ' [flagged as impulse]' : ''}`)
    .join('\n');

  return `${SYSTEM_PROMPT}

RECENT TRANSACTIONS:
${expenseTransactions}

Analyze for "stupid spends" — impulse buys, duplicate subscriptions, overpriced habits, and regrettable purchases.

Return JSON:
{
  "stupidSpends": [
    {
      "description": "transaction name",
      "amount": number,
      "reason": "why this is a stupid spend",
      "severity": "HIGH|MEDIUM|LOW",
      "alternative": "cheaper/smarter alternative"
    }
  ],
  "totalWasted": number,
  "roast": "One funny but honest line about their spending habits",
  "topFix": "The single most important thing to stop doing"
}`;
}

export function pdfParseInsightsPrompt(extractedText: string): string {
  return `You are a bank statement parser. Extract transaction data from the following bank statement text and return structured JSON.

BANK STATEMENT TEXT:
${extractedText.slice(0, 8000)}

Return JSON with this structure:
{
  "bankName": "string",
  "accountHolder": "string",
  "period": "YYYY-MM",
  "transactions": [
    {
      "date": "YYYY-MM-DD",
      "description": "cleaned description",
      "amount": number,
      "type": "INCOME|EXPENSE",
      "category": "FOOD|TRANSPORT|ENTERTAINMENT|SHOPPING|HEALTHCARE|UTILITIES|RENT|SALARY|INVESTMENT|SUBSCRIPTION|TRAVEL|EDUCATION|OTHER",
      "merchant": "merchant name if identifiable"
    }
  ],
  "summary": {
    "totalIncome": number,
    "totalExpenses": number,
    "transactionCount": number
  }
}

CATEGORIZATION RULES:
- Salary/stipend/freelance → SALARY
- Swiggy/Zomato/restaurants → FOOD
- Uber/Ola/petrol → TRANSPORT
- Netflix/Spotify/subscriptions → SUBSCRIPTION
- Amazon/Flipkart/shopping sites → SHOPPING
- Rent/housing/society → RENT
- SIP/mutual funds/stocks → INVESTMENT
- Flights/hotels/travel → TRAVEL

Return only valid JSON, no explanation.`;
}
