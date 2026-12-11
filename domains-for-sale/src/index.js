import { BUNDLE_LABEL, CONTACT_EMAIL, DEFAULT_DOMAIN, DOMAINS, DOMAIN_ORDER } from "./content.js";
import { esc, renderMessagePage, renderPage } from "./page.js";
import faviconSvg from "../assets/favicon.svg";
import favicon32 from "../assets/favicon-32.png";
import appleTouch from "../assets/apple-touch-icon.png";
import ogGoldenhands from "../assets/og/goldenhands.uk.jpg";
import ogMrGoldenhands from "../assets/og/mrgoldenhands.uk.jpg";
import ogMrGoldenhandsCo from "../assets/og/mrgoldenhands.co.uk.jpg";

const SENDER = { email: "quotes@mrgoldenhands.uk", name: "Golden Hands Domains" };
const STATIC = {
  "/favicon.svg": [faviconSvg, "image/svg+xml"],
  "/favicon-32.png": [favicon32, "image/png"],
  "/apple-touch-icon.png": [appleTouch, "image/png"],
  "/og/goldenhands.uk.jpg": [ogGoldenhands, "image/jpeg"],
  "/og/mrgoldenhands.uk.jpg": [ogMrGoldenhands, "image/jpeg"],
  "/og/mrgoldenhands.co.uk.jpg": [ogMrGoldenhandsCo, "image/jpeg"],
};

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};

function withHeaders(res, extra = {}) {
  const r = new Response(res.body, res);
  for (const [k, v] of Object.entries({ ...SECURITY_HEADERS, ...extra })) r.headers.set(k, v);
  return r;
}

function html(body, status = 200, extra = {}) {
  return withHeaders(
    new Response(body, { status, headers: { "Content-Type": "text/html; charset=utf-8" } }),
    { "Cache-Control": "public, max-age=300", ...extra },
  );
}

function text(body, type = "text/plain; charset=utf-8") {
  return withHeaders(new Response(body, { headers: { "Content-Type": type } }), { "Cache-Control": "public, max-age=3600" });
}

function json(obj, status = 200) {
  return withHeaders(
    new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8" } }),
    { "Cache-Control": "no-store" },
  );
}

/** Work out which of the portfolio domains this request is for. */
function resolveHost(url) {
  const host = url.hostname.toLowerCase();
  const bare = host.replace(/^www\./, "");
  if (DOMAINS[bare]) return { domain: bare, isWww: host !== bare, known: true };
  // Local dev / workers.dev previews: allow ?domain= to pick a site.
  const q = url.searchParams.get("domain");
  return { domain: DOMAINS[q] ? q : DEFAULT_DOMAIN, isWww: false, known: false };
}

const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
const oneLine = (v) => v.replace(/[\r\n]+/g, " ");

async function handleQuote(request, env, ctx, domain) {
  const wantsJson = (request.headers.get("Accept") || "").includes("application/json");
  const reply = (ok, status, message, heading) =>
    wantsJson
      ? json(ok ? { ok: true } : { ok: false, error: message }, status)
      : html(
          renderMessagePage(domain, {
            ok,
            heading: heading || (ok ? "Thank you!" : "Please try again"),
            body: message,
          }),
          status,
          { "Cache-Control": "no-store" },
        );

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(false, 400, "We couldn't read your request. Please try again.");
  }

  // Spam traps: hidden honeypot field and a minimum fill-in time.
  const t = Number(form.get("t"));
  if (clean(form.get("website"), 200) || (t && Date.now() - t < 2500)) {
    return reply(true, 200, "Your quote request has been sent. You will get a reply by email soon.");
  }

  const q = {
    name: oneLine(clean(form.get("name"), 120)),
    email: oneLine(clean(form.get("email"), 200)),
    phone: oneLine(clean(form.get("phone"), 40)),
    domain: oneLine(clean(form.get("domain"), 60)),
    budget: oneLine(clean(form.get("budget"), 30)),
    message: clean(form.get("message"), 3000),
    site: domain,
  };
  if (![...DOMAIN_ORDER, BUNDLE_LABEL].includes(q.domain)) q.domain = domain;

  if (!q.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.email)) {
    return reply(false, 400, "Please enter your name and a valid email address.");
  }

  const id = `${new Date().toISOString()}_${crypto.randomUUID().slice(0, 8)}`;
  const record = {
    id,
    ...q,
    receivedAt: new Date().toISOString(),
    country: request.cf?.country || null,
    userAgent: clean(request.headers.get("User-Agent"), 300),
  };

  let stored = false;
  let emailed = false;
  if (env.QUOTES) {
    try {
      await env.QUOTES.put(`quote:${id}`, JSON.stringify(record), { metadata: { email: q.email, domain: q.domain } });
      stored = true;
    } catch (e) {
      console.error("KV store failed", e);
    }
  }

  if (env.EMAIL) {
    const lines = [
      `New quote request for ${q.domain}`,
      "",
      `Name:    ${q.name}`,
      `Email:   ${q.email}`,
      `Phone:   ${q.phone || "-"}`,
      `Domain:  ${q.domain}`,
      `Budget:  ${q.budget ? `£${q.budget.replace(/^£/, "")}` : "-"}`,
      `Sent from: https://${domain}/`,
      "",
      "Message:",
      q.message || "-",
      "",
      `Reference: ${id}`,
    ];
    const rows = [
      ["Name", q.name],
      ["Email", `<a href="mailto:${esc(q.email)}">${esc(q.email)}</a>`, true],
      ["Phone", q.phone || "-"],
      ["Domain", q.domain],
      ["Budget", q.budget ? `£${q.budget.replace(/^£/, "")}` : "-"],
      ["Sent from", `https://${domain}/`],
    ];
    const htmlBody = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222">
<h2 style="margin:0 0 12px">New quote request: ${esc(q.domain)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
      .map(([k, v, raw]) => `<tr><td style="color:#777;padding-right:16px">${k}</td><td><strong>${raw ? v : esc(v)}</strong></td></tr>`)
      .join("")}</table>
<p style="margin:16px 0 4px;color:#777">Message</p>
<div style="white-space:pre-wrap;border-left:3px solid #d4a843;padding:8px 12px;background:#faf7ef">${esc(q.message || "-")}</div>
<p style="color:#999;font-size:12px;margin-top:20px">Reply to this email to answer ${esc(q.name)} directly. Ref ${esc(id)}</p></div>`;
    try {
      await env.EMAIL.send({
        from: SENDER,
        to: CONTACT_EMAIL,
        replyTo: { email: q.email, name: q.name },
        subject: `Quote request: ${q.domain} from ${q.name}${q.budget ? ` (£${q.budget.replace(/^£/, "")})` : ""}`,
        text: lines.join("\n"),
        html: htmlBody,
      });
      emailed = true;
    } catch (e) {
      console.error("Email send failed", e?.code || "", e?.message || e);
    }
  }

  if (!stored && !emailed) {
    return reply(false, 503, `Sorry, your request could not be sent right now. Please email ${CONTACT_EMAIL} instead.`);
  }
  return reply(true, 200, "Your quote request has been sent. You will get a reply by email soon.");
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { domain, isWww, known } = resolveHost(url);

    // Canonical host: always redirect www. to the bare domain over HTTPS.
    if (isWww || (known && url.protocol === "http:")) {
      return Response.redirect(`https://${domain}${url.pathname}${url.search}`, 301);
    }

    const path = url.pathname;

    if (path === "/api/quote") {
      if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);
      return handleQuote(request, env, ctx, domain);
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return withHeaders(new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } }));
    }

    if (path === "/" || path === "/index.html") {
      if (path === "/index.html") return Response.redirect(`${url.origin}/`, 301);
      const res = html(renderPage(domain));
      if (!known) res.headers.set("X-Robots-Tag", "noindex");
      return res;
    }

    if (path === "/robots.txt") {
      if (!known) return text("User-agent: *\nDisallow: /\n");
      return text(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: https://${domain}/sitemap.xml\n`);
    }

    if (path === "/sitemap.xml") {
      return text(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://${domain}/</loc><lastmod>${env.LASTMOD || "2026-12-11"}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
        "application/xml; charset=utf-8",
      );
    }

    if (path === "/favicon.ico") {
      return Response.redirect(`${url.origin}/favicon-32.png`, 301);
    }

    if (STATIC[path]) {
      const [body, type] = STATIC[path];
      return withHeaders(new Response(body, { headers: { "Content-Type": type } }), {
        "Cache-Control": "public, max-age=604800",
      });
    }

    return html(
      renderMessagePage(domain, {
        ok: false,
        heading: "Page not found",
        body: `This page doesn't exist, but ${domain} is for sale. Head back to the homepage to request a quote.`,
      }),
      404,
    );
  },
};
