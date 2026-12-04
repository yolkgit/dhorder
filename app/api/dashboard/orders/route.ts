// 영업 대시보드용 주문 데이터 (본사·관리자 전용)
// 주문목록 엑셀 내보내기와 같은 열 구성(주문번호·납품일자·지점명·하차지·품목·수량)을
// 2차원 배열로 돌려준다. 연락처·주소·메모 등 개인정보는 내보내지 않는다.
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/adminGuard';

export const dynamic = 'force-dynamic';

const HEADER = ['주문번호', '납품일자', '지점명', '하차지', '품목', '수량'];

// 납품일자는 서울 시간 기준 날짜로 고정한다 (서버 시간대와 무관하게)
const ymd = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' });

export async function GET(request: Request) {
  const { denied } = await requireAdmin();
  if (denied) return denied;

  const url = new URL(request.url);
  const thisYear = Number(ymd.format(new Date()).slice(0, 4));
  const yearParam = Number(url.searchParams.get('year'));
  const year = Number.isInteger(yearParam) && yearParam > 2000 && yearParam < 2100 ? yearParam : thisYear;

  // 서울 기준 연도 경계 (UTC로 9시간 앞당김)
  const from = new Date(Date.UTC(year, 0, 1, -9));
  const to = new Date(Date.UTC(year + 1, 0, 1, -9));

  try {
    const [orders, range] = await Promise.all([
      prisma.order.findMany({
        where: { deliveryDate: { gte: from, lt: to } },
        select: {
          id: true,
          deliveryDate: true,
          destination: true,
          user: { select: { branchName: true, name: true } },
          orderItems: { select: { itemName: true, quantity: true } },
        },
        orderBy: { deliveryDate: 'desc' },
      }),
      prisma.order.aggregate({ _min: { deliveryDate: true }, _max: { deliveryDate: true } }),
    ]);

    const rows: (string | number)[][] = [HEADER];
    for (const o of orders) {
      const d = ymd.format(o.deliveryDate);
      const branch = o.user?.branchName || o.user?.name || '';
      for (const it of o.orderItems) {
        rows.push([o.id, d, branch, o.destination, it.itemName, it.quantity]);
      }
    }

    const minY = range._min.deliveryDate ? Number(ymd.format(range._min.deliveryDate).slice(0, 4)) : year;
    const maxY = range._max.deliveryDate ? Number(ymd.format(range._max.deliveryDate).slice(0, 4)) : year;
    const years: number[] = [];
    for (let y = Math.max(maxY, thisYear); y >= minY; y--) years.push(y);

    return NextResponse.json({ success: true, year, years, generatedAt: new Date().toISOString(), orders: orders.length, rows });
  } catch (error) {
    console.error('[dashboard] 주문 데이터 조회 실패', error);
    return NextResponse.json({ success: false, error: '주문 데이터를 불러오지 못했습니다.' }, { status: 500 });
  }
}
