// BIZEASE DESK Life & Career Desk: pure functions. No built-in grade scales, tariffs or prices.
import { num, r2 } from './docKinds';

const pos = (s) => Math.max(num(s), 0);
const has = (v) => v !== '' && v !== undefined && v !== null && String(v).trim() !== '';

/** Semester GPA and combined CGPA. courses: [{name, credits, points}]. prev: earlier credits and CGPA. */
export function gpa({ courses, prevCredits, prevCgpa, target, plannedCredits, maxPoint }) {
  const rows = (courses || []).filter((c) => pos(c.credits) > 0 && has(c.points));
  const cr = rows.reduce((a, c) => a + pos(c.credits), 0);
  const qp = rows.reduce((a, c) => a + pos(c.credits) * pos(c.points), 0);
  const out = { credits: cr, gpa: cr > 0 ? qp / cr : null, cgpa: null, need: null };
  const pc = pos(prevCredits), pg = pos(prevCgpa);
  if (cr > 0) out.cgpa = (qp + pc * pg) / (cr + pc);
  else if (pc > 0 && has(prevCgpa)) out.cgpa = pg;
  const pl = pos(plannedCredits), tg = pos(target);
  if (pl > 0 && tg > 0) {
    const need = (tg * (pc + pl) - pc * pg) / pl;
    out.need = Math.max(need, 0);
    const mx = pos(maxPoint);
    out.reachable = mx > 0 ? need <= mx + 1e-9 : null;
  }
  return out;
}

/** Common percentage questions. */
export function percent(o) {
  const a = num(o.a), b = num(o.b);
  switch (o.mode) {
    case 'of': return has(o.a) && has(o.b) ? { label: `${o.a}% of ${o.b}`, value: (a / 100) * b } : null;
    case 'what': return has(o.a) && has(o.b) && b !== 0 ? { label: `${o.a} as a % of ${o.b}`, value: (a / b) * 100, pct: true } : null;
    case 'change': return has(o.a) && has(o.b) && a !== 0 ? { label: `Change from ${o.a} to ${o.b}`, value: ((b - a) / Math.abs(a)) * 100, pct: true, signed: true } : null;
    case 'add': return has(o.a) && has(o.b) ? { label: `${o.b} plus ${o.a}%`, value: b * (1 + a / 100) } : null;
    case 'sub': return has(o.a) && has(o.b) ? { label: `${o.b} minus ${o.a}%`, value: b * (1 - a / 100) } : null;
    default: return null;
  }
}

/** Fuel average and trip cost. Distance in km, fuel in litres, prices in Rs. */
export function fuel(o) {
  const km = pos(o.km), l = pos(o.litres);
  if (km <= 0 || l <= 0) return null;
  const avg = km / l, price = pos(o.price);
  const out = { avg, per100: (l / km) * 100 };
  if (price > 0) {
    out.perKm = price / avg;
    if (pos(o.trip) > 0) out.trip = r2(out.perKm * pos(o.trip));
    if (pos(o.month) > 0) { out.monthKm = pos(o.month); out.monthCost = r2(out.perKm * pos(o.month)); out.monthLitres = pos(o.month) / avg; }
  }
  return out;
}

/** Monthly household budget. income and spend: [{label, amount}]. */
export function household({ income, spend }) {
  const inc = (income || []).reduce((a, x) => a + pos(x.amount), 0);
  const rows = (spend || []).map((x) => ({ label: x.label, amount: pos(x.amount) })).filter((x) => x.amount > 0);
  const exp = rows.reduce((a, x) => a + x.amount, 0);
  if (inc <= 0 && exp <= 0) return null;
  rows.forEach((x) => { x.share = exp > 0 ? (x.amount / exp) * 100 : 0; x.ofIncome = inc > 0 ? (x.amount / inc) * 100 : null; });
  return { inc: r2(inc), exp: r2(exp), left: r2(inc - exp), rate: inc > 0 ? ((inc - exp) / inc) * 100 : null, rows: rows.sort((a, b) => b.amount - a.amount) };
}

/** Solar payback from your own figures. growth and degradation in % per year. */
export function solar(o) {
  const cost = pos(o.cost), save = pos(o.save) * 12, maint = pos(o.maint), g = num(o.growth) / 100, d = Math.min(pos(o.degr), 100) / 100;
  const years = Math.min(Math.max(Math.round(pos(o.years)), 0), 40);
  if (cost <= 0 || save <= 0 || years <= 0) return null;
  let cum = -cost, payback = null, total = 0;
  const rows = [];
  for (let y = 1; y <= years; y++) {
    const s = save * Math.pow(1 + g, y - 1) * Math.pow(1 - d, y - 1) - maint;
    const prev = cum;
    cum += s; total += s;
    if (payback === null && cum >= 0 && s > 0) payback = y - 1 + -prev / s;
    rows.push({ y, s: r2(s), cum: r2(cum) });
  }
  return { rows, payback, total: r2(total), net: r2(total - cost), roi: ((total - cost) / cost) * 100, years };
}

/** Weighted marks. parts: [{name, weight, got, out}]. target: overall % wanted. */
export function marks({ parts, target }) {
  const rows = (parts || []).filter((p) => pos(p.weight) > 0).map((p) => {
    const done = has(p.got) && pos(p.out) > 0;
    return { name: p.name, weight: pos(p.weight), done, pct: done ? (pos(p.got) / pos(p.out)) * 100 : null };
  });
  if (!rows.length) return null;
  const W = rows.reduce((a, r) => a + r.weight, 0);
  const doneRows = rows.filter((r) => r.done);
  const Wd = doneRows.reduce((a, r) => a + r.weight, 0);
  const earned = doneRows.reduce((a, r) => a + (r.weight * r.pct) / 100, 0);
  const out = { rows, W, Wd, earned, left: W - Wd, pctSoFar: Wd > 0 ? (earned / Wd) * 100 : null, overall: Wd === W ? (earned / W) * 100 : null };
  if (has(target) && W - Wd > 1e-9) {
    const need = ((pos(target) / 100) * W - earned) / (W - Wd) * 100;
    out.need = Math.max(need, 0);
    out.possible = need <= 100 + 1e-9;
  }
  return out;
}
