'use client';
import { useMemo, useState } from 'react';
import { fuel } from '@/lib/life';
import { fx } from '@/lib/cfo';
import { money } from '@/lib/docKinds';
import { Field, Box, Actions } from './parts';

export default function FuelAverage() {
  const [o, setO] = useState({});
  const set = (k) => (v) => setO((x) => ({ ...x, [k]: v }));
  const r = useMemo(() => fuel(o), [o]);
  return (
    <div className="dk-tool">
      <div className="dk-row">
        <Field id="km" label="Distance driven since the last fill (km)" hint="Fill the tank, note the odometer, drive, then fill the tank again." value={o.km} onChange={set('km')} />
        <Field id="l" label="Fuel put in at the next fill (litres)" value={o.litres} onChange={set('litres')} />
        <Field id="price" label="Fuel price per litre (Rs., optional)" hint="Enter today's pump price yourself." value={o.price} onChange={set('price')} />
        <Field id="trip" label="A trip you plan (km, optional)" value={o.trip} onChange={set('trip')} />
        <Field id="month" label="Distance you drive in a month (km, optional)" value={o.month} onChange={set('month')} />
      </div>
      <div aria-live="polite">
        {!r ? (
          <p className="dk-fine">Enter the distance and the litres to see your average.</p>
        ) : (
          <div className="dk-res">
            <Box label="Average" value={fx(r.avg, 1) + ' km per litre'} />
            <Box label="Fuel used per 100 km" value={fx(r.per100, 1) + ' litres'} />
            {r.perKm !== undefined && <Box label="Fuel cost per km" value={'Rs. ' + money(r.perKm)} />}
            {r.trip !== undefined && <Box label="Cost of the trip" value={'Rs. ' + money(r.trip)} />}
            {r.monthCost !== undefined && <Box label="Fuel cost per month" value={'Rs. ' + money(r.monthCost)} />}
            {r.monthLitres !== undefined && <Box label="Litres per month" value={fx(r.monthLitres, 1)} />}
          </div>
        )}
      </div>
      <p className="dk-fine">Average = distance / litres. Fill to the same level each time for an accurate figure. City, highway, air conditioning and load all change it.</p>
      <Actions name="fuel-average" rows={r ? () => [['Fuel average'], [], ['km per litre', Math.round(r.avg * 100) / 100], ['litres per 100 km', Math.round(r.per100 * 100) / 100], ['Cost per km', r.perKm ?? ''], ['Trip cost', r.trip ?? ''], ['Monthly cost', r.monthCost ?? '']] : null} onClear={() => setO({})} />
    </div>
  );
}
