import { NextResponse } from 'next/server';
import { getPyqData } from '@/lib/pyqService';

// Built once at deploy time and served from the CDN: the data only changes when the repo does.
export const dynamic = 'force-static';

export async function GET() {
  try {
    const data = getPyqData();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in /api/pyqs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch PYQ data' },
      { status: 500 }
    );
  }
}
