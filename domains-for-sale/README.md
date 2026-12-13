# Mr Golden Hands domains for sale

One Cloudflare Worker (`goldenhands-domains-for-sale`) serves a "this domain is for sale"
landing page on:

- https://mrgoldenhands.uk
- https://mrgoldenhands.co.uk

`www.` versions and plain `http://` redirect (301) to the bare `https://` domain.

## What each site has

- Domain-specific title, description, copy, canonical URL, Open Graph / Twitter share image
- JSON-LD (WebSite, WebPage, FAQPage), `robots.txt`, `sitemap.xml`
- Both domains with cross-links and a bundle option
- A quote form (`POST /api/quote`) plus the contact email `mario@hartsmith.co.uk`

## Quote requests

Each request is:

1. saved in the KV namespace `goldenhands-domain-quotes` (binding `QUOTES`), so nothing is lost, and
2. emailed to `mario@hartsmith.co.uk` from `quotes@mrgoldenhands.uk` (binding `EMAIL`), with Reply-To
   set to the buyer.

Email delivery needs `mario@hartsmith.co.uk` to be a **verified** Email Routing destination address
in the Cloudflare account (verification link is emailed by Cloudflare). Email Routing is enabled on
`mrgoldenhands.uk` for sending. Spam protection: hidden honeypot field + minimum fill time.

To read saved requests: Cloudflare dashboard → Storage & Databases → KV → `goldenhands-domain-quotes`.

## Edit and deploy

- Copy per domain: `src/content.js`
- Page layout and styles: `src/page.js`
- Routing, SEO files, quote handling: `src/index.js`
- Share images and icons: `assets/` (regenerate with `npm run images`, needs Playwright)

```sh
npm install
npx wrangler dev                 # local preview: http://localhost:8787/?domain=mrgoldenhands.uk
npx wrangler deploy              # needs CLOUDFLARE_API_TOKEN for the account in wrangler.jsonc
```

Images are bundled into the Worker as modules (not Workers static assets).

goldenhands.uk was served by this Worker from 2026-12-11 to 2026-12-13 and has since been restored to its
original Vercel setup; see `DNS-BACKUP.md`.
