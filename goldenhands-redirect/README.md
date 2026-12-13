# goldenhands.uk redirect

Tiny Cloudflare Worker (`goldenhands-apex-redirect`) attached to the bare domain `goldenhands.uk`.
It sends every request (any path, http or https) to the same path on `https://www.goldenhands.uk`
with a 301, so visitors reach the website hosted on Vercel.

`www.goldenhands.uk` itself is a DNS-only CNAME to Vercel and does not pass through this Worker.
The Zoho Mail records on goldenhands.uk are unaffected.

Deploy: `npx wrangler deploy` (needs a Cloudflare API token for the account in `wrangler.jsonc`).
