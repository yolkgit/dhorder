/* 다현산업 사업계획 PPT — 브라우저에서 실시간 수치로 생성 */
window.buildDeck = async function (M, CONF, SRC, today) {
  const BR = ['본사', '경기지점', '충청지점', '경상지점', '서인지점'];
  const BN = { '본사': '본사', '경기지점': '경기', '충청지점': '충청', '경상지점': '경상', '서인지점': '서인' };
  const X = { ink: '1F2226', char: '2E3440', gray: '8A8F98', mute: '6B7079', light: 'F3F4F6', line: 'DDE0E4', yel: 'F2B705', blue: '3A6EA5', ice: '8CC4E3', red: 'C63D3D', grn: '2E8B57', pale: 'FFF4CC', white: 'FFFFFF' };
  const FONT = '맑은 고딕';
  const f = (n) => Math.round(n).toLocaleString('ko-KR');
  const pc = (a, b) => (b ? Math.round((a / b) * 1000) / 10 : 0);
  const chg = (a, b) => { if (!b) return '—'; const v = Math.round((a / b - 1) * 1000) / 10; return (v > 0 ? '+' : '') + v + '%'; };
  const Y = M.year, N = Y + 1;
  const logoEl = document.querySelector('.logo img');
  const logo = logoEl ? logoEl.src.replace(/^data:/, '') : null;

  const pres = new PptxGenJS();
  pres.layout = 'LAYOUT_WIDE';
  pres.author = '(주)다현산업 영업본부';
  pres.company = '(주)다현산업';
  pres.title = `${N}년 사업계획`;
  pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

  pres.defineSlideMaster({
    title: 'DARK', background: { color: X.ink },
    objects: [{ placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.0, w: 11.5, h: 1.4, fontFace: FONT, fontSize: 46, bold: true, color: X.white, align: 'left', valign: 'bottom', margin: 0 }, text: '' } }],
  });
  pres.defineSlideMaster({
    title: 'CONTENT', background: { color: X.white },
    objects: [
      ...(logo ? [{ image: { x: 11.5, y: 7.0, w: 1.3, h: 0.27, data: logo } }] : []),
      { text: { text: `(주)다현산업  ·  ${N}년 사업계획`, options: { x: 0.95, y: 7.0, w: 6, h: 0.27, fontFace: FONT, fontSize: 9, color: X.gray, margin: 0, valign: 'middle' } } },
      { line: { x: 0.5, y: 6.88, w: 12.33, h: 0, line: { color: X.line, width: 0.75 } } },
      { placeholder: { options: { name: 'title', type: 'title', x: 0.5, y: 0.62, w: 12.3, h: 0.7, fontFace: FONT, fontSize: 26, bold: true, color: X.ink, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
    ],
    slideNumber: { x: 0.5, y: 7.0, w: 0.4, h: 0.27, fontFace: FONT, fontSize: 9, color: X.gray, margin: 0 },
  });

  const T = (s, text, o) => s.addText(text, Object.assign({ fontFace: FONT, margin: 0, isTextBox: true, color: X.ink }, o));
  const box = (s, x, y, w, h, fill, o = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, Object.assign({ x, y, w, h, rectRadius: 0.06, fill: { color: fill || X.light }, line: { type: 'none' } }, o));
  const kicker = (s, t) => T(s, t, { x: 0.5, y: 0.28, w: 8, h: 0.3, fontSize: 11, bold: true, color: X.blue });
  const note = (s, t) => T(s, t, { x: 0.5, y: 6.5, w: 12.3, h: 0.3, fontSize: 9, color: X.gray });
  function content(sec, title) { const s = pres.addSlide({ masterName: 'CONTENT' }); s.addText(title, { placeholder: 'title' }); kicker(s, sec); return s; }
  const TH = (t, o = {}) => ({ text: t, options: Object.assign({ bold: true, color: X.white, fill: { color: X.char }, align: 'center', valign: 'middle', fontFace: FONT }, o) });
  const TD = (t, o = {}) => ({ text: String(t), options: Object.assign({ align: 'right', valign: 'middle', color: X.ink, fontFace: FONT }, o) });
  const zebra = (i) => ({ color: i % 2 ? X.light : X.white });
  const tf = { color: X.pale };
  const tblOpt = (o) => Object.assign({ fontSize: 11, border: { type: 'solid', pt: 0.5, color: X.line }, margin: [0, 0.08, 0, 0.08], fontFace: FONT }, o);
  const CH = { catAxisLabelColor: X.char, valAxisLabelColor: X.gray, catAxisLabelFontSize: 10, valAxisLabelFontSize: 9, catAxisLabelFontFace: FONT, valAxisLabelFontFace: FONT, dataLabelFontFace: FONT, legendFontFace: FONT, dataLabelFontSize: 9, legendFontSize: 10, dataLabelColor: X.char, valGridLine: { color: X.line, size: 0.5 }, catGridLine: { style: 'none' }, valAxisLabelFormatCode: '#,##0' };
  const ch = (o) => Object.assign({}, CH, o);
  const stat = (s, x, y, w, big, lab, sub, dark) => {
    box(s, x, y, w, 1.55, dark ? X.char : X.light);
    T(s, big, { x: x + 0.25, y: y + 0.18, w: w - 0.5, h: 0.62, fontSize: 28, bold: true, color: dark ? X.white : X.ink });
    T(s, lab, { x: x + 0.25, y: y + 0.82, w: w - 0.5, h: 0.3, fontSize: 11, bold: true, color: dark ? X.yel : X.char });
    T(s, sub, { x: x + 0.25, y: y + 1.12, w: w - 0.5, h: 0.3, fontSize: 9.5, color: dark ? 'C9CED6' : X.mute });
  };
  const bullets = (s, items, o) => T(s, items.map((t, i) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: i < items.length - 1 } })), Object.assign({ fontSize: 12, color: X.char, valign: 'top', paraSpaceAfter: 6 }, o));
  const MON = Array.from({ length: 12 }, (_, i) => (i + 1) + '월');
  const shortBr = BR.map((b) => [b, CONF.p26[b] - M.est[b]]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]);
  const gap = M.p26T - M.estT;
  const rank = BR.map((b) => [b, pc(M.est[b], CONF.p26[b]), chg(M.est[b], CONF.p25[b])]).sort((a, b) => b[1] - a[1]);

  // 1. 표지
  let s = pres.addSlide({ masterName: 'DARK' });
  s.addText(`${N}년 사업계획`, { placeholder: 'title' });
  T(s, `${Y}년 실적 결산과 ${N}년 영업 목표 · 추진 전략`, { x: 0.8, y: 3.55, w: 11, h: 0.5, fontSize: 18, color: X.ice });
  box(s, 0.8, 1.35, 1.7, 0.42, X.yel, { rectRadius: 0.21 });
  T(s, '영업본부', { x: 0.8, y: 1.35, w: 1.7, h: 0.42, fontSize: 12, bold: true, align: 'center', valign: 'middle' });
  [[f(M.estT) + '포', `${Y} 도로보수재 추정`], [pc(M.estT, M.p26T) + '%', '계획 달성률'], [f(M.t27T) + '포', `${N} 목표`]].forEach((k, i) => {
    T(s, k[0], { x: 0.8 + i * 3.4, y: 4.75, w: 3.2, h: 0.55, fontSize: 24, bold: true, color: X.white });
    T(s, k[1], { x: 0.8 + i * 3.4, y: 5.3, w: 3.2, h: 0.3, fontSize: 11, color: 'B9C0C9' });
  });
  if (logo) { box(s, 10.75, 6.55, 1.95, 0.6, X.white); s.addImage({ data: logo, x: 10.88, y: 6.64, w: 1.7, h: 0.36 }); }
  T(s, `기준일 ${today}`, { x: 0.8, y: 6.6, w: 5, h: 0.5, fontSize: 11, color: 'B9C0C9', valign: 'middle' });

  // 2. 요약
  s = content('요약', `${Y} 결산과 ${N} 목표 한눈에`);
  stat(s, 0.5, 1.55, 2.95, f(M.estT) + '포', `${Y} 연말 추정`, `전년 대비 ${chg(M.estT, M.p25T)}`, true);
  stat(s, 3.62, 1.55, 2.95, pc(M.estT, M.p26T) + '%', '계획 달성률', `계획 ${f(M.p26T)}포`);
  stat(s, 6.74, 1.55, 2.95, f(M.sTon) + '톤', '제설제 주문', `${M.snowSites}개 기관 · ${M.snowN}건`);
  stat(s, 9.86, 1.55, 2.95, f(M.t27T) + '포', `${N} 도로보수재 목표`, `${Y} 추정 대비 ${chg(M.t27T, M.estT)}`, true);
  const sm = [
    ['진단', `계획 대비 ${gap > 0 ? f(gap) + '포 부족' : f(-gap) + '포 초과'}. ${shortBr.length > 1 ? `부족분의 ${Math.round(((shortBr[0][1] + shortBr[1][1]) / Math.max(gap, 1)) * 100)}%가 ${BN[shortBr[0][0]]}·${BN[shortBr[1][0]]}` : ''}. ${BN[rank[0][0]]}·${BN[rank[1][0]]}은 계획에 근접`],
    [`${N} 방향`, '도로보수재는 회복(현실적 목표 + 부진 지점 집중 관리), 제설제와 아스팔트 프라이머는 성장 엔진'],
    ['관리 체계', `월간 지점 점검, 휴면 거래처 경보(현재 ${M.dorm.length}곳), 주문 데이터에 관급/사급·단가 항목 추가`],
  ];
  sm.forEach((m, i) => {
    const y = 3.45 + i * 0.95;
    box(s, 0.5, y, 12.33, 0.8, X.light);
    s.addShape(pres.shapes.OVAL, { x: 0.72, y: y + 0.2, w: 0.4, h: 0.4, fill: { color: X.yel }, line: { type: 'none' } });
    T(s, String(i + 1), { x: 0.72, y: y + 0.2, w: 0.4, h: 0.4, fontSize: 12, bold: true, align: 'center', valign: 'middle' });
    T(s, m[0], { x: 1.3, y, w: 1.6, h: 0.8, fontSize: 13, bold: true, valign: 'middle' });
    T(s, m[1], { x: 2.9, y, w: 9.75, h: 0.8, fontSize: 12, color: X.char, valign: 'middle' });
  });
  note(s, `※ 주문목록 기준(${SRC.label}). 남은 달은 앞뒤 달 평균으로 추정. 도로보수재(RPM·RPMS·WATER FIX·EZ RPM) 포 수량 기준`);

  // 3. 추이
  s = content(`01  ${Y} 실적 결산`, `${Object.keys(CONF.hist).length + 1}년 판매 추이`);
  const hy = Object.keys(CONF.hist).sort();
  const labs = [...hy, `${Y}(추정)`];
  s.addChart(pres.charts.BAR, [
    { name: '실적', labels: labs, values: [...hy.map((k) => CONF.hist[k]), 0] },
    { name: '추정', labels: labs, values: [...hy.map(() => 0), M.estT] },
  ], ch({ x: 0.5, y: 1.5, w: 8.4, h: 4.9, barDir: 'col', barGrouping: 'stacked', chartColors: [X.char, X.yel], showValue: true, dataLabelPosition: 'inEnd', dataLabelFormatCode: '#,##0;;;', dataLabelColor: X.white, showLegend: false, barGapWidthPct: 45 }));
  const peakY = hy.reduce((a, k) => (CONF.hist[k] > CONF.hist[a] ? k : a), hy[0]);
  box(s, 9.15, 1.5, 3.68, 4.9);
  [[f(CONF.hist[peakY]) + '포', `${peakY}년 정점`, X.ink], [chg(CONF.hist[Y - 1] || M.p25T, CONF.hist[Y - 2] || 1), `${Y - 1}년 전년 대비`, X.red], [chg(M.estT, M.p25T), `${Y}년 전년 대비(추정)`, M.estT >= M.p25T ? X.grn : X.red], [chg(M.estT, CONF.hist[peakY]), '정점 대비', X.red]].forEach((p, i) => {
    T(s, p[0], { x: 9.4, y: 1.72 + i * 1.15, w: 3.2, h: 0.55, fontSize: 24, bold: true, color: p[2] });
    T(s, p[1], { x: 9.4, y: 2.27 + i * 1.15, w: 3.2, h: 0.3, fontSize: 11, color: X.mute });
  });

  // 4. 지점별 계획 대비
  s = content(`01  ${Y} 실적 결산`, '지점별 계획 대비 실적');
  const r4 = [[TH('지점'), TH(`${Y - 1} 실적`), TH(`${Y} 계획`), TH(`${Y} 추정`), TH('달성률'), TH('전년 대비'), TH('거래처')]];
  BR.forEach((b, i) => {
    const a = pc(M.est[b], CONF.p26[b]), c = chg(M.est[b], CONF.p25[b]), fill = zebra(i);
    r4.push([TD(BN[b], { align: 'center', bold: true, fill }), TD(f(CONF.p25[b]), { fill }), TD(f(CONF.p26[b]), { fill }), TD(f(M.est[b]), { fill, bold: true }), TD(a + '%', { fill, bold: true, color: a >= 90 ? X.grn : X.red }), TD(c, { fill, color: c.startsWith('+') ? X.grn : X.red }), TD(f(M.custN[b]), { fill })]);
  });
  r4.push([TD('합계', { align: 'center', bold: true, fill: tf }), TD(f(M.p25T), { fill: tf, bold: true }), TD(f(M.p26T), { fill: tf, bold: true }), TD(f(M.estT), { fill: tf, bold: true }), TD(pc(M.estT, M.p26T) + '%', { fill: tf, bold: true }), TD(chg(M.estT, M.p25T), { fill: tf, bold: true }), TD(f(M.custT), { fill: tf, bold: true })]);
  s.addTable(r4, tblOpt({ x: 0.5, y: 1.55, w: 7.4, colW: [0.8, 1.1, 1.1, 1.15, 1.0, 1.15, 1.1], rowH: 0.5 }));
  s.addChart(pres.charts.BAR, [
    { name: `${Y} 계획`, labels: BR.map((b) => BN[b]), values: BR.map((b) => CONF.p26[b]) },
    { name: `${Y} 추정`, labels: BR.map((b) => BN[b]), values: BR.map((b) => M.est[b]) },
  ], ch({ x: 8.1, y: 1.45, w: 4.75, h: 3.9, barDir: 'col', chartColors: [X.line, X.char], showLegend: true, legendPos: 't', barGapWidthPct: 60 }));
  box(s, 8.1, 5.5, 4.75, 0.85, X.pale);
  T(s, shortBr.length > 1 ? `부족분 ${f(gap)}포 중 ${BN[shortBr[0][0]]}(${f(shortBr[0][1])})과 ${BN[shortBr[1][0]]}(${f(shortBr[1][1])})이 ${Math.round(((shortBr[0][1] + shortBr[1][1]) / Math.max(gap, 1)) * 100)}%` : '전 지점 계획 근접', { x: 8.3, y: 5.5, w: 4.4, h: 0.85, fontSize: 12, bold: true, valign: 'middle' });
  note(s, '※ 단위: 포. 추정 = 오늘까지 주문 + 예약분 + 남은 달 추정');

  // 5. 월별 + 누적
  s = content(`01  ${Y} 실적 결산`, '월별 판매와 누적 진도');
  s.addChart(pres.charts.BAR, BR.map((b) => ({ name: BN[b], labels: MON, values: M.mon[b] })), ch({ x: 0.5, y: 1.45, w: 7.2, h: 4.95, barDir: 'col', barGrouping: 'stacked', chartColors: [X.yel, X.char, X.ice, X.blue, X.gray], showLegend: true, legendPos: 't', barGapWidthPct: 40 }));
  let acc = 0; const cum = MON.map((_, i) => (acc += BR.reduce((p, b) => p + M.mon[b][i], 0)));
  const last = Math.min(11, Math.max(0, M.cur - 2));
  s.addChart(pres.charts.LINE, [
    { name: '누적 실적', labels: MON, values: cum.map((v, i) => (i <= last ? v : null)) },
    { name: '계획 누적', labels: MON, values: MON.map((_, i) => (M.p26T * (i + 1)) / 12) },
  ], ch({ x: 7.9, y: 1.45, w: 4.95, h: 3.7, chartColors: [X.char, X.yel], lineSize: 2.5, lineDataSymbolSize: 5, showLegend: true, legendPos: 't' }));
  const m34 = BR.reduce((p, b) => p + M.mon[b][2] + M.mon[b][3], 0);
  box(s, 7.9, 5.3, 4.95, 1.1, X.pale);
  T(s, `3~4월에 연간 물량의 ${Math.round((m34 / Math.max(M.ytdT, 1)) * 100)}%가 집중. ${last + 1}월 누적은 계획 진도의 ${pc(cum[last], (M.p26T * (last + 1)) / 12)}%`, { x: 8.1, y: 5.3, w: 4.6, h: 1.1, fontSize: 12, bold: true, valign: 'middle' });

  // 6. 채널·품목
  s = content(`01  ${Y} 실적 결산`, '채널과 품목 구성');
  s.addChart(pres.charts.BAR, ['관급', '사급', '수출'].map((k) => ({ name: k, labels: BR.map((b) => BN[b]), values: BR.map((b) => M.ch[b][k]) })), ch({ x: 0.5, y: 1.45, w: 6.0, h: 4.6, barDir: 'bar', barGrouping: 'percentStacked', chartColors: [X.blue, X.yel, X.ink], showLegend: true, legendPos: 't', barGapWidthPct: 45, catAxisOrientation: 'maxMin', valAxisLabelFormatCode: '0%' }));
  const ps = Object.keys(M.prod).sort((a, b) => M.prod[b] - M.prod[a]);
  const r6 = [[TH('품목'), TH('포'), TH('비중'), TH('주력 지점')]];
  ps.slice(0, 7).forEach((p, i) => {
    const fill = zebra(i); const top = BR.slice().sort((a, b) => (M.pxb[p][b] || 0) - (M.pxb[p][a] || 0))[0];
    r6.push([TD(p, { align: 'left', bold: true, fill }), TD(f(M.prod[p]), { fill }), TD(pc(M.prod[p], M.ytdT) + '%', { fill }), TD(`${BN[top]} (${Math.round(((M.pxb[p][top] || 0) / M.prod[p]) * 100)}%)`, { align: 'center', fill })]);
  });
  s.addTable(r6, tblOpt({ x: 6.8, y: 1.55, w: 6.05, colW: [2.0, 1.3, 1.0, 1.75], rowH: 0.42 }));
  note(s, '※ 관급/사급은 하차지명 기준 추정. 업체 경유 관급 납품은 사급으로 집계될 수 있음');

  // 7~11. 지점 상세
  BR.forEach((b) => {
    s = content(`01  지점 상세`, `${BN[b]} — 계획 ${pc(M.est[b], CONF.p26[b])}% · 전년 대비 ${chg(M.est[b], CONF.p25[b])}`);
    const c = M.ch[b], t = c.관급 + c.사급 + c.수출 || 1;
    stat(s, 0.5, 1.5, 2.95, f(M.est[b]) + '포', `${Y} 연말 추정`, `계획 ${f(CONF.p26[b])}포`, true);
    stat(s, 3.62, 1.5, 2.95, f(M.custN[b]) + '곳', '거래처', `주문 ${f(M.ordN[b])}건`);
    stat(s, 6.74, 1.5, 2.95, Math.round((c.관급 / t) * 100) + '%', '관급 비중(추정)', `전년 ${Math.round(pc(CONF.c25[b][0], CONF.c25[b][0] + CONF.c25[b][1] + CONF.c25[b][2]))}%`);
    stat(s, 9.86, 1.5, 2.95, f(CONF.t27[b]) + '포', `${N} 목표`, `${Y} 추정 대비 ${chg(CONF.t27[b], M.est[b])}`, true);
    s.addChart(pres.charts.BAR, [{ name: '월별', labels: MON, values: M.mon[b] }], ch({ x: 0.5, y: 3.25, w: 6.6, h: 3.15, barDir: 'col', chartColors: [X.char], showLegend: false, showValue: false, barGapWidthPct: 40, showTitle: true, title: '월별 판매량(포)', titleFontSize: 11, titleColor: X.char, titleFontFace: FONT }));
    const top = M.cust.filter((x) => x.br === b).slice(0, 6);
    const rt = [[TH('주요 거래처'), TH('포'), TH('건'), TH('최근')]];
    top.forEach((x, i) => { const fill = zebra(i); rt.push([TD(x.site, { align: 'left', fill }), TD(f(x.qty), { fill, bold: true }), TD(x.n, { fill }), TD(x.last.slice(5), { align: 'center', fill })]); });
    s.addTable(rt, tblOpt({ x: 7.35, y: 3.3, w: 5.5, colW: [2.75, 1.0, 0.65, 1.1], rowH: 0.42, fontSize: 10 }));
    const dm = M.dorm.filter((x) => x.br === b);
    note(s, `상위 3곳 비중 ${pc(top.slice(0, 3).reduce((p, x) => p + x.qty, 0), M.ytd[b])}% · 휴면 경보 ${dm.length}곳${dm.length ? ' (' + dm.slice(0, 3).map((x) => x.site).join(', ') + ')' : ''}`);
  });

  // 12. 거래처 TOP + 휴면/신규
  s = content(`01  거래처 점검`, `상위 15곳이 물량의 ${pc(M.cust.slice(0, 15).reduce((p, c) => p + c.qty, 0), M.ytdT)}%`);
  const r12 = [[TH('#'), TH('거래처'), TH('지점'), TH('포'), TH('최근')]];
  M.cust.slice(0, 15).forEach((c, i) => { const fill = zebra(i); r12.push([TD(i + 1, { align: 'center', fill }), TD(c.site, { align: 'left', fill }), TD(BN[c.br] || c.br, { align: 'center', fill }), TD(f(c.qty), { fill, bold: true }), TD(c.last.slice(5), { align: 'center', fill })]); });
  s.addTable(r12, tblOpt({ x: 0.5, y: 1.5, w: 7.0, colW: [0.45, 3.35, 0.9, 1.2, 1.1], rowH: 0.3, fontSize: 9.5 }));
  box(s, 7.75, 1.5, 5.08, 2.75, X.light);
  T(s, `휴면 경보 ${M.dorm.length}곳`, { x: 7.95, y: 1.62, w: 4.7, h: 0.35, fontSize: 13, bold: true, color: X.red });
  T(s, `${CONF.dormDays}일 이상 무주문 · 올해 ${f(CONF.dormMin)}포 이상`, { x: 7.95, y: 1.97, w: 4.7, h: 0.28, fontSize: 9.5, color: X.mute });
  bullets(s, M.dorm.slice(0, 6).map((c) => `${c.site} (${BN[c.br] || c.br}) ${f(c.qty)}포 · 마지막 ${c.last.slice(5)}`).concat(M.dorm.length ? [] : ['해당 없음']), { x: 7.95, y: 2.32, w: 4.75, h: 1.85, fontSize: 10 });
  box(s, 7.75, 4.4, 5.08, 2.0, X.light);
  T(s, `신규 거래처 ${M.nw.length}곳 (최근 90일)`, { x: 7.95, y: 4.52, w: 4.7, h: 0.35, fontSize: 13, bold: true, color: X.grn });
  bullets(s, M.nw.slice(0, 4).map((c) => `${c.site} (${BN[c.br] || c.br}) ${f(c.qty)}포`).concat(M.nw.length ? [] : ['해당 없음']), { x: 7.95, y: 4.92, w: 4.75, h: 1.4, fontSize: 10 });

  // 13. 제설제
  s = content(`01  ${Y} 실적 결산`, `친환경 제설제 — ${f(M.sTon)}톤, 생산계획의 ${pc(M.sTon, CONF.snowPlan)}%`);
  stat(s, 0.5, 1.5, 3.2, f(M.sTon) + '톤', '주문 누계', `생산계획 ${CONF.snowPlan}톤`, true);
  stat(s, 0.5, 3.2, 3.2, M.snowN + '건', '주문 건수', `첫 납품 ${M.sFirst || '-'}`);
  stat(s, 0.5, 4.9, 3.2, M.snowSites + '곳', '수요기관', '지자체 · 군부대 · 공공기관');
  const sp = Object.entries(M.sSpec).sort((a, b) => b[1] - a[1]);
  if (sp.length) s.addChart(pres.charts.BAR, [{ name: '톤', labels: sp.map((x) => x[0].replace('DHECO-JS ', '')), values: sp.map((x) => Math.round(x[1] * 10) / 10) }], ch({ x: 3.95, y: 1.45, w: 4.3, h: 4.95, barDir: 'bar', chartColors: [X.blue], showValue: true, dataLabelPosition: 'outEnd', dataLabelFormatCode: '#,##0', valAxisHidden: true, valGridLine: { style: 'none' }, showLegend: false, catAxisOrientation: 'maxMin', showTitle: true, title: '규격별(톤)', titleFontSize: 11, titleColor: X.char, titleFontFace: FONT }));
  const r13 = [[TH('수요기관'), TH('톤')]];
  M.sSite.slice(0, 10).forEach((x, i) => { const fill = zebra(i); r13.push([TD(x.site, { align: 'left', fill }), TD(Math.round(x.ton * 10) / 10, { fill, bold: true })]); });
  s.addTable(r13, tblOpt({ x: 8.5, y: 1.55, w: 4.35, colW: [3.25, 1.1], rowH: 0.4, fontSize: 10 }));

  // 14. 진단
  s = content(`01  ${Y} 실적 결산`, '실적 진단');
  const cols = [
    ['잘된 점', X.grn, rank.slice(0, 2).map((x) => `${BN[x[0]]}: 계획 ${x[1]}%, 전년 대비 ${x[2]}`).concat(M.sTon ? [`제설제 ${f(M.sTon)}톤, ${M.snowSites}개 기관 확보`] : [])],
    ['미흡한 점', X.red, [`전사: 계획 ${pc(M.estT, M.p26T)}%, 전년 대비 ${chg(M.estT, M.p25T)}`].concat(rank.slice(-2).reverse().map((x) => `${BN[x[0]]}: 계획 ${x[1]}%, 전년 대비 ${x[2]}`))],
    ['확인할 사항', X.blue, [`휴면 경보 거래처 ${M.dorm.length}곳의 이탈 사유`, `부진 지점의 관급 입찰 수·낙찰률 변화`, '단가 데이터가 없어 매출액 기준 분석 불가 — 항목 추가 필요']],
  ];
  cols.forEach((c, i) => {
    const x = 0.5 + i * 4.15;
    box(s, x, 1.5, 3.98, 4.85);
    s.addShape(pres.shapes.OVAL, { x: x + 0.28, y: 1.75, w: 0.48, h: 0.48, fill: { color: c[1] }, line: { type: 'none' } });
    T(s, String(i + 1), { x: x + 0.28, y: 1.75, w: 0.48, h: 0.48, fontSize: 14, bold: true, color: X.white, align: 'center', valign: 'middle' });
    T(s, c[0], { x: x + 0.9, y: 1.75, w: 2.9, h: 0.48, fontSize: 17, bold: true, valign: 'middle' });
    bullets(s, c[2], { x: x + 0.3, y: 2.5, w: 3.45, h: 3.7, fontSize: 12.5, paraSpaceAfter: 12 });
  });

  // 15. 섹션 2 표지
  s = pres.addSlide({ masterName: 'DARK' });
  s.addText(`${N}년 사업계획`, { placeholder: 'title' });
  T(s, '도로보수재 회복  ·  제설제 확대  ·  아스팔트 프라이머 신규 진입', { x: 0.8, y: 3.55, w: 11, h: 0.5, fontSize: 18, color: X.ice });
  T(s, '02', { x: 0.8, y: 1.1, w: 3, h: 0.8, fontSize: 48, bold: true, color: X.yel });

  // 16. 3대 목표
  s = content(`02  ${N} 사업계획`, `${N} 3대 목표`);
  [['도로보수재', f(M.t27T) + '포', `${Y} 추정 대비 ${chg(M.t27T, M.estT)}\n${Y - 1} 실적 대비 ${chg(M.t27T, M.p25T)}`, X.char],
   ['친환경 제설제', f(CONF.snow27) + '톤', `${Y} 주문 ${f(M.sTon)}톤 대비 ${chg(CONF.snow27, M.sTon || 1)}\n1~3월 + 10~12월 시즌`, X.blue],
   ['아스팔트 프라이머', f(CONF.primer27) + 'L', '4월 공장 가동 → 5월 출하\n월 180,000L 능력, 평균 가동률 42%', X.ink]].forEach((t, i) => {
    const x = 0.5 + i * 4.15;
    box(s, x, 1.5, 3.98, 3.4, t[3]);
    T(s, t[0], { x: x + 0.32, y: 1.75, w: 3.4, h: 0.4, fontSize: 15, bold: true, color: i === 1 ? X.white : X.yel });
    T(s, t[1], { x: x + 0.32, y: 2.3, w: 3.4, h: 0.95, fontSize: 38, bold: true, color: X.white });
    T(s, t[2], { x: x + 0.32, y: 3.45, w: 3.4, h: 1.2, fontSize: 11.5, color: 'D5DAE0', valign: 'top' });
  });
  box(s, 0.5, 5.1, 12.33, 1.25);
  T(s, '목표 설정 원칙', { x: 0.8, y: 5.22, w: 4, h: 0.35, fontSize: 13, bold: true });
  T(s, '하락 추세에서 일괄 상향하지 않고 지점별 추정 실적에 회복 여력을 더해 산정. 제설제·프라이머는 생산 일정과 연동한 제안치로 경영회의 확정 필요', { x: 0.8, y: 5.57, w: 11.8, h: 0.7, fontSize: 12, color: X.char, valign: 'top' });

  // 17. 지점별 목표
  s = content(`02  ${N} 사업계획`, `지점별 ${N} 도로보수재 목표`);
  const why = { '본사': '관급 입찰 회복 + 수출 정기화', '경기지점': '전년 수준 회복', '충청지점': '올해 목표 재도전', '경상지점': '성장세 유지', '서인지점': '서울 자치구 신규 개척' };
  const r17 = [[TH('지점'), TH(`${Y} 계획`), TH(`${Y} 추정`), TH(`${N} 목표`), TH('증감'), TH('근거')]];
  BR.forEach((b, i) => { const fill = zebra(i); const c = chg(CONF.t27[b], M.est[b]); r17.push([TD(BN[b], { align: 'center', bold: true, fill }), TD(f(CONF.p26[b]), { fill, color: X.gray }), TD(f(M.est[b]), { fill }), TD(f(CONF.t27[b]), { fill, bold: true }), TD(c, { fill, bold: true, color: c.startsWith('+') ? X.grn : X.red }), TD(why[b], { fill, align: 'left' })]); });
  r17.push([TD('합계', { align: 'center', bold: true, fill: tf }), TD(f(M.p26T), { fill: tf, color: X.gray }), TD(f(M.estT), { fill: tf, bold: true }), TD(f(M.t27T), { fill: tf, bold: true }), TD(chg(M.t27T, M.estT), { fill: tf, bold: true }), TD('', { fill: tf })]);
  s.addTable(r17, tblOpt({ x: 0.5, y: 1.55, w: 7.7, colW: [0.8, 1.1, 1.1, 1.1, 0.9, 2.7], rowH: 0.5 }));
  s.addChart(pres.charts.BAR, [
    { name: `${Y} 추정`, labels: BR.map((b) => BN[b]), values: BR.map((b) => M.est[b]) },
    { name: `${N} 목표`, labels: BR.map((b) => BN[b]), values: BR.map((b) => CONF.t27[b]) },
  ], ch({ x: 8.4, y: 1.45, w: 4.45, h: 4.9, barDir: 'col', chartColors: [X.ice, X.char], showLegend: true, legendPos: 't', barGapWidthPct: 60 }));

  // 18. 지점별 전략
  s = content(`02  ${N} 사업계획`, '지점별 추진 전략');
  const st = {
    '본사': ['상위 관급처(종합건설본부 등) 재계약', '쿠웨이트·몽골 수출 정기 물량화', 'WATER FIX 지점 확산 교육 주관'],
    '경기지점': ['상위 사급 10곳 물량 변동 1분기 점검', '시·구청 관급 거래 확대', '월 1회 거래처 방문 보고'],
    '충청지점': ['국토관리사무소·도로관리사업소 확대', '동계용 포대 11월 전 선제 공급', '거래처 수 +20%'],
    '경상지점': ['대구 거점 재고로 성수기 대응', '사급 편중 → 시청·국토청 관급 보강', 'RPM 20kg 동계용 수요 선점'],
    '서인지점': ['서울 미거래 자치구 개척', '전북 도로관리사업소 연계 확대', '신규 거래처 15곳 확보'],
  };
  BR.forEach((b, i) => {
    const x = 0.5 + i * 2.49, w = 2.33;
    box(s, x, 1.5, w, 4.85);
    T(s, BN[b], { x: x + 0.2, y: 1.65, w: w - 0.4, h: 0.45, fontSize: 18, bold: true });
    box(s, x + 0.2, 2.18, w - 0.4, 0.42, X.yel, { rectRadius: 0.21 });
    T(s, f(CONF.t27[b]) + '포', { x: x + 0.2, y: 2.18, w: w - 0.4, h: 0.42, fontSize: 12, bold: true, align: 'center', valign: 'middle' });
    T(s, `추정 ${f(M.est[b])} → ${chg(CONF.t27[b], M.est[b])}`, { x: x + 0.2, y: 2.68, w: w - 0.4, h: 0.28, fontSize: 9, color: X.mute, align: 'center' });
    bullets(s, st[b], { x: x + 0.2, y: 3.1, w: w - 0.35, h: 3.1, fontSize: 11, paraSpaceAfter: 10 });
  });

  // 19. 제설제 로드맵
  s = content(`02  ${N} 사업계획`, `친환경 제설제 ${f(CONF.snow27)}톤 로드맵`);
  [['1분기', '시즌 잔여 대응', ['재구매 물량 확보', 'MAS 2단계경쟁 제안가 분석 운영', `납품 기관 ${M.snowSites}곳 재구매 의향 확인`]],
   ['2분기', '제품 경쟁력', ['혁신제품 지정 추진(특허·KCL)', '환경표지 품목 확대', '비수기 생산·재고 계획']],
   ['3분기', '사전 영업', ['전년 구매 기관 재구매 확약', '지점 영업망 판매 개시', '군부대·공공기관 신규 발굴']],
   ['4분기', '시즌 공급', ['10~12월 집중 공급', '1ton 백 대량 수요처 우선 배차', '혁신제품 시범구매 연계']]].forEach((q, i) => {
    const x = 0.5 + i * 3.1, w = 2.95;
    box(s, x, 1.5, w, 0.8, i === 3 ? X.blue : X.char);
    T(s, [{ text: q[0], options: { bold: true, color: X.yel, fontSize: 14, breakLine: true } }, { text: q[1], options: { color: X.white, fontSize: 11 } }], { x: x + 0.2, y: 1.5, w: w - 0.4, h: 0.8, valign: 'middle' });
    box(s, x, 2.45, w, 3.1);
    bullets(s, q[2], { x: x + 0.2, y: 2.62, w: w - 0.35, h: 2.85, fontSize: 11.5, paraSpaceAfter: 10 });
  });
  box(s, 0.5, 5.7, 12.33, 0.65, X.pale);
  T(s, '시장 근거: 2025년 친환경 제설제 조달 총매출 1,003억원, 이 중 다수공급자(MAS) 245억원', { x: 0.75, y: 5.7, w: 11.9, h: 0.65, fontSize: 12, valign: 'middle' });

  // 20. 프라이머
  s = content(`02  ${N} 사업계획`, '아스팔트 프라이머 — 신규 매출원');
  [['1~3월', '인허가·설비\n위험물 일반취급소'], ['4월', '공장 가동\n시운전'], ['5월', '출하 개시\nKS M 2270 추진'], ['6~12월', '가동률 확대\n20% → 60%']].forEach((t, i) => {
    const x = 0.5 + i * 2.05;
    s.addShape(pres.shapes.OVAL, { x: x + 0.62, y: 1.55, w: 0.66, h: 0.66, fill: { color: i === 1 ? X.yel : X.char }, line: { type: 'none' } });
    T(s, String(i + 1), { x: x + 0.62, y: 1.55, w: 0.66, h: 0.66, fontSize: 16, bold: true, color: i === 1 ? X.ink : X.white, align: 'center', valign: 'middle' });
    if (i < 3) s.addShape(pres.shapes.LINE, { x: x + 1.38, y: 1.88, w: 1.3, h: 0, line: { color: X.line, width: 2 } });
    T(s, t[0], { x, y: 2.35, w: 1.9, h: 0.35, fontSize: 13, bold: true, align: 'center' });
    T(s, t[1], { x, y: 2.72, w: 1.9, h: 0.7, fontSize: 10.5, color: X.mute, align: 'center', valign: 'top' });
  });
  box(s, 0.5, 3.75, 8.05, 2.6);
  T(s, '영업 전략', { x: 0.8, y: 3.9, w: 4, h: 0.35, fontSize: 14, bold: true });
  bullets(s, [`도로보수재 거래처 ${f(M.custT)}곳에 보수재 + 프라이머 묶음 제안`, '동남유화 벌크 조달 → 자체 충진으로 원가 경쟁력', '기존 B2B 유통 채널 승계 + 자체 브랜드 소매 병행', `${Y}년 유화제 상품 판매 ${f(M.primer)}통 → 자체 생산 제품으로 전환`], { x: 0.8, y: 4.32, w: 7.5, h: 1.95, fontSize: 12 });
  box(s, 8.8, 1.5, 4.03, 4.85, X.ink);
  T(s, `${N} 판매 목표(안)`, { x: 9.1, y: 1.75, w: 3.5, h: 0.35, fontSize: 13, bold: true, color: X.yel });
  T(s, f(CONF.primer27) + 'L', { x: 9.1, y: 2.2, w: 3.5, h: 0.85, fontSize: 36, bold: true, color: X.white });
  T(s, `18L 기준 약 ${f(CONF.primer27 / 18)}통`, { x: 9.1, y: 3.05, w: 3.5, h: 0.35, fontSize: 12, color: 'C9CED6' });
  bullets(s, ['생산능력 월 180,000L', '5~12월 8개월 × 평균 가동률 42%', '가동이 한 달 늦어지면 약 75,000L 감소'], { x: 9.1, y: 3.65, w: 3.55, h: 2.4, fontSize: 11.5, color: 'D5DAE0' });

  // 21. 관리 체계
  s = content(`02  ${N} 사업계획`, '영업 관리 체계 — 수량에서 매출·채널 관리로');
  [['월간 지점 점검', '매월 5일', '목표 대비 달성률, 신규·이탈 거래처, 다음 달 수주 전망 보고'],
   ['휴면 거래처 경보', '상시', `${CONF.dormDays}일 이상 무주문 + ${f(CONF.dormMin)}포 이상 거래처 자동 표시 (현재 ${M.dorm.length}곳)`],
   ['주문 데이터 정비', '1월 중', '관급/사급 구분·계약 단가·수요기관 항목 추가 → 매출액 기준 분석'],
   ['성수기 사전 점검', '매년 2월', '3~4월 물량 집중 대비 재고·차량·동계용 포대 확보 점검']].forEach((m, i) => {
    const x = 0.5 + (i % 2) * 6.22, y = 1.5 + Math.floor(i / 2) * 2.45;
    box(s, x, y, 6.1, 2.25);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.3, w: 0.55, h: 0.55, fill: { color: X.yel }, line: { type: 'none' } });
    T(s, String(i + 1), { x: x + 0.3, y: y + 0.3, w: 0.55, h: 0.55, fontSize: 15, bold: true, align: 'center', valign: 'middle' });
    T(s, m[0], { x: x + 1.05, y: y + 0.3, w: 3.3, h: 0.55, fontSize: 16, bold: true, valign: 'middle' });
    box(s, x + 4.5, y + 0.36, 1.35, 0.42, X.char, { rectRadius: 0.21 });
    T(s, m[1], { x: x + 4.5, y: y + 0.36, w: 1.35, h: 0.42, fontSize: 10.5, bold: true, color: X.white, align: 'center', valign: 'middle' });
    T(s, m[2], { x: x + 0.3, y: y + 1.05, w: 5.5, h: 1.0, fontSize: 12, color: X.char, valign: 'top' });
  });

  // 22. 분기 실행
  s = content(`02  ${N} 사업계획`, '분기별 실행 계획');
  const plan = [
    ['도로보수재', '2월 성수기 재고 확보\n부진 지점 거래처 점검', '3~4월 성수기 공급\n관급 입찰 집중', '하반기 관급 발굴\n수출 선적', '동계용 포대 공급\n다음 해 목표 수립'],
    ['친환경 제설제', '시즌 재구매 대응\n2단계경쟁', '혁신제품 지정 추진\n비수기 생산', '기관 재구매 확약\n지점 판매 개시', '시즌 집중 공급'],
    ['아스팔트 프라이머', '인허가·설비 완료', '4월 가동, 5월 출하', 'KS M 2270 인증\n교차 판매 확대', '가동률 60% 도달'],
    ['영업 관리', '주문 데이터 항목 추가\n지점 목표 확정', '월간 점검 정착', '상반기 리뷰·목표 조정', '연간 결산'],
  ];
  const r22 = [[TH('구분'), TH('1분기'), TH('2분기'), TH('3분기'), TH('4분기')]];
  plan.forEach((p, i) => { const fill = zebra(i); r22.push([TD(p[0], { align: 'center', bold: true, fill }), ...p.slice(1).map((t) => TD(t, { align: 'left', valign: 'top', fill, color: X.char }))]); });
  s.addTable(r22, tblOpt({ x: 0.5, y: 1.55, w: 12.33, colW: [2.13, 2.55, 2.55, 2.55, 2.55], rowH: [0.45, 1.1, 1.1, 1.1, 1.1], margin: [0.08, 0.12, 0.08, 0.12] }));

  // 23. 결정 요청
  s = pres.addSlide({ masterName: 'DARK' });
  T(s, '결정 요청 사항', { x: 0.8, y: 0.75, w: 11, h: 0.8, fontSize: 36, bold: true, color: X.white });
  [[`${N} 도로보수재 목표`, `${f(M.t27T)}포 및 지점별 배분 확정`], ['제설제 생산 계획', `${f(CONF.snow27)}톤 승인`], ['프라이머 판매 목표', `${f(CONF.primer27)}L(안) 및 전담 영업 인력 배치`], ['주문 시스템 개선', '관급/사급·단가·수요기관 항목 추가 (1월 중)']].forEach((a, i) => {
    const y = 2.0 + i * 1.2;
    box(s, 0.8, y, 11.7, 0.98, X.char);
    s.addShape(pres.shapes.OVAL, { x: 1.05, y: y + 0.22, w: 0.54, h: 0.54, fill: { color: X.yel }, line: { type: 'none' } });
    T(s, String(i + 1), { x: 1.05, y: y + 0.22, w: 0.54, h: 0.54, fontSize: 16, bold: true, align: 'center', valign: 'middle' });
    T(s, a[0], { x: 1.85, y, w: 3.9, h: 0.98, fontSize: 17, bold: true, color: X.white, valign: 'middle' });
    T(s, a[1], { x: 5.8, y, w: 6.5, h: 0.98, fontSize: 14, color: X.ice, valign: 'middle' });
  });

  const raw = await pres.write({ outputType: 'blob' });
  // 폴더 항목 없는 ZIP으로 다시 묶기 (클라우드 저장소 호환)
  try {
    if (!window.JSZip) await new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); });
    const src = await window.JSZip.loadAsync(raw); const out = new window.JSZip();
    for (const name of Object.keys(src.files)) { const e = src.files[name]; if (!e.dir) out.file(name, await e.async('uint8array'), { createFolders: false }); }
    return await out.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
  } catch (e) { return raw; }
};
