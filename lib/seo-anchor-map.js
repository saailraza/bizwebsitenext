// Central map: topic -> destination URL -> plain, honest anchor phrases.
// Used by components/ContextLinks.jsx to add 3-4 visible, relevant links to every blog post.
// Rules: anchors are real visible text, never hidden. Plain "best" or "top" marketing wording is used for our own services; no invented rankings, client numbers or prices.
// `match` is tested against the post title, category and tags (lower-case).
export const ANCHOR_MAP = [
  // Tax
  { href: '/tax-consultant-pakistan/', anchors: ['best tax consultant in Pakistan', 'best tax consultant in Islamabad', 'best income tax return filing services in Pakistan', 'tax consultant in Pakistan', 'FBR tax filing and advisory', 'income tax return filing services'], match: /\btax|\bfbr\b|withholding|finance act|section 15\d/ },
  { href: '/ntn-registration-pakistan/', anchors: ['best NTN and ATL registration experts in Pakistan', 'NTN registration in Pakistan', 'NTN and Active Taxpayer List support'], match: /\bntn\b|\batl\b|active taxpayer|\bstrn\b/ },
  { href: '/tax-calculators/pk/', anchors: ['free Pakistan salary tax calculator', 'salary tax calculator 2026-27'], match: /salary|payroll|slab|income tax/ },
  { href: '/tax-calculators/wht/', anchors: ['withholding tax finder', 'FBR withholding tax rate lookup'], match: /withholding|\bwht\b|section 15\d|section 23\d/ },
  { href: '/tax-calculators/gst/', anchors: ['sales tax calculator', 'sales tax calculator for Pakistan'], match: /sales tax|\bgst\b|\bpra\b|\bsrb\b|\bkpra\b|sales-tax/ },
  { href: '/tax-calculators/biz/', anchors: ['business and AOP income tax calculator'], match: /\baop\b|company tax|super tax|corporate tax/ },
  // Company setup
  { href: '/company-registration-pakistan/', anchors: ['best company registration consultant in Pakistan', 'top SECP registration services in Islamabad', 'best Private Limited and SMC registration firm', 'SECP company registration', 'company registration services in Pakistan', 'Private Limited and SMC registration'], match: /\bsecp\b|private limited|\bsmc\b|incorporat|company registration|register a company|company structure/ },
  { href: '/regulatory-licensing-services-pakistan/', anchors: ['best PSEB registration consultant in Pakistan', 'best business licensing advisors in Pakistan', 'business licensing and regulatory registrations', 'PSEB, PFA and sector licence support'], match: /licen[cs]e|\bpseb\b|\bpfa\b|restaurant|food business|regulat|trademark/ },
  { href: '/business-consultancy-pakistan/', anchors: ['best business setup advisors in Pakistan', 'best business consultancy firm in Pakistan', 'business consultancy in Pakistan', 'business plans and feasibility studies'], match: /business plan|feasib|strategy|startup|\bsmes?\b/ },
  { href: '/business-consultants-islamabad/', anchors: ['best business consultants in Islamabad', 'business consultants in Islamabad'], match: /islamabad|local seo|google business/ },
  // Accounting and audit
  { href: '/accounting-bookkeeping-services-pakistan/', anchors: ['best accounting and bookkeeping firm in Pakistan', 'best outsourced bookkeeping services for SMEs', 'best QuickBooks and Xero accounting experts', 'accounting and bookkeeping services', 'outsourced bookkeeping for SMEs', 'cloud accounting set-up'], match: /accounting|bookkeep|xero|quickbooks|zoho books|management accounts|\bmis\b|voucher/ },
  { href: '/audit-services-pakistan/', anchors: ['best internal audit firm in Pakistan', 'top audit preparation consultants in Pakistan', 'audit services in Pakistan', 'internal audit and audit preparation'], match: /audit|year-end|internal control/ },
  { href: '/cfo-desk/', anchors: ['virtual CFO services in Pakistan', 'CFO Desk financial statement analysis'], match: /\bcfo\b|ratio|financial statement|cash flow|working capital|ifrs/ },
  { href: '/payroll-hr-outsourcing-pakistan/', anchors: ['best payroll and HR outsourcing services in Pakistan', 'payroll and HR outsourcing', 'monthly payroll support'], match: /payroll|\bhr\b|salary slip|employee|eobi/ },
  { href: '/erp-consultancy-pakistan/', anchors: ['top ERP consultants for SAP and Odoo', 'best ERP consultancy for SMEs in Pakistan', 'ERP consultancy for SMEs', 'ERP selection and implementation support'], match: /\berp\b|odoo|\bsap\b|netsuite/ },
  { href: '/it-services-software-development-pakistan/', anchors: ['IT and software development services'], match: /software house|web development|ecommerce|e-commerce|website/ },
  { href: '/digital-marketing-seo-services-pakistan/', anchors: ['digital marketing and SEO services', 'SEO and GEO services'], match: /\bseo\b|\bgeo\b|marketing|backlink|digital/ },
  { href: '/import-export-services-pakistan/', anchors: ['best import export consultants in Pakistan', 'import and export business support', 'trade registrations and customs coordination'], match: /import|export|\bpsw\b|customs|weboc|tdap/ },
  // International
  { href: '/services/international/uae/', anchors: ['best UAE company formation consultant from Pakistan', 'UAE company formation from Pakistan', 'UAE free zone and mainland set-up'], match: /\buae\b|dubai|abu dhabi|free zone|mainland/ },
  { href: '/services/international/ksa/', anchors: ['best Saudi MISA licence consultant', 'Saudi Arabia company setup and MISA licence'], match: /saudi|\bksa\b|\bmisa\b|zatca/ },
  { href: '/services/international/bh/', anchors: ['best Bahrain WLL company formation provider', 'Bahrain WLL company formation'], match: /bahrain|wll|gcc/ },
  { href: '/services/international/uk/', anchors: ['best UK limited company setup advisor for Pakistanis', 'UK limited company set-up from Pakistan'], match: /\buk\b|united kingdom|companies house|limited company/ },
  { href: '/services/international/us/', anchors: ['best US LLC formation service for Pakistanis', 'US LLC formation from Pakistan'], match: /\bus\b|usa|llc|delaware|5472|irs|ein/ },
  { href: '/services/international/', anchors: ['best international company formation consultants from Pakistan', 'international company formation services'], match: /international|gulf|abroad|foreign|non-resident/ },
  // Free tools
  { href: '/desk/', anchors: ['free business and finance tools'], match: /calculator|generator|template/ },
  { href: '/desk/compliance/pakistan-compliance-calendar/', anchors: ['free Pakistan compliance calendar'], match: /compliance|calendar|annual return|\bagm\b/ },
  { href: '/desk/compliance/fbr-due-dates-pakistan/', anchors: ['FBR due dates tool'], match: /due date|deadline|return season/ },
  { href: '/desk/documents/sales-tax-invoice-generator-pakistan/', anchors: ['free sales tax invoice generator'], match: /sales tax invoice|e-invoic|invoice/ },
  { href: '/desk/cfo/startup-cost-estimator-pakistan/', anchors: ['startup cost estimator'], match: /startup|start a|open a|set up a/ },
  { href: '/resources/', anchors: ['document checklists and filing deadlines'], match: /checklist|penalt/ },
];

// Default funnel when nothing matches strongly.
export const DEFAULT_HREFS = ['/tax-consultant-pakistan/', '/company-registration-pakistan/', '/accounting-bookkeeping-services-pakistan/', '/audit-services-pakistan/', '/business-consultancy-pakistan/', '/desk/'];

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// Returns up to `n` links [{href, text}] for a post. `used` = hrefs already linked in the body.
export function pickLinks(post, used = [], n = 4) {
  const hay = `${post.title} ${post.category} ${post.tags || ''}`.toLowerCase();
  const usedSet = new Set(used);
  const scored = ANCHOR_MAP.filter((e) => !usedSet.has(e.href))
    .map((e) => {
      const m = hay.match(new RegExp(e.match.source, 'g'));
      return { e, score: m ? m.length : 0 };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || (a.e.href < b.e.href ? -1 : 1));
  const out = [];
  const seen = new Set();
  const add = (e) => {
    if (seen.has(e.href) || usedSet.has(e.href) || out.length >= n) return;
    seen.add(e.href);
    // vary the anchor by post so one phrase is not repeated site-wide
    out.push({ href: e.href, text: e.anchors[hash(post.slug + e.href) % e.anchors.length] });
  };
  scored.forEach((x) => add(x.e));
  DEFAULT_HREFS.forEach((h) => add(ANCHOR_MAP.find((e) => e.href === h)));
  return out;
}
