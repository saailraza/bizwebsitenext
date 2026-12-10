const API = process.env.NEXT_PUBLIC_FORMS_API || '';
const apiOrigin = API ? ' ' + new URL(API).origin : '';

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://images.unsplash.com",
  `connect-src 'self' https://formsubmit.co https://api.bizeasesolutions.online${apiOrigin}`,
  "form-action 'self' https://formsubmit.co",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // new value on every deploy, so browsers never run an old /legacy script with a new page
  env: { LEGACY_V: process.env.VERCEL_GIT_COMMIT_SHA || String(Date.now()) },
  poweredByHeader: false,
  reactStrictMode: true,
  // the admin API reads the service list from /content at run time
  outputFileTracingIncludes: { '/api/admin/landing': ['./content/landing.json'] },
  async redirects() {
    return [
      // malformed addresses Google found in earlier versions of the site
      { source: '/careers/Careers', destination: '/careers/', permanent: true },
      { source: '/contact/Contact', destination: '/contact/', permanent: true },
      { source: '/resources/Resources', destination: '/resources/', permanent: true },
      { source: '/applications/Applications', destination: '/applications/', permanent: true },
      { source: '/blog/Blog', destination: '/blog/', permanent: true },
      { source: '/services/Pakistan', destination: '/services/', permanent: true },
      { source: '/services/international/International', destination: '/services/international/', permanent: true },
      { source: '/Home', destination: '/', permanent: true },
      // old blog addresses (…/blog/slug.html) -> new clean addresses
      { source: '/blog/:slug([a-z0-9-]+).html', destination: '/blog/:slug/', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:path*/index.html', destination: '/:path*/', permanent: true },
      // any other old .html address (one, two or three levels) -> clean trailing-slash address
      { source: '/:slug([a-z0-9-]+).html', destination: '/:slug/', permanent: true },
      { source: '/:a([a-z0-9-]+)/:slug([a-z0-9-]+).html', destination: '/:a/:slug/', permanent: true },
      { source: '/:a([a-z0-9-]+)/:b([a-z0-9-]+)/:slug([a-z0-9-]+).html', destination: '/:a/:b/:slug/', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          // the strict policy is only for the live site; `npm run dev` needs eval for hot reload
          ...(process.env.NODE_ENV === 'production' ? [{ key: 'Content-Security-Policy', value: csp }] : []),
        ],
      },
      {
        source: '/legacy/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
      },
    ];
  },
};

export default nextConfig;
