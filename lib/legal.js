import data from '../content/legal.json';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function pretty(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  return m ? `${+m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}` : '';
}

export const LEGAL_UPDATED = pretty(data.updated);

// The wording lives in content/legal.json (editable from the admin panel).
export const PRIVACY = {
  path: '/privacy/',
  crumb: 'Legal',
  title: 'Privacy Policy',
  description: 'How BIZEASE SOLUTIONS collects, uses and protects the information you share through this website, our forms, email and WhatsApp.',
  ...data.privacy,
  other: { href: '/terms/', label: 'Terms of Service' },
};

export const TERMS = {
  path: '/terms/',
  crumb: 'Legal',
  title: 'Terms of Service',
  description: 'The terms for using the BIZEASE SOLUTIONS website, calculators, checklists and tools, and how they relate to our client engagements.',
  ...data.terms,
  other: { href: '/privacy/', label: 'Privacy Policy' },
};
