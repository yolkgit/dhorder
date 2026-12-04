// 영업 대시보드 페이지 (본사·관리자 전용)
// 화면은 dashboard/index.html 하나로 되어 있고, 데이터는 /api/dashboard/orders 에서,
// 실시간 갱신은 /api/orders/stream(SSE) 으로 받는다.
import { readFile } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export const dynamic = 'force-dynamic';

let cached: string | null = null;

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    const login = new URL('/login', request.url);
    login.searchParams.set('callbackUrl', '/dashboard');
    return NextResponse.redirect(login);
  }
  if (session.user.role !== 'ADMIN') {
    return new NextResponse('본사·관리자 계정만 볼 수 있습니다.', { status: 403, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }

  if (!cached || process.env.NODE_ENV !== 'production') {
    cached = await readFile(path.join(process.cwd(), 'dashboard', 'index.html'), 'utf8');
  }
  return new NextResponse(cached, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
