'use client';
import { useMemo, useState } from 'react';
import { gpa } from '@/lib/life';
import { fx } from '@/lib/cfo';
import { Field, Box, Actions } from './parts';

const blank = () => ({ name: '', credits: '', points: '' });
export default function GpaCalc() {
  const [rows, setRows] = useState([blank(), blank(), blank(), blank()]);
  const [o, setO] = useState({});
  const set = (k) => (v) => setO((x) => ({ ...x, [k]: v }));
  const r = useMemo(() => gpa({ courses: rows, ...o }), [rows, o]);
  const ch = (i, k, v) => setRows((a) => a.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  return (
    <div className="dk-tool">
      <fieldset className="dk-fs">
        <legend>This semester</legend>
        <p className="dk-fine">Enter the grade points your university gives each grade. Every university uses its own scale, so the tool has none built in.</p>
        {rows.map((c, i) => (
          <div className="dk-ln" key={i}>
            <input aria-label={`Course ${i + 1}`} placeholder="Course" maxLength={60} value={c.name} onChange={(e) => ch(i, 'name', e.target.value)} />
            <input aria-label={`Credit hours ${i + 1}`} placeholder="Credit hours" inputMode="decimal" value={c.credits} onChange={(e) => ch(i, 'credits', e.target.value)} />
            <input aria-label={`Grade points ${i + 1}`} placeholder="Grade points" inputMode="decimal" value={c.points} onChange={(e) => ch(i, 'points', e.target.value)} />
            <button type="button" className="dk-x" aria-label={`Remove course ${i + 1}`} disabled={rows.length === 1} onClick={() => setRows((a) => a.filter((_, j) => j !== i))}>
              ×
            </button>
          </div>
        ))}
        <button type="button" className="btn o dk-noprint" disabled={rows.length >= 15} onClick={() => setRows((a) => [...a, blank()])}>
          Add course
        </button>
      </fieldset>
      <div className="dk-cols">
        <fieldset className="dk-fs">
          <legend>Earlier results (optional)</legend>
          <Field id="pc" label="Credit hours already completed" value={o.prevCredits} onChange={set('prevCredits')} />
          <Field id="pg" label="Your CGPA so far" value={o.prevCgpa} onChange={set('prevCgpa')} />
        </fieldset>
        <fieldset className="dk-fs">
          <legend>Plan ahead (optional)</legend>
          <Field id="tg" label="CGPA you want" value={o.target} onChange={set('target')} />
          <Field id="pl" label="Credit hours still to study" value={o.plannedCredits} onChange={set('plannedCredits')} />
          <Field id="mx" label="Highest grade point on your scale" value={o.maxPoint} onChange={set('maxPoint')} />
        </fieldset>
      </div>
      <div aria-live="polite">
        {r.gpa !== null || r.cgpa !== null ? (
          <div className="dk-res">
            {r.gpa !== null && <Box label="Semester GPA" value={fx(r.gpa)} />}
            {r.gpa !== null && <Box label="Credit hours this semester" value={fx(r.credits, 1)} />}
            {r.cgpa !== null && <Box label="CGPA" value={fx(r.cgpa)} />}
            {r.need !== null && <Box label="Average you need in the rest" value={fx(r.need)} bad={r.reachable === false} />}
          </div>
        ) : (
          <p className="dk-fine">Enter credit hours and grade points for at least one course.</p>
        )}
        {r.reachable === false && <p className="dk-err">That CGPA cannot be reached in the credit hours you listed, even with the highest grade point in every course.</p>}
      </div>
      <p className="dk-fine">GPA = sum of (credit hours x grade points) / total credit hours. Check how your university rounds and treats repeated courses, because this tool does not.</p>
      <Actions name="gpa" rows={r.gpa !== null ? () => [['GPA and CGPA'], [], ['Course', 'Credit hours', 'Grade points'], ...rows.filter((c) => c.credits).map((c) => [c.name, c.credits, c.points]), [], ['Semester GPA', Math.round(r.gpa * 100) / 100], ['CGPA', r.cgpa === null ? '' : Math.round(r.cgpa * 100) / 100]] : null} onClear={() => { setRows([blank()]); setO({}); }} />
    </div>
  );
}
