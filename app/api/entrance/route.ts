import { NextResponse } from 'next/server';
import { getEntranceData } from '@/lib/pyqService';

// Built once at deploy time and served from the CDN: the data only changes when the repo does.
export const dynamic = 'force-static';

export async function GET() {
  try {
    return NextResponse.json(getEntranceData());
  } catch (error) {
    console.error('Error in /api/entrance:', error);
    return NextResponse.json({ error: 'Failed to fetch entrance papers' }, { status: 500 });
  }
}
