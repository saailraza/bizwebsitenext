'use client';
import { useMemo, useState } from 'react';
import { marks } from '@/lib/life';
import { fx } from '@/lib/cfo';
import { Field, Box, Actions } from './parts';

const blank = (name = '') => ({ name, weight: '', got: '', out: '' });
export default function WeightedMarks() {
  const [parts, setParts] = useState([blank('Assignments'), blank('Quizzes'), blank('Midterm'), blank('Final exam')]);
  const [target, setTarget] = useState('');
  const r = useMemo(() => marks({ parts, target }), [parts, target]);
  const ch = (i, k, v) => setParts((a) => a.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  return (
    <div className="dk-tool">
      <fieldset className="dk-fs">
        <legend>Parts of the course</legend>
        <p className="dk-fine">Weight is the share of the final grade (the weights should add up to 100). Leave marks empty for a part you have not done yet.</p>
        {parts.map((p, i) => (
          <div className="dk-ln" key={i}>
            <input aria-label={`Part ${i + 1}`} placeholder="Part" maxLength={40} value={p.name} onChange={(e) => ch(i, 'name', e.target.value)} />
            <input aria-label={`Weight ${i + 1}`} placeholder="Weight (%)" inputMode="decimal" value={p.weight} onChange={(e) => ch(i, 'weight', e.target.value)} />
            <input aria-label={`Marks got ${i + 1}`} placeholder="Marks got" inputMode="decimal" value={p.got} onChange={(e) => ch(i, 'got', e.target.value)} />
            <input aria-label={`Marks out of ${i + 1}`} placeholder="Out of" inputMode="decimal" value={p.out} onChange={(e) => ch(i, 'out', e.target.value)} />
            <button type="button" className="dk-x" aria-label={`Remove part ${i + 1}`} disabled={parts.length === 1} onClick={() => setParts((a) => a.filter((_, j) => j !== i))}>
              ×
            </button>
          </div>
        ))}
        <button type="button" className="btn o dk-noprint" disabled={parts.length >= 12} onClick={() => setParts((a) => [...a, blank()])}>
          Add part
        </button>
      </fieldset>
      <div className="dk-row">
        <Field id="t" label="Overall % you want (optional)" value={target} onChange={setTarget} />
      </div>
      <div aria-live="polite">
        {!r ? (
          <p className="dk-fine">Enter the weight of each part.</p>
        ) : (
          <>
            <div className="dk-res">
              {r.overall !== null && <Box label="Overall result" value={fx(r.overall, 1) + '%'} />}
              {r.pctSoFar !== null && <Box label="Average on parts done" value={fx(r.pctSoFar, 1) + '%'} />}
              <Box label="Weight still to come" value={fx(r.left, 1) + '%'} />
              {r.need !== undefined && <Box label="You need on the rest" value={fx(r.need, 1) + '%'} bad={!r.possible} />}
            </div>
            {r.need !== undefined && !r.possible && <p className="dk-err">That target cannot be reached, even with full marks in the rest.</p>}
            {Math.abs(r.W - 100) > 1e-6 && <p className="dk-fine">Your weights add up to {fx(r.W, 1)}, not 100. Results are shown as a share of {fx(r.W, 1)}.</p>}
          </>
        )}
      </div>
      <p className="dk-fine">Result = sum of (weight x marks got / marks out of) / total weight. Your teacher's grading policy decides the final grade.</p>
      <Actions name="weighted-marks" rows={r ? () => [['Weighted marks'], [], ['Part', 'Weight %', 'Score %'], ...r.rows.map((x) => [x.name, x.weight, x.pct === null ? '' : Math.round(x.pct * 10) / 10]), [], ['Overall %', r.overall === null ? '' : Math.round(r.overall * 10) / 10], ['Needed on the rest %', r.need === undefined ? '' : Math.round(r.need * 10) / 10]] : null} onClear={() => { setParts([blank()]); setTarget(''); }} />
    </div>
  );
}
