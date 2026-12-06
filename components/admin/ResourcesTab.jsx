'use client';
import { useEffect, useState } from 'react';
import { api, useGuard, lines, splitLines } from './shared';

const srcText = (a) => (Array.isArray(a) ? a.map((s) => s[0] + ' | ' + s[1]).join('\n') : '');
const parseSrc = (t) => splitLines(t).map((l) => { const i = l.lastIndexOf('|'); return i < 0 ? [l.trim(), ''] : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; });

export default function ResourcesTab({ say, onAuth }) {
  const [d, setD] = useState(null);
  const [ctry, setCtry] = useState('pk');
  const [view, setView] = useState('check');
  const [open, setOpen] = useState('');
  const [busy, setBusy] = useState(false);
  const fail = useGuard(onAuth, say);
  useEffect(() => {
    (async () => {
      try {
        setD(await api('GET', '/api/admin/resources'));
      } catch (e) {
        fail(e);
      }
    })();
  }, [fail]);
  if (!d) return <div className="adm-card">Loading…</div>;
  const updCheck = (i, patch) => setD({ ...d, checks: d.checks.map((c, j) => (j === i ? { ...c, ...patch } : c)) });
  const updFaq = (i, k, v) => setD({ ...d, faq: d.faq.map((q, j) => (j === i ? q.map((x, m) => (m === k ? v : x)) : q)) });
  async function save() {
    setBusy(true);
    try {
      await api('PUT', '/api/admin/resources', { checks: d.checks, faq: d.faq });
      say('Saved. The Resources page updates in about a minute.');
    } catch (e) {
      fail(e);
    }
    setBusy(false);
  }
  const mine = d.checks.map((c, i) => [c, i]).filter(([c]) => c.ctry === ctry);
  return (
    <div className="adm-card">
      <h2>Resources page</h2>
      <p className="sub">Edit the country checklists and the FAQ. Charts, deadline tables and comparisons are changed in the code.</p>
      <div className="adm-seg" role="tablist">
        {[['check', 'Checklists'], ['faq', 'FAQ']].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={view === k} className={view === k ? 'on' : ''} onClick={() => setView(k)}>{l}</button>
        ))}
      </div>
      {view === 'check' && (
        <>
          <div className="adm-chips">
            {d.ctries.map((c) => (
              <button key={c.id} className={ctry === c.id ? 'on' : ''} onClick={() => { setCtry(c.id); setOpen(''); }}>
                {c.t} <em>{d.checks.filter((x) => x.ctry === c.id).length}</em>
              </button>
            ))}
          </div>
          {mine.map(([c, i]) => (
            <div className="jobrow" key={c.id + i}>
              <button className="adm-acc" onClick={() => setOpen(open === c.id ? '' : c.id)} aria-expanded={open === c.id}>
                <b>{c.title || 'Untitled checklist'}</b>
                <span>{c.items.length} items</span>
              </button>
              {open === c.id && (
                <div>
                  <label htmlFor={'rt' + i}>Title *</label>
                  <input id={'rt' + i} type="text" value={c.title} onChange={(e) => updCheck(i, { title: e.target.value })} />
                  <div className="row">
                    <div>
                      <label htmlFor={'rc' + i}>Category</label>
                      <select id={'rc' + i} value={c.cat} onChange={(e) => updCheck(i, { cat: e.target.value })}>
                        {d.cats.map((x) => <option key={x.id} value={x.id}>{x.t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={'rn' + i}>Country</label>
                      <select id={'rn' + i} value={c.ctry} onChange={(e) => updCheck(i, { ctry: e.target.value })}>
                        {d.ctries.map((x) => <option key={x.id} value={x.id}>{x.t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="row">
                    <div>
                      <label htmlFor={'rr' + i}>Authority <small>(name shown on the page)</small></label>
                      <input id={'rr' + i} type="text" value={c.reg || ''} onChange={(e) => updCheck(i, { reg: e.target.value })} />
                    </div>
                    <div>
                      <label htmlFor={'rl' + i}>Authority link <small>(https://, optional)</small></label>
                      <input id={'rl' + i} type="url" value={c.link || ''} onChange={(e) => updCheck(i, { link: e.target.value })} />
                    </div>
                  </div>
                  <label htmlFor={'rs' + i}>One-line summary</label>
                  <input id={'rs' + i} type="text" value={c.sub || ''} onChange={(e) => updCheck(i, { sub: e.target.value })} />
                  <label htmlFor={'ri' + i}>Checklist items <small>(one per line)</small></label>
                  <textarea id={'ri' + i} rows={9} value={lines(c.items)} onChange={(e) => updCheck(i, { items: e.target.value.split('\n') })} />
                  <label htmlFor={'ro' + i}>Note under the list</label>
                  <textarea id={'ro' + i} rows={3} value={c.note || ''} onChange={(e) => updCheck(i, { note: e.target.value })} />
                  <label htmlFor={'rx' + i}>Official sources <small>(one per line: Name | https://address)</small></label>
                  <textarea id={'rx' + i} rows={3} value={srcText(c.src)} onChange={(e) => updCheck(i, { src: parseSrc(e.target.value) })} />
                  <div className="bar">
                    <button className="btn sm bad" onClick={() => { if (confirm('Remove this checklist?')) { setD({ ...d, checks: d.checks.filter((_, j) => j !== i) }); setOpen(''); } }}>Remove this checklist</button>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div className="bar">
            <button className="btn ln" onClick={() => { const id = 'new-' + Date.now().toString(36); setD({ ...d, checks: [...d.checks, { id, ctry, cat: d.cats[0].id, title: '', reg: '', link: '', sub: '', items: [''], note: 'Typical documents only. The regulator’s current list, forms and portal steps always prevail, and we confirm them before filing.' }] }); setOpen(id); }}>
              + Add a checklist to {d.ctries.find((x) => x.id === ctry).t}
            </button>
          </div>
        </>
      )}
      {view === 'faq' && (
        <>
          {d.faq.map((q, i) => (
            <div className="jobrow" key={i}>
              <label htmlFor={'fq' + i}>Question</label>
              <input id={'fq' + i} type="text" value={q[0]} onChange={(e) => updFaq(i, 0, e.target.value)} />
              <label htmlFor={'fa' + i}>Answer</label>
              <textarea id={'fa' + i} rows={3} value={q[1]} onChange={(e) => updFaq(i, 1, e.target.value)} />
              <div className="bar" style={{ marginTop: 10 }}>
                <label htmlFor={'fc' + i} style={{ margin: 0 }}>Shown for</label>
                <select id={'fc' + i} style={{ width: 'auto' }} value={q[2] || 'all'} onChange={(e) => updFaq(i, 2, e.target.value)}>
                  <option value="all">All countries</option>
                  {d.ctries.map((x) => <option key={x.id} value={x.id}>{x.t}</option>)}
                </select>
                <span style={{ flex: 1 }} />
                <button className="btn sm bad" onClick={() => setD({ ...d, faq: d.faq.filter((_, j) => j !== i) })}>Remove</button>
              </div>
            </div>
          ))}
          <div className="bar">
            <button className="btn ln" onClick={() => setD({ ...d, faq: [...d.faq, ['', '', 'all']] })}>+ Add a question</button>
          </div>
        </>
      )}
      <div className="bar">
        <button className="btn dk" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
        <a className="btn ln" href="/resources/" target="_blank" rel="noopener">Open Resources page</a>
      </div>
    </div>
  );
}
