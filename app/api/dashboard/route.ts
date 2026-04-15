import { NextResponse } from 'next/server';
import { SAMPLE_DASHBOARD } from '@/lib/sample-data';

// In production: query from DB filtered by userId + month
// For MVP demo: return sample data
export async function GET() {
  try {
    return NextResponse.json(SAMPLE_DASHBOARD);
  } catch (error) {
    console.error('Dashboard API error:', error);
    return NextResponse.json({ error: 'Failed to load dashboard' }, { status: 500 });
  }
}
