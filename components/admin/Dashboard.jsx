'use client';
import { useEffect, useState } from 'react';
import { api, useGuard } from './shared';

export function SetupGuide({ env }) {
  const rows = [
    ['ADMIN_PASSWORD', 'The password you type to sign in here.', env && env.password],
    ['ADMIN_SECRET', 'A long random text (40+ characters) that signs your login session.', env && env.secret],
    ['GITHUB_TOKEN', 'A GitHub fine-grained token with "Contents: Read and write" for this repository only.', env && env.token],
    ['GITHUB_REPO', 'Your repository as owner/name, for example your-name/bizease-website.', env && env.repo],
  ];
  return (
    <div className="adm-card help">
      <h2>Turn on saving</h2>
      <p className="sub">Saving is not set up yet, so the editing tabs cannot load or save. It takes about five minutes.</p>
      <table className="adm-env">
        <thead><tr><th>Setting</th><th>What it is</th><th>Status</th></tr></thead>
        <tbody>
          {rows.map(([k, d, ok]) => (
            <tr key={k}>
              <td><code>{k}</code></td>
              <td>{d}</td>
              <td><span className={'pill' + (ok ? '' : ' off')}>{ok ? 'Set' : 'Missing'}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <ol>
        <li>On GitHub: Settings, Developer settings, Fine-grained tokens. Create a token for this one repository with <b>Contents: Read and write</b>.</li>
        <li>On Vercel: open the project, then Settings, then Environment Variables. Add each missing setting above. Optional: <code>GITHUB_BRANCH</code> if your live branch is not <code>main</code>.</li>
        <li>Redeploy the project so the new settings are read.</li>
        <li>Open this page again. The tag at the top will say <b>Saves to GitHub</b>.</li>
      </ol>
      <div className="msg bad">Keep these values only in Vercel. Never put a password or token in a file, in GitHub or in a chat.</div>
    </div>
  );
}

const fmt = (d) => (d ? d : 'Not set');

export default function Dashboard({ say, onAuth, go }) {
  const [o, setO] = useState(null);
  const fail = useGuard(onAuth, say);
  useEffect(() => {
    (async () => {
      try {
        setO(await api('GET', '/api/admin/overview'));
      } catch (e) {
        fail(e);
      }
    })();
  }, [fail]);
  if (!o) return <div className="adm-card">Loading…</div>;
  if (o.storage === 'none') return <SetupGuide env={o.env} />;
  const stats = [
    ['Blog posts', o.posts, 'Published and drafts', 'blog'],
    ['Jobs', o.jobs.open + ' open', o.jobs.total + ' listed', 'jobs'],
    ['Application links', o.apps.set + ' of ' + o.apps.total, o.apps.set < o.apps.total ? 'Some show "Link coming soon"' : 'All links added', 'apps'],
    ['BIZBOT', o.bot.enabled ? 'AI on' : 'AI off', 'Site search works either way', 'bot'],
    ['Resources', o.resources.checklists, o.resources.faq + ' FAQs, ' + o.resources.countries + ' countries', 'resources'],
    ['Rates and dates', fmt(o.rates.checked), 'Last checked', 'rates'],
    ['Legal pages', fmt(o.legal.updated), 'Last updated', 'legal'],
  ];
  const checks = [
    ['Admin password and secret are set', o.env.password && o.env.secret, null],
    ['Saving to GitHub works', o.storage === 'github', 'help'],
    ['All three application links are filled', o.apps.set === o.apps.total, 'apps'],
    ['Sales tax rate and compliance dates have a "checked" date', !!o.rates.checked, 'rates'],
    ['Privacy Policy and Terms are in place', !!o.legal.updated, 'legal'],
  ];
  return (
    <>
      <div className="adm-card">
        <h2>Overview</h2>
        <p className="sub">Everything on the website that you can change from here, at a glance.</p>
        <div className="adm-stats">
          {stats.map(([l, v, s, t]) => (
            <button key={l} className="adm-stat" onClick={() => go(t)}>
              <span className="l">{l}</span>
              <b>{v}</b>
              <span className="s">{s}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="adm-card">
        <h2>Ready to go live?</h2>
        <p className="sub">These are the items the panel can check for you.</p>
        <ul className="adm-ck">
          {checks.map(([l, ok, t]) => (
            <li key={l} className={ok ? 'ok' : ''}>
              <span className="dot" aria-hidden="true">{ok ? '✓' : ''}</span>
              <span>{l}</span>
              {!ok && t && <button className="btn sm ln" onClick={() => go(t)}>Fix</button>}
            </li>
          ))}
          <li>
            <span className="dot" aria-hidden="true"></span>
            <span>A lawyer has read the Privacy Policy and Terms (the panel cannot check this)</span>
          </li>
        </ul>
      </div>
      <div className="adm-card">
        <h2>Quick links</h2>
        <div className="bar" style={{ marginTop: 6 }}>
          <a className="btn ln sm" href="/resources/" target="_blank" rel="noopener">Resources page</a>
          <a className="btn ln sm" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>
          <a className="btn ln sm" href="/terms/" target="_blank" rel="noopener">Terms of Service</a>
          <a className="btn ln sm" href="/sitemap.xml" target="_blank" rel="noopener">Sitemap</a>
        </div>
      </div>
    </>
  );
}
