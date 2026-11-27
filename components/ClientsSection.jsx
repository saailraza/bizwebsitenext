import clients from '@/content/clients.json';

// "Our Clients" strip at the end of the home page. Add a client by adding one entry to
// content/clients.json (name, note, logo) and putting the logo file in /public/clients/.
export default function ClientsSection() {
  const list = (clients || []).filter((c) => c && c.name && c.logo);
  if (!list.length) return null;
  // one "set" must be wider than the screen so the loop has no gap
  const reps = Math.max(1, Math.ceil(8 / list.length));
  const set = Array.from({ length: reps }).flatMap(() => list);
  const secs = Math.max(24, set.length * 5);
  return (
    <section className="clients" aria-labelledby="clients-h">
      <div className="w">
        <div className="sh c0">
          <div className="ey">Trusted by businesses in Pakistan and abroad</div>
          <h2 id="clients-h">Our clients</h2>
        </div>
      </div>
      <div className="cl-view" style={{ '--cl-t': secs + 's' }}>
        <div className="cl-track">
          {[0, 1].map((k) => (
            <ul className="cl-set" key={k} aria-hidden={k === 1 ? 'true' : undefined}>
              {set.map((c, i) => (
                <li className="cl-card" key={i}>
                  <div className="cl-logo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.logo} alt={k === 0 ? c.name + ' logo' : ''} loading="lazy" decoding="async" />
                  </div>
                  {c.note ? <small>{c.note}</small> : null}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
