'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { DESKS } from '@/lib/desk';

const DESK_TAG = {
  documents: 'Invoices, letters, vouchers',
  compliance: 'Due dates and checklists',
  cfo: 'Cash flow, budget, valuation',
  industry: 'Shops, property, restaurants',
  life: 'Budget, CV, GPA tools',
  ai: 'Business helpers, coming soon',
};

const DESK_AC = ['#c9a35a', '#4fb286', '#d98c5f', '#6aa7d8', '#c9a35a', '#4fb286'];

const MENUS = [
  {
    key: 'company',
    label: 'Company',
    href: '/about/',
    icon: 'users',
    ac: '#6aa7d8',
    title: 'Meet the team behind BIZEASE',
    text: 'One accounting and tax team for your whole business.',
    items: [
      { href: '/about/', icon: 'users', label: 'About Us', text: 'Who we are and how we work', ac: '#6aa7d8' },
      { href: '/careers/', icon: 'award', label: 'Careers', text: 'Grow your accounting and tax career with us', ac: '#4fb286' },
      { href: '/contact/', icon: 'mail', label: 'Contact', text: 'Call, WhatsApp or send a message', ac: '#c9a35a' },
    ],
  },
  {
    key: 'services',
    label: 'Services',
    href: '/services/',
    icon: 'brief',
    ac: '#c9a35a',
    title: 'Everything your business needs, in one team',
    text: 'Accounting, taxation, audit and company setup at home and abroad.',
    items: [
      { href: '/services/', icon: 'brief', label: 'Pakistan', text: 'Registration, taxation, accounting and audit', ac: '#c9a35a' },
      { href: '/services/international/', icon: 'globe', label: 'International', text: 'Company incorporation in the Gulf, UK and US', ac: '#4fb286' },
      { href: '/contact/', icon: 'msg', label: 'Free Consultation', text: 'Tell us what you need, we reply within 24 hours', ac: '#d98c5f' },
    ],
  },
  {
    key: 'tools',
    label: 'Tools',
    href: '/tax-calculators/',
    icon: 'calc',
    ac: '#4fb286',
    title: 'Work out the numbers before you decide',
    text: 'Calculators and ready-made software for owners and shopkeepers.',
    items: [
      { href: '/tax-calculators/', icon: 'calc', label: 'Tax Calculators', text: 'Estimate your tax in seconds', ac: '#c9a35a' },
      { href: '/financial-calculators/', icon: 'trend', label: 'Financial Calculators', text: 'Loans, returns and planning', ac: '#4fb286' },
      { href: '/applications/', icon: 'monitor', label: 'Applications', text: 'Software for lenders and growing businesses', ac: '#6aa7d8' },
    ],
  },
  {
    key: 'insights',
    label: 'Insights',
    href: '/resources/',
    icon: 'book',
    ac: '#d98c5f',
    title: 'Answers you can use today',
    text: 'Checklists, deadlines and guides written by our team.',
    items: [
      { href: '/resources/', icon: 'file', label: 'Resources', text: 'Checklists, deadlines, penalties and FAQs', ac: '#d98c5f' },
      { href: '/blog/', icon: 'book', label: 'Blog', text: 'Practical guides on tax, accounts and business', ac: '#c9a35a' },
    ],
  },
  {
    key: 'desk',
    label: 'BIZEASE Desk',
    href: '/desk/',
    ac: '#c9a35a',
    icon: 'trend',
    title: 'Free tools for your business',
    text: 'Invoices, letters, due dates and calculators in one place.',
    cta: { href: '/desk/', label: 'Open BIZEASE Desk' },
    items: [
      ...DESKS.map((d, n) => ({ href: `/desk/${d.slug}/`, icon: d.icon, label: d.name, text: DESK_TAG[d.slug], soon: d.soon, ac: DESK_AC[n % DESK_AC.length] })),
      { href: '/cfo-desk/', icon: 'trend', label: 'Financial Statement Analyzer', text: 'Upload statements, get ratios', ac: '#6aa7d8' },
    ],
  },
];

function isActive(href, path) {
  if (href === '/') return path === '/';
  return path.startsWith(href);
}

function menuOn(m, path) {
  return m.items.some((i) => isActive(i.href, path));
}

export default function Header() {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [shut, setShut] = useState('');

  useEffect(() => {
    setOpen(false);
  }, [path]);

  function toggleTheme() {
    const r = document.documentElement;
    const dark = r.dataset.theme === 'dark' || (!r.dataset.theme && window.matchMedia('(prefers-color-scheme:dark)').matches);
    r.dataset.theme = dark ? 'light' : 'dark';
  }

  return (
    <header>
      <div className="w bar">
        <Link className="logo" href="/" aria-label="BIZEASE SOLUTIONS home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-img" src="/logo.png" alt="BIZEASE SOLUTIONS logo" onError={(e) => (e.currentTarget.style.display = 'none')} />
          <span className="lt" style={{ display: 'flex' }}>
            <span>
              <b>BIZEASE</b>
              <small>SOLUTIONS</small>
            </span>
          </span>
        </Link>
        <nav id="nav" className={open ? 'open' : ''}>
          <Link className={'t mg-home' + (path === '/' ? ' on' : '')} href="/">
            Home
          </Link>
          {MENUS.map((m) => (
            <div
              key={m.key}
              className={'mg' + (shut === m.key ? ' shut' : '')}
              style={{ '--ac': m.ac }}
              onClick={(e) => {
                if (e.target.closest && e.target.closest('a')) {
                  setShut(m.key);
                  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
                }
              }}
              onMouseLeave={() => setShut('')}
            >
              <Link className={'t mg-t' + (menuOn(m, path) ? ' on' : '')} href={m.href}>
                <span className="mg-ti">
                  <Icon n={m.icon} s={16} />
                </span>
                <span className="mg-tl">{m.label}</span>
                <span className="mg-car" aria-hidden="true">
                  <svg viewBox="0 0 10 6" width="9" height="6">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
              <div className="mg-p">
                <div className="mg-in">
                  <div className="mg-f">
                    <b>{m.title}</b>
                    <p>{m.text}</p>
                    <Link className="mg-cta" href={m.cta ? m.cta.href : '/contact/'}>
                      {m.cta ? m.cta.label : 'Book a Free Consultation'}
                    </Link>
                  </div>
                  <div className="mg-g">
                    {m.items.map((i) => (
                      <Link key={i.href + i.label} className="mg-i" href={i.href} style={{ '--ac': i.ac }}>
                        <span className="mg-ic">
                          <Icon n={i.icon} s={20} />
                        </span>
                        <span className="mg-tx">
                          <b>
                            {i.label}
                            {i.soon ? <em>Soon</em> : null}
                          </b>
                          <small>{i.text}</small>
                        </span>
                        <span className="mg-ar" aria-hidden="true">
                          <svg viewBox="0 0 16 10" width="16" height="10">
                            <path d="M1 5h13M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </nav>
        <div className="hact">
          <button className="tbtn" id="th" aria-label="Toggle theme" title="Toggle theme" onClick={toggleTheme}>
            🌓
          </button>
          <Link className="hbtn cta" href="/contact/">
            Free Consultation
          </Link>
          <button id="mb" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
