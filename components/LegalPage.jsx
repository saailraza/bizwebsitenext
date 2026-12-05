import Link from 'next/link';
import { LEGAL_UPDATED } from '@/lib/legal';

export default function LegalPage({ doc }) {
  return (
    <>
      <div className="ph">
        <div className="w">
          <div className="crumb">{doc.crumb}</div>
          <h1>{doc.title}</h1>
          <p>{doc.lead}</p>
          <div className="lg-up">Last updated {LEGAL_UPDATED}</div>
        </div>
      </div>
      <section>
        <div className="w lg-grid">
          <aside className="lg-toc" aria-label="On this page">
            <b>On this page</b>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.id}><a href={'#' + s.id}>{s.h}</a></li>
              ))}
            </ol>
          </aside>
          <article className="lg-body">
            <div className="lg-sum">
              <h2>In short</h2>
              <ul>{doc.summary.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="lg-sec">
                <h2>{s.h}</h2>
                {s.p && s.p.slice(0, s.ul ? 1 : s.p.length).map((t, i) => <p key={i}>{t}</p>)}
                {s.ul && <ul>{s.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
                {s.ul && s.p && s.p.slice(1).map((t, i) => <p key={'b' + i}>{t}</p>)}
              </section>
            ))}
            <div className="lg-end">
              <Link className="btn" href="/contact/">Contact us</Link>
              <Link className="btn o2" href={doc.other.href}>{doc.other.label}</Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
