'use client';
import { useMemo, useState } from 'react';
import { household } from '@/lib/life';
import { fx } from '@/lib/cfo';
import { money } from '@/lib/docKinds';
import { Box, Actions } from './parts';

const mk = (a) => a.map((label) => ({ label, amount: '' }));
export default function HouseholdBudget() {
  const [inc, setInc] = useState(mk(['Salary', 'Business or side income', 'Other income']));
  const [sp, setSp] = useState(mk(['Rent or housing', 'Food and groceries', 'Utilities and internet', 'Transport and fuel', 'School fees', 'Health', 'Loan instalments', 'Savings and committee', 'Other']));
  const r = useMemo(() => household({ income: inc, spend: sp }), [inc, sp]);
  const list = (title, arr, setArr) => (
    <fieldset className="dk-fs">
      <legend>{title}</legend>
      {arr.map((l, i) => (
        <div className="dk-ln" key={i}>
          <input aria-label={`${title} name ${i + 1}`} maxLength={40} value={l.label} onChange={(e) => setArr((a) => a.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
          <input aria-label={`${title} amount ${i + 1}`} placeholder="Rs. per month" inputMode="decimal" value={l.amount} onChange={(e) => setArr((a) => a.map((x, j) => (j === i ? { ...x, amount: e.target.value } : x)))} />
          <button type="button" className="dk-x" aria-label={`Remove ${title.toLowerCase()} ${i + 1}`} disabled={arr.length === 1} onClick={() => setArr((a) => a.filter((_, j) => j !== i))}>
            ×
          </button>
        </div>
      ))}
      <button type="button" className="btn o dk-noprint" disabled={arr.length >= 20} onClick={() => setArr((a) => [...a, { label: '', amount: '' }])}>
        Add line
      </button>
    </fieldset>
  );
  return (
    <div className="dk-tool">
      <div className="dk-cols">
        {list('Income', inc, setInc)}
        {list('Spending', sp, setSp)}
      </div>
      <div aria-live="polite">
        {!r ? (
          <p className="dk-fine">Enter your monthly income and spending.</p>
        ) : (
          <>
            <div className="dk-res">
              <Box label="Income per month" value={money(r.inc)} />
              <Box label="Spending per month" value={money(r.exp)} />
              <Box label={r.left >= 0 ? 'Left over' : 'Overspent'} value={money(Math.abs(r.left))} bad={r.left < 0} />
              <Box label="Share of income left" value={r.rate === null ? '-' : fx(r.rate, 1) + '%'} bad={r.left < 0} />
            </div>
            {r.rows.length > 0 && (
              <div className="dk-scroll">
                <table className="dk-table">
                  <thead>
                    <tr>
                      <th>Spending</th>
                      <th className="r">Amount</th>
                      <th className="r">Share of spending</th>
                      <th className="r">Share of income</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.rows.map((x, i) => (
                      <tr key={i}>
                        <td>{x.label || 'Other'}</td>
                        <td className="r">{money(x.amount)}</td>
                        <td className="r">{fx(x.share, 1)}%</td>
                        <td className="r">{x.ofIncome === null ? '-' : fx(x.ofIncome, 1) + '%'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
      <p className="dk-fine">Nothing is saved or sent anywhere. Print or download the result to keep it.</p>
      <Actions name="household-budget" rows={r ? () => [['Monthly household budget'], [], ['Income', r.inc], ['Spending', r.exp], ['Left over', r.left], [], ['Spending', 'Amount'], ...r.rows.map((x) => [x.label, x.amount])] : null} />
    </div>
  );
}
