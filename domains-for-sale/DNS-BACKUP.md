# DNS backup

Removed on 2026-12-11 so the for-sale Worker could serve `www.goldenhands.uk`
(it previously pointed at the "Golden Hands Decorators Ltd – Coming Soon" site on Vercel).

| Zone | Type | Name | Content | Proxied | TTL |
|---|---|---|---|---|---|
| goldenhands.uk | CNAME | www.goldenhands.uk | d8b6365533789a20.vercel-dns-017.com | No (DNS only) | 600 |

To restore the Vercel site: remove the `www.goldenhands.uk` custom domain from the
`goldenhands-domains-for-sale` Worker, then recreate the CNAME above.

The Zoho Mail records (MX, SPF, DKIM, zmverify) and the `_vercel` TXT record on
goldenhands.uk were left untouched.

## Restored 2026-12-13

goldenhands.uk and www.goldenhands.uk were detached from the Worker and the CNAME above was
recreated exactly (DNS only, TTL 600). www.goldenhands.uk serves the Vercel site again; the bare
goldenhands.uk has no web record, as before. goldenhands.uk is no longer listed on the for-sale pages.
