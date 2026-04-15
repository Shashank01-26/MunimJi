import { NextRequest, NextResponse } from 'next/server';
import { SAMPLE_GOALS } from '@/lib/sample-data';

const goals = [...SAMPLE_GOALS];

export async function GET() {
  return NextResponse.json({ goals });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, targetAmount, deadline, emoji } = body;

    if (!title || !targetAmount) {
      return NextResponse.json({ error: 'Title and target amount required' }, { status: 400 });
    }

    const newGoal = {
      id: `goal_${Date.now()}`,
      userId: 'demo',
      title,
      description: description || '',
      targetAmount: parseFloat(targetAmount),
      currentAmount: 0,
      deadline: deadline || null,
      status: 'ACTIVE' as const,
      emoji: emoji || '🎯',
      createdAt: new Date().toISOString(),
    };

    goals.push(newGoal);
    return NextResponse.json(newGoal, { status: 201 });
  } catch (error) {
    console.error('Goals POST error:', error);
    return NextResponse.json({ error: 'Failed to create goal' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, currentAmount } = body;

    const goal = goals.find((g) => g.id === id);
    if (!goal) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 });
    }

    goal.currentAmount = parseFloat(currentAmount);
    if (goal.currentAmount >= goal.targetAmount) {
      goal.status = 'COMPLETED';
    }

    return NextResponse.json(goal);
  } catch (error) {
    console.error('Goals PATCH error:', error);
    return NextResponse.json({ error: 'Failed to update goal' }, { status: 500 });
  }
}
