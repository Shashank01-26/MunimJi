import { NextRequest, NextResponse } from 'next/server';
import { SAMPLE_TRANSACTIONS } from '@/lib/sample-data';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const type = searchParams.get('type');
  const limit = parseInt(searchParams.get('limit') || '50');

  let transactions = [...SAMPLE_TRANSACTIONS];

  if (category) {
    transactions = transactions.filter((t) => t.category === category);
  }
  if (type) {
    transactions = transactions.filter((t) => t.type === type);
  }

  return NextResponse.json({
    transactions: transactions.slice(0, limit),
    total: transactions.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, type, category, description, merchant, date, isImpulse } = body;

    if (!amount || !type || !category || !description || !date) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // In production: save to DB with prisma
    const newTransaction = {
      id: `tx_${Date.now()}`,
      userId: 'demo',
      amount: parseFloat(amount),
      type,
      category,
      description,
      merchant: merchant || null,
      date,
      isImpulse: isImpulse || false,
      tags: [],
    };

    return NextResponse.json(newTransaction, { status: 201 });
  } catch (error) {
    console.error('Transaction POST error:', error);
    return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 });
  }
}
