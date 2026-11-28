import clients from '@/content/clients.json';

// "Our Clients" strip at the end of the home page. Add a client by adding one entry to
// content/clients.json (name, note, logo) and putting the logo file in /public/clients/.
export default function ClientsSection() {
  const list = (clients || []).filter((c) => c && c.name && c.logo);
  if (!list.length) return null;
  // few clients: show each logo once, centred and still. From 8 clients the strip scrolls;
  // the second copy of the list is only there to make the loop seamless.
  const moving = list.length >= 8;
  const secs = Math.max(24, list.length * 6);
  return (
    <section className="clients" aria-labelledby="clients-h">
      <div className="w">
        <div className="sh c0">
          <div className="ey">Trusted by businesses in Pakistan and abroad</div>
          <h2 id="clients-h">Our clients</h2>
        </div>
      </div>
      <div className={'cl-view' + (moving ? '' : ' still')} style={{ '--cl-t': secs + 's' }}>
        <div className="cl-track">
          {(moving ? [0, 1] : [0]).map((k) => (
            <ul className="cl-set" key={k} aria-hidden={k === 1 ? 'true' : undefined}>
              {list.map((c, i) => (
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
