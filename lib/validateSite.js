import { ApiError } from './adminApi';

const str = (v, max) => String(v ?? '').trim().slice(0, max);
const url = (v) => {
  const s = str(v, 400);
  if (!s) return '';
  try {
    const u = new URL(s);
    return u.protocol === 'https:' || u.protocol === 'http:' ? s : null;
  } catch (e) {
    return null;
  }
};
const lines = (a, max, each) => (Array.isArray(a) ? a : []).map((x) => str(x, each)).filter(Boolean).slice(0, max);
const slug = (t) => String(t || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
function fail(errors) {
  throw new ApiError(errors.slice(0, 6).join(' '), 400, { errors });
}

// Resources page: checklists and FAQ are editable. Charts, deadlines and comparisons stay as they are.
export function validateResources(input, current) {
  const e = [];
  const ctries = (current.ctries || []).map((c) => c.id);
  const cats = (current.cats || []).map((c) => c.id);
  const seen = new Set();
  const checks = (Array.isArray(input.checks) ? input.checks : []).slice(0, 300).map((c, i) => {
    const n = `Checklist ${i + 1}`;
    const title = str(c.title, 140);
    if (!title) e.push(`${n}: add a title.`);
    let id = slug(c.id) || slug(title) || 'item-' + (i + 1);
    while (seen.has(id)) id += '-2';
    seen.add(id);
    if (!ctries.includes(c.ctry)) e.push(`${n}: choose a country.`);
    if (!cats.includes(c.cat)) e.push(`${n}: choose a category.`);
    const items = lines(c.items, 60, 400);
    if (!items.length) e.push(`${n} (${title || 'untitled'}): add at least one item.`);
    const link = url(c.link);
    if (link === null) e.push(`${n}: the authority link must start with https://`);
    const src = (Array.isArray(c.src) ? c.src : []).slice(0, 8).map((s) => [str(s && s[0], 160), url(s && s[1])]).filter((s) => s[0] || s[1]);
    if (src.some((s) => !s[0] || !s[1])) e.push(`${n}: each source needs a name and an https:// address.`);
    const out = { id, ctry: c.ctry, cat: c.cat, title, reg: str(c.reg, 140), link: link || '', sub: str(c.sub, 240), items, note: str(c.note, 700) };
    if (src.length) out.src = src;
    return out;
  });
  const faq = (Array.isArray(input.faq) ? input.faq : []).slice(0, 120).map((q, i) => {
    const a = [str(q && q[0], 220), str(q && q[1], 1200), ['all'].concat(ctries).includes(q && q[2]) ? q[2] : 'all'];
    if (!a[0] || !a[1]) e.push(`FAQ ${i + 1}: add both a question and an answer.`);
    return a;
  });
  if (e.length) fail(e);
  return { ...current, checks, faq };
}

// Legal pages
export function validateLegal(input) {
  const e = [];
  const updated = /^\d{4}-\d{2}-\d{2}$/.test(String(input.updated || '')) ? input.updated : new Date().toISOString().slice(0, 10);
  const doc = (d, name) => {
    d = d || {};
    const lead = str(d.lead, 400);
    if (!lead) e.push(`${name}: add the short intro.`);
    const summary = lines(d.summary, 10, 400);
    const seen = new Set();
    const sections = (Array.isArray(d.sections) ? d.sections : []).slice(0, 40).map((s, i) => {
      const h = str(s && s.h, 120);
      if (!h) e.push(`${name} section ${i + 1}: add a heading.`);
      let id = slug(h) || 'section-' + (i + 1);
      while (seen.has(id)) id += '-2';
      seen.add(id);
      const p = lines(s && s.p, 20, 3000);
      const ul = lines(s && s.ul, 30, 800);
      if (!p.length && !ul.length) e.push(`${name} section "${h}": add some text.`);
      const out = { id, h };
      if (p.length) out.p = p;
      if (ul.length) out.ul = ul;
      return out;
    });
    if (!sections.length) e.push(`${name}: add at least one section.`);
    return { lead, summary, sections };
  };
  const value = { updated, privacy: doc(input.privacy, 'Privacy Policy'), terms: doc(input.terms, 'Terms of Service') };
  if (e.length) fail(e);
  return value;
}
