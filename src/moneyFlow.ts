/*
  「利益と預金の見比べ表」の数字と描画。
  1年の出来事を1行ずつ書き足し、利益（PL）と預金（CF）を横に並べ、ずれた分をBSの動きで説明する。
  数字はすべて説明用の架空のもの（単位：百万円）。OPEN と ROWS を変えれば全場面が変わる。
*/
type Bs = { cash: number; ar: number; inv: number; fa: number; ap: number; loan: number; na: number };
type Row = { nav: string; label: string; title: string; text: string; profit: number; d: Partial<Bs> };

const NAMES: Record<keyof Bs, string> = { cash: '預金', ar: '売掛金', inv: '在庫', fa: '設備', ap: '買掛金', loan: '借入金', na: '純資産' };
const OPEN: Bs = { cash: 120, ar: 150, inv: 80, fa: 250, ap: 90, loan: 260, na: 250 };

const ROWS: Row[] = [
  { nav: '売上', label: '売上', title: '売上1,200のうち、入金は1,170', text: 'まだ受け取っていない30は、売掛金としてBSに残ります。', profit: 1200, d: { cash: 1170, ar: 30 } },
  { nav: '仕入', label: '仕入', title: '原価は840、支払いは850', text: '売れ残った在庫が20増え、後で払う買掛金が10増えました。', profit: -840, d: { cash: -850, inv: 20, ap: 10 } },
  { nav: '経費', label: '経費', title: '経費は320、支払いは290', text: '差の30は減価償却です。設備の価値を減らすだけで、お金は出ません。', profit: -320, d: { cash: -290, fa: -30 } },
  { nav: '税金', label: '利息・税金', title: '利息と税金は、どちらも16', text: 'ここまでで利益は24。預金も14増えています。', profit: -16, d: { cash: -16 } },
  { nav: '設備', label: '設備の購入', title: '設備に40払っても、利益は動かない', text: '買った時点では費用にならず、BSの設備が増えます。', profit: 0, d: { cash: -40, fa: 40 } },
  { nav: '返済', label: '借入の返済', title: '借入を36返しても、利益は動かない', text: '元本の返済は費用ではなく、BSの借入金が減ります。', profit: 0, d: { cash: -36, loan: -36 } },
];

export const SCENES = [
  { nav: 'はじめ', title: '同じ1年でも、利益と預金はこれだけ違う', text: '架空の会社の1年を、利益と預金を横に並べて見比べます。' },
  ...ROWS.map(({ nav, title, text }) => ({ nav, title, text })),
  { nav: 'BS', title: 'ずれた分は、BSの動きに出ている', text: '期首と期末のBSを比べると、預金が減り、ほかの項目が動いています。' },
  { nav: 'まとめ', title: '利益と預金の差86の内訳', text: '設備、返済、売掛金、在庫。利益だけを見ていると、気づきにくいところです。' },
];
export const ANIM_SECONDS = 2.4;

const total = (k: keyof Bs) => ROWS.reduce((a, r) => a + (r.d[k] ?? 0), 0);
const PROFIT = ROWS.reduce((a, r) => a + r.profit, 0);
const CASH = total('cash');
const END: Bs = { ...OPEN };
for (const k of Object.keys(OPEN) as (keyof Bs)[]) END[k] += k === 'na' ? PROFIT : total(k);
const DEPRECIATION = -(ROWS[2].d.fa ?? 0), CAPEX = ROWS[4].d.fa ?? 0;
const LESS: [string, number][] = [['設備の購入', CAPEX], ['借入の返済', -total('loan')], ['売掛金の増加', total('ar')], ['在庫の増加', total('inv')]];
const MORE: [string, number][] = [['減価償却', DEPRECIATION], ['買掛金の増加', total('ap')]];
const sum = (a: [string, number][]) => a.reduce((s, x) => s + x[1], 0);

/** 数字のつながりの検算。すべて true なら正しい */
export const checks = () => [
  END.cash + END.ar + END.inv + END.fa === END.ap + END.loan + END.na,
  OPEN.cash + OPEN.ar + OPEN.inv + OPEN.fa === OPEN.ap + OPEN.loan + OPEN.na,
  sum(LESS) - sum(MORE) === PROFIT - CASH,
  ...ROWS.map(({ profit, d }) => (d.cash ?? 0) + (d.ar ?? 0) + (d.inv ?? 0) + (d.fa ?? 0) === (d.ap ?? 0) + (d.loan ?? 0) + profit),
];

const NAVY = '#1E2761', TEAL = '#0f766e', INK = '#1e293b', MUTE = '#64748b', LINE = '#dbe2ea', PNAVY = '#eceef7', PTEAL = '#e6f3f1';
const num = (n: number) => (n < 0 ? '▲' : '') + Math.abs(n).toLocaleString('en-US');
const signed = (n: number) => (n > 0 ? '+' : '') + num(n);
const ease = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
type TO = { w?: number; c?: string; a?: string; o?: number };
const T = (x: number, y: number, s: string, z: number, o: TO = {}) =>
  `<text x="${x}" y="${y}" font-size="${z}" font-weight="${o.w ?? 400}" fill="${o.c ?? INK}" text-anchor="${o.a ?? 'start'}" opacity="${o.o ?? 1}">${s}</text>`;
const R = (x: number, y: number, w: number, h: number, fill: string, r = 0, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" opacity="${o}"/>`;
const rule = (y: number) => `<path d="M0 ${y}H700" stroke="${LINE}" stroke-width="2"/>`;

function opening() {
  const card = (x: number, name: string, sub: string, v: number, c: string) =>
    R(x, 0, 340, 300, c, 20) + T(x + 170, 62, name, 34, { w: 700, a: 'middle', c: '#fff' }) + T(x + 170, 186, signed(v), 112, { w: 700, a: 'middle', c: '#fff' }) + T(x + 170, 258, sub, 26, { a: 'middle', c: '#fff' });
  let h = card(0, '1年の利益', 'PLで分かる', PROFIT, NAVY) + card(360, '預金の増減', 'CFで分かる', CASH, TEAL);
  h += T(350, 384, `差は${PROFIT - CASH}。その行き先はBSで分かる`, 32, { w: 700, a: 'middle', c: NAVY });
  [['PL', '1年でいくらもうけたかの表', NAVY], ['CF', '1年でお金がどう出入りしたかの表', TEAL], ['BS', 'いま何が残っているかの表', '#475569']].forEach(([k, s, c], j) => {
    const y = 440 + j * 92;
    h += rule(y) + T(20, y + 60, k, 38, { w: 700, c }) + T(110, y + 58, s, 29);
  });
  return h + rule(716);
}

function table(i: number, u: number) {
  const top = 104, rh = 84, bot = top + rh * ROWS.length;
  let h = R(160, 0, 172, 728, PNAVY, 14) + R(344, 0, 172, 728, PTEAL, 14);
  h += T(246, 42, '利益', 32, { w: 700, a: 'middle', c: NAVY }) + T(246, 78, 'PL', 25, { a: 'middle', c: NAVY });
  h += T(430, 42, '預金', 32, { w: 700, a: 'middle', c: TEAL }) + T(430, 78, 'CF', 25, { a: 'middle', c: TEAL });
  h += T(536, 42, '残高の動き', 30, { w: 700 }) + T(536, 78, 'BS', 25, { c: MUTE });
  ROWS.forEach((r, j) => {
    const y = top + j * rh, now = j === i - 1, done = j < i - 1, dim = done ? 0.55 : 1;
    const at = (d: number) => (done ? dim : now ? ease((u - d) / 0.4) : 0);
    h += rule(y);
    if (now) h += `<rect x="1.5" y="${y + 5}" width="697" height="${rh - 10}" rx="10" fill="#fff" stroke="${INK}" stroke-width="3" opacity="${ease(u / 0.35)}"/>`;
    h += T(14, y + 52, r.label, 27, { w: now ? 700 : 400, c: now ? INK : MUTE, o: j < i ? 1 : 0.55 });
    h += T(320, y + 56, signed(r.profit), 38, { w: 700, a: 'end', c: NAVY, o: at(0.35) }) + T(504, y + 56, signed(r.d.cash ?? 0), 38, { w: 700, a: 'end', c: TEAL, o: at(0.8) });
    const ks = (Object.keys(r.d) as (keyof Bs)[]).filter((k) => k !== 'cash');
    if (!ks.length) h += T(536, y + 52, '動きなし', 26, { c: MUTE, o: at(1.25) });
    ks.forEach((k, n) => {
      const yy = ks.length > 1 ? y + 37 + n * 31 : y + 52;
      h += T(536, yy, NAMES[k], 26, { o: at(1.25) }) + T(690, yy, signed(r.d[k] ?? 0), 28, { w: 700, a: 'end', o: at(1.25) });
    });
  });
  h += R(0, bot, 700, 2, INK);
  // 合計は、新しい行が出そろってから次の値に変わる
  const n = i - (u < 1.8 ? 1 : 0), o = u < 1.8 ? 1 - ease((u - 1.55) / 0.25) : ease((u - 1.8) / 0.3);
  const p = ROWS.slice(0, n).reduce((a, r) => a + r.profit, 0), c = ROWS.slice(0, n).reduce((a, r) => a + (r.d.cash ?? 0), 0);
  h += T(14, bot + 74, i === ROWS.length ? '1年の合計' : 'ここまで', 28, { w: 700 });
  h += T(320, bot + 77, signed(p), 46, { w: 700, a: 'end', c: NAVY, o }) + T(504, bot + 77, signed(c), 46, { w: 700, a: 'end', c: TEAL, o });
  return h + T(536, bot + 74, '差', 28, { w: 700 }) + T(690, bot + 77, num(p - c), 46, { w: 700, a: 'end', o });
}

function balance(u: number) {
  let h = T(566, 34, '期首', 28, { w: 700, a: 'end', c: MUTE }) + T(692, 34, '期末', 28, { w: 700, a: 'end' }), y = 52;
  const g = ease((u - 0.4) / 1);
  const line = (k: keyof Bs) => {
    const c = k === 'cash' ? TEAL : NAVY, a = OPEN[k], b = END[k];
    h += rule(y) + T(14, y + 46, NAMES[k], 28, { w: k === 'cash' ? 700 : 400, c: k === 'cash' ? TEAL : INK });
    h += R(140, y + 14, a, 18, '#cbd5e1', 9) + R(140, y + 39, a + (b - a) * g, 18, c, 9);
    h += T(566, y + 48, num(a), 34, { a: 'end', c: MUTE }) + T(692, y + 49, num(b), 40, { w: 700, a: 'end', c: k === 'cash' ? TEAL : INK });
    y += 72;
  };
  const totalLine = (s: string, a: number, b: number) => {
    h += R(0, y, 700, 66, '#f1f5f9') + T(14, y + 43, s, 28, { w: 700 }) + T(566, y + 45, num(a), 34, { a: 'end', c: MUTE }) + T(692, y + 46, num(b), 38, { w: 700, a: 'end' });
    y += 78;
  };
  (['cash', 'ar', 'inv', 'fa'] as const).forEach(line);
  totalLine('資産の合計', OPEN.cash + OPEN.ar + OPEN.inv + OPEN.fa, END.cash + END.ar + END.inv + END.fa);
  (['ap', 'loan', 'na'] as const).forEach(line);
  totalLine('負債と純資産の合計', OPEN.ap + OPEN.loan + OPEN.na, END.ap + END.loan + END.na);
  return h;
}

function summary(u: number) {
  let h = '', y = 0, n = 0;
  const group = (s: string, list: [string, number][], c: string) => {
    h += T(0, y + 34, s, 29, { w: 700, c }) + T(692, y + 36, num(sum(list)), 42, { w: 700, a: 'end', c });
    y += 58;
    for (const [name, v] of list) {
      const g = ease((u - 0.2 - n++ * 0.25) / 0.5);
      h += rule(y) + T(14, y + 46, name, 27) + R(200, y + 20, v * 9.5 * g, 34, c, 8) + T(692, y + 49, num(v), 36, { w: 700, a: 'end' });
      y += 74;
    }
    y += 26;
  };
  group('預金が、利益より少なくなる理由', LESS, NAVY);
  group('預金が、利益より多くなる理由', MORE, TEAL);
  return h + R(0, y, 700, 84, '#f1f5f9', 14) + T(350, y + 54, `${sum(LESS)} − ${sum(MORE)} ＝ 差の${PROFIT - CASH}`, 36, { w: 700, a: 'middle' });
}

/** 場面 i の、始まってから u 秒後の図（SVGの中身）を返す */
export function drawScene(i: number, u: number) {
  if (i === 0) return opening();
  if (i <= ROWS.length) return table(i, u);
  return i === ROWS.length + 1 ? balance(u) : summary(u);
}
