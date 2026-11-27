'use client';
import { useMemo, useState } from 'react';
import { solar } from '@/lib/life';
import { fx } from '@/lib/cfo';
import { money } from '@/lib/docKinds';
import { Field, Box, Actions } from './parts';

export default function SolarRoi() {
  const [o, setO] = useState({ years: '10' });
  const set = (k) => (v) => setO((x) => ({ ...x, [k]: v }));
  const r = useMemo(() => solar(o), [o]);
  return (
    <div className="dk-tool">
      <div className="dk-row">
        <Field id="cost" label="Total cost of the system, installed (Rs.)" hint="Use a written quotation." value={o.cost} onChange={set('cost')} />
        <Field id="save" label="Electricity bill saved per month (Rs.)" hint="Compare bills before and after, or estimate from your installer's report." value={o.save} onChange={set('save')} />
        <Field id="maint" label="Upkeep cost per year (Rs.)" value={o.maint} onChange={set('maint')} />
        <Field id="growth" label="Yearly rise in electricity prices you assume (%)" hint="Your own assumption. Prices can also fall or stay flat." value={o.growth} onChange={set('growth')} />
        <Field id="degr" label="Yearly drop in panel output you assume (%)" hint="Ask your installer for the panel's stated figure." value={o.degr} onChange={set('degr')} />
        <Field id="years" label="Years to look at" value={o.years} onChange={set('years')} />
      </div>
      <div aria-live="polite">
        {!r ? (
          <p className="dk-fine">Enter the system cost and monthly saving to see the payback.</p>
        ) : (
          <>
            <div className="dk-res">
              <Box label="Payback time" value={r.payback === null ? `Not within ${r.years} years` : fx(r.payback, 1) + ' years'} bad={r.payback === null} />
              <Box label={`Total saved in ${r.years} years`} value={money(r.total)} />
              <Box label="Net gain after cost" value={money(r.net)} bad={r.net < 0} />
              <Box label="Return on cost" value={fx(r.roi, 1) + '%'} bad={r.net < 0} />
            </div>
            <div className="dk-scroll">
              <table className="dk-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th className="r">Saving</th>
                    <th className="r">Total after cost</th>
                  </tr>
                </thead>
                <tbody>
                  {r.rows.map((x) => (
                    <tr key={x.y}>
                      <td>{x.y}</td>
                      <td className="r">{money(x.s)}</td>
                      <td className="r">{x.cum < 0 ? '(' + money(-x.cum) + ')' : money(x.cum)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
      <p className="dk-fine">This uses only the numbers you enter. It does not include battery replacement, loan interest, net-metering rules or tax. Check those with your installer. Brackets mean you have not yet recovered the cost.</p>
      <Actions name="solar-roi" rows={r ? () => [['Solar payback'], [], ['Year', 'Saving', 'Total after cost'], ...r.rows.map((x) => [x.y, x.s, x.cum]), [], ['Payback years', r.payback === null ? 'not within period' : Math.round(r.payback * 10) / 10]] : null} onClear={() => setO({ years: '10' })} />
    </div>
  );
}
