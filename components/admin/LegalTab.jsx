'use client';
import { useEffect, useState } from 'react';
import { api, useGuard, lines, splitLines, paras, splitParas } from './shared';

export default function LegalTab({ say, onAuth }) {
  const [d, setD] = useState(null);
  const [which, setWhich] = useState('privacy');
  const [busy, setBusy] = useState(false);
  const fail = useGuard(onAuth, say);
  useEffect(() => {
    (async () => {
      try {
        setD(await api('GET', '/api/admin/legal'));
      } catch (e) {
        fail(e);
      }
    })();
  }, [fail]);
  if (!d) return <div className="adm-card">Loading…</div>;
  const doc = d[which];
  const setDoc = (patch) => setD({ ...d, [which]: { ...doc, ...patch } });
  const updSec = (i, patch) => setDoc({ sections: doc.sections.map((s, j) => (j === i ? { ...s, ...patch } : s)) });
  const move = (i, k) => {
    const a = [...doc.sections];
    const j = i + k;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    setDoc({ sections: a });
  };
  async function save() {
    setBusy(true);
    try {
      await api('PUT', '/api/admin/legal', { ...d, updated: new Date().toISOString().slice(0, 10) });
      say('Saved. The page updates in about a minute, with today as the last-updated date.');
    } catch (e) {
      fail(e);
    }
    setBusy(false);
  }
  return (
    <div className="adm-card">
      <h2>Privacy Policy and Terms of Service</h2>
      <p className="sub">Change the wording of both pages. Saving sets the &quot;Last updated&quot; date to today. Have a lawyer read any change to the legal meaning.</p>
      <div className="adm-seg" role="tablist">
        {[['privacy', 'Privacy Policy'], ['terms', 'Terms of Service']].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={which === k} className={which === k ? 'on' : ''} onClick={() => setWhich(k)}>{l}</button>
        ))}
      </div>
      <label htmlFor="lg-lead">Short intro under the title</label>
      <textarea id="lg-lead" rows={2} value={doc.lead} onChange={(e) => setDoc({ lead: e.target.value })} />
      <label htmlFor="lg-sum">&quot;In short&quot; points <small>(one per line)</small></label>
      <textarea id="lg-sum" rows={5} value={lines(doc.summary)} onChange={(e) => setDoc({ summary: e.target.value.split('\n') })} />
      <h3 style={{ margin: '22px 0 4px', fontSize: '1.1rem' }}>Sections</h3>
      <p className="sub" style={{ marginBottom: 8 }}>In each section the bullet list appears after the first paragraph. Leave a blank line between paragraphs.</p>
      {doc.sections.map((s, i) => (
        <div className="jobrow" key={i}>
          <label htmlFor={'ls-h' + i} style={{ marginTop: 0 }}>Heading</label>
          <input id={'ls-h' + i} type="text" value={s.h} onChange={(e) => updSec(i, { h: e.target.value })} />
          <label htmlFor={'ls-p' + i}>Text</label>
          <textarea id={'ls-p' + i} rows={4} value={paras(s.p)} onChange={(e) => updSec(i, { p: e.target.value.split(/\n\s*\n/) })} />
          <label htmlFor={'ls-u' + i}>Bullet points <small>(optional, one per line)</small></label>
          <textarea id={'ls-u' + i} rows={3} value={lines(s.ul)} onChange={(e) => updSec(i, { ul: e.target.value.split('\n') })} />
          <div className="bar" style={{ marginTop: 10 }}>
            <span style={{ flex: 1 }} />
            <button className="btn sm ln" onClick={() => move(i, -1)} aria-label="Move up">↑</button>
            <button className="btn sm ln" onClick={() => move(i, 1)} aria-label="Move down">↓</button>
            <button className="btn sm bad" onClick={() => { if (confirm('Remove this section?')) setDoc({ sections: doc.sections.filter((_, j) => j !== i) }); }}>Remove</button>
          </div>
        </div>
      ))}
      <div className="bar">
        <button className="btn ln" onClick={() => setDoc({ sections: [...doc.sections, { h: '', p: [''] }] })}>+ Add a section</button>
      </div>
      <div className="bar">
        <button className="btn dk" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save both pages'}</button>
        <a className="btn ln" href={which === 'privacy' ? '/privacy/' : '/terms/'} target="_blank" rel="noopener">Open live page</a>
      </div>
    </div>
  );
}
