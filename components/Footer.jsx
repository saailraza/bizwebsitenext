import Link from 'next/link';
import Icon from './Icon';
import { MAIL, PHONE, ADDRESS } from '@/lib/site';

// Same four groups as the main menu, so the site feels like one system.
const COLS = [
  {
    title: 'Services',
    links: [
      ['/services/', 'Pakistan'],
      ['/services/international/', 'International'],
      ['/contact/', 'Free consultation'],
    ],
  },
  {
    title: 'Tools',
    links: [
      ['/desk/', 'BIZEASE DESK'],
      ['/tax-calculators/', 'Tax calculators'],
      ['/financial-calculators/', 'Financial calculators'],
      ['/applications/', 'Applications'],
    ],
  },
  {
    title: 'Insights',
    links: [
      ['/resources/', 'Resources'],
      ['/blog/', 'Blog'],
      ['/cfo-desk/', 'Statement analyzer'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['/', 'Home'],
      ['/about/', 'About us'],
      ['/careers/', 'Careers'],
      ['/contact/', 'Contact'],
    ],
  },
];

const PRESENCE = [
  ['/services/', 'Pakistan'],
  ['/services/international/uae/', 'United Arab Emirates'],
  ['/services/international/ksa/', 'Saudi Arabia'],
  ['/services/international/bh/', 'Bahrain'],
  ['/services/international/uk/', 'United Kingdom'],
  ['/services/international/us/', 'United States'],
];

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="ft-cta">
          <div>
            <h3>Let&apos;s simplify your business.</h3>
            <p>Your first consultation is free, with clear next steps and no obligation.</p>
          </div>
          <Link className="ft-btn" href="/contact/">
            Book a free consultation
          </Link>
        </div>

        <div className="ft-main">
          <div className="ft-brand">
            <div className="chip">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo-img" src="/logo.png" alt="BIZEASE SOLUTIONS logo" />
            </div>
            <p>All business needs under one roof. Accounting, taxation, audit, company formation and advisory for Pakistan and the world&apos;s business hubs.</p>
            <div className="fsoc">
              <a href="https://www.facebook.com/bizeasesolutionspk" target="_blank" rel="noopener" aria-label="Facebook">
                <Icon n="facebook" s={18} />
              </a>
              <a href="https://www.youtube.com/@BIZEASESOLUTIONS" target="_blank" rel="noopener" aria-label="YouTube">
                <Icon n="youtube" s={18} />
              </a>
              <a href="https://wa.me/923084535456" target="_blank" rel="noopener" aria-label="WhatsApp">
                <Icon n="msg" s={18} />
              </a>
            </div>
          </div>
          {COLS.map((c) => (
            <div key={c.title} className="ft-col" role="group" aria-label={c.title}>
              <h4>{c.title}</h4>
              <ul>
                {c.links.map(([h, l]) => (
                  <li key={h + l}>
                    <Link href={h}>{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="ft-info">
          <a className="ft-c" href="tel:+923084535456">
            <span className="ft-ci">
              <Icon n="phone" s={18} />
            </span>
            <span>
              <small>Phone / WhatsApp</small>
              <b>{PHONE}</b>
            </span>
          </a>
          <a className="ft-c" href={'mailto:' + MAIL}>
            <span className="ft-ci">
              <Icon n="mail" s={18} />
            </span>
            <span>
              <small>Email</small>
              <b>{MAIL}</b>
            </span>
          </a>
          <div className="ft-c">
            <span className="ft-ci">
              <Icon n="pin" s={18} />
            </span>
            <span>
              <small>Office</small>
              <b>{ADDRESS}</b>
            </span>
          </div>
          <div className="ft-c">
            <span className="ft-ci">
              <Icon n="clock" s={18} />
            </span>
            <span>
              <small>Working hours</small>
              <b>Mon – Sat, 10am – 6pm PKT</b>
            </span>
          </div>
        </div>

        <div className="ft-pres">
          <span>Global presence</span>
          <div>
            {PRESENCE.map(([h, l]) => (
              <Link key={h} href={h}>
                {l}
              </Link>
            ))}
          </div>
        </div>

        <div className="fbot">
          <span>© 2026 BIZEASE SOLUTIONS. All rights reserved.</span>
          <span className="links">
            <Link href="/contact/">Privacy Policy</Link>
            <Link href="/contact/">Terms of Service</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
