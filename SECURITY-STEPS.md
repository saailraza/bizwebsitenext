# BIZEASE SOLUTIONS: security checklist (Vercel, GitHub, Cloudflare)

## A. GitHub (account + repo)
1. Profile photo > Settings > Password and authentication > turn on Two-factor authentication (authenticator app, save recovery codes).
2. Repo > Settings > General > Change visibility > make the repo **Private** (this is the single best way to stop people copying your source).
3. Repo > Settings > Code security: enable Dependabot alerts, Dependabot security updates, Secret scanning, Push protection.
4. Repo > Settings > Branches > Add rule for `main`: block force pushes and deletion.
5. GITHUB_TOKEN: Settings > Developer settings > Fine-grained tokens. Only this one repo, only "Contents: Read and write", expiry 90 days. Put a reminder to renew.

## B. Vercel
1. Account > Settings > Authentication: turn on 2FA / passkey.
2. Project > Settings > Environment Variables: ADMIN_PASSWORD (16+ characters, unique), ADMIN_SECRET (32+ random characters), GITHUB_TOKEN, GITHUB_REPO. Never put these in files. After changing them, Redeploy.
3. Project > Settings > Git: if the repo is private, keep "Require verification for Deployments" (Deployment Protection) on for preview deployments: Settings > Deployment Protection > Vercel Authentication = Standard Protection.
4. Project > Firewall (Vercel WAF): turn the Firewall on, add a rate-limit rule for path starts with /api/admin/ (for example 20 requests per minute per IP, action Challenge/Deny), and turn on Attack Challenge Mode if you ever see an attack.
5. Project > Settings > Security: enable "Fluid / Logs & alerts" notifications for failed deployments (optional).
6. Domains: make sure HTTPS is on and the bare domain redirects to www (already so).

## C. Cloudflare (free plan, optional but recommended)
1. Point the domain's nameservers to Cloudflare. DNS records for Vercel: set them to "DNS only" (grey cloud) unless you follow Vercel's Cloudflare guide.
2. SSL/TLS > Full (strict). Edge Certificates > Always Use HTTPS, Minimum TLS 1.2, Automatic HTTPS Rewrites.
3. Security > Bots: Bot Fight Mode on. Security > WAF > Rate limiting rule for /api/admin/.
4. Turn on DNSSEC (Cloudflare DNS > DNSSEC), then add the DS record at your domain registrar.

## D. Contact and careers forms (formsubmit.co)
1. Open https://formsubmit.co and activate info@bizeasesolutions.online (confirmation email), then use the form's "captcha" option from FormSubmit's dashboard to stop spam bots posting directly to FormSubmit.
2. Email account (info@): enable 2-step verification and use a unique password.

## E. Things nobody can hide
HTML, CSS and JavaScript that a browser downloads can always be viewed by any visitor (right-click > View Source). You cannot stop that on any website. What protects you is: private repo, secrets only in Vercel, no secrets in the browser code, a locked admin, and strict server rules. Those are all done or listed above.

## F. Every month
Check Vercel > Deployments for anything you did not do, GitHub > Settings > Security log, and update Next.js (`next` version in package.json) when Vercel or GitHub warns about a security release.
