import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const analysis = await prisma.analysis.findFirst({
      where: {
        id,
        userId: session.user.id,
      },
    });

    if (!analysis) {
      return NextResponse.json({ error: 'Analysis not found' }, { status: 404 });
    }

    return NextResponse.json({
      id: analysis.id,
      fileName: analysis.fileName,
      fileSize: analysis.fileSize,
      result: analysis.result,
      createdAt: analysis.createdAt,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch analysis' }, { status: 500 });
  }
}