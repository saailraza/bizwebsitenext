'use client';
import { useMemo, useState } from 'react';
import { percent } from '@/lib/life';
import { fx } from '@/lib/cfo';
import { Field, Box, Actions } from './parts';

const M = {
  of: ['What is X% of Y?', 'X (%)', 'Y'],
  what: ['X is what % of Y?', 'X', 'Y'],
  change: ['% change from A to B', 'From (A)', 'To (B)'],
  add: ['Add X% to an amount', 'X (%)', 'Amount'],
  sub: ['Take X% off an amount', 'X (%)', 'Amount'],
};
export default function PercentCalc() {
  const [o, setO] = useState({ mode: 'of' });
  const r = useMemo(() => percent(o), [o]);
  const set = (k) => (v) => setO((x) => ({ ...x, [k]: v }));
  const m = M[o.mode];
  return (
    <div className="dk-tool">
      <div className="dk-row">
        <label>
          What do you want to work out?
          <select value={o.mode} onChange={(e) => set('mode')(e.target.value)}>
            {Object.entries(M).map(([k, v]) => (
              <option key={k} value={k}>
                {v[0]}
              </option>
            ))}
          </select>
        </label>
        <Field id="a" label={m[1]} value={o.a} onChange={set('a')} />
        <Field id="b" label={m[2]} value={o.b} onChange={set('b')} />
      </div>
      <div aria-live="polite">{r ? <div className="dk-res"><Box label={r.label} value={(r.signed && r.value > 0 ? '+' : '') + fx(r.value) + (r.pct ? '%' : '')} /></div> : <p className="dk-fine">Enter both numbers. A % change needs a starting value that is not zero.</p>}</div>
      <Actions name="percentage" rows={r ? () => [['Percentage calculator'], [], [r.label, Math.round(r.value * 10000) / 10000]] : null} onClear={() => setO({ mode: o.mode })} />
    </div>
  );
}
