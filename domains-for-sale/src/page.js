import { BUNDLE_LABEL, CONTACT_EMAIL, DOMAINS, DOMAIN_ORDER } from "./content.js";

export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const LOGO = `<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc8c"/><stop offset=".55" stop-color="#d4a843"/><stop offset="1" stop-color="#9c7424"/></linearGradient></defs><circle cx="20" cy="20" r="19" fill="none" stroke="url(#g)" stroke-width="2"/><text x="20" y="26" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="url(#g)">GH</text></svg>`;

const CSS = `
:root{--bg:#0c0b09;--bg2:#12100d;--panel:#17140f;--line:#2b261d;--text:#f5f0e6;--muted:#b8ae9b;--gold:#d4a843;--gold2:#f3d27a;--gold3:#9c7424;--ok:#7bd88f;--err:#ff8a7a;--r:18px}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--text);font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--gold2)}a:hover{color:#fff}
:focus-visible{outline:2px solid var(--gold2);outline-offset:3px;border-radius:6px}
.wrap{width:min(1120px,100% - 40px);margin-inline:auto}
.serif{font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif}
.gold{background:linear-gradient(100deg,var(--gold2),var(--gold) 45%,#f8e2a0 70%,var(--gold3));-webkit-background-clip:text;background-clip:text;color:transparent}
.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;z-index:9;background:#000;padding:8px 12px}
header.top{position:sticky;top:0;z-index:5;background:rgba(12,11,9,.82);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
header.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;height:64px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--text);font-weight:600;letter-spacing:.2px}
.mark{width:34px;height:34px;flex:none}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:999px;padding:12px 22px;font-weight:650;text-decoration:none;border:1px solid transparent;cursor:pointer;font-size:16px;transition:transform .15s,box-shadow .15s,background .15s}
.btn:hover{transform:translateY(-1px)}
.btn-gold{background:linear-gradient(180deg,#f0cf74,#c9992f);color:#1a1307;box-shadow:0 8px 30px -10px rgba(212,168,67,.6)}
.btn-gold:hover{color:#1a1307;box-shadow:0 12px 36px -10px rgba(212,168,67,.8)}
.btn-ghost{border-color:#4a4030;color:var(--text)}.btn-ghost:hover{border-color:var(--gold);color:#fff}
.btn-sm{padding:8px 16px;font-size:15px}
.btn{white-space:nowrap}
@media (max-width:480px){.brand{font-size:15px;gap:8px}.mark{width:30px;height:30px}.top .btn-sm{padding:8px 14px}.eyebrow{font-size:12px;padding:6px 12px}.hero{padding:56px 0 56px}}
.hero{position:relative;overflow:hidden;padding:88px 0 72px;border-bottom:1px solid var(--line)}
.hero:before{content:"";position:absolute;inset:-40% -10% auto;height:120%;background:radial-gradient(closest-side,rgba(212,168,67,.22),transparent 70%);pointer-events:none}
.hero .wrap{position:relative;text-align:center}
.eyebrow{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border:1px solid #4a4030;border-radius:999px;color:var(--gold2);font-size:14px;letter-spacing:.06em;text-transform:uppercase;background:rgba(212,168,67,.06)}
.dot{width:8px;height:8px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 4px rgba(123,216,143,.15)}
h1{margin:22px 0 10px;font-weight:700;line-height:1.05;font-size:clamp(40px,8vw,88px);letter-spacing:-.02em;overflow-wrap:normal}
h1 .sale{display:block;font-size:.5em;color:var(--text);margin-top:10px;letter-spacing:0}
.lead{max-width:720px;margin:18px auto 0;color:var(--muted);font-size:clamp(17px,2.2vw,20px)}
.cta{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:32px}
.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 22px;margin:34px 0 0;padding:0;list-style:none;color:var(--muted);font-size:15px}
.chips li:before{content:"\\2713";color:var(--gold);margin-right:8px;font-weight:700}
section{padding:76px 0;border-bottom:1px solid var(--line)}
section.alt{background:var(--bg2)}
h2{font-size:clamp(28px,4vw,42px);line-height:1.15;margin:0 0 12px;letter-spacing:-.01em}
.sub{color:var(--muted);margin:0 0 36px;max-width:680px}
.grid{display:grid;gap:18px}
.g3{grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.g4{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:24px;position:relative}
.card h3{margin:0 0 8px;font-size:20px}
.card p{margin:0;color:var(--muted)}
.domain-card{display:flex;flex-direction:column;gap:12px}
.domain-card .name{font-size:24px;font-weight:700;overflow-wrap:anywhere}
.domain-card.current{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset,0 20px 60px -30px rgba(212,168,67,.55)}
.tag{display:inline-block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--gold2);border:1px solid #4a4030;border-radius:999px;padding:3px 10px;width:max-content}
.here{position:absolute;top:16px;right:16px;font-size:12px;color:#1a1307;background:var(--gold);border-radius:999px;padding:3px 10px;font-weight:700}
.domain-card .actions{margin-top:auto;display:flex;gap:10px;flex-wrap:wrap}
.bundle{margin-top:18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;background:linear-gradient(120deg,rgba(212,168,67,.14),rgba(212,168,67,.03));border:1px solid #4a4030;border-radius:var(--r);padding:22px 24px}
.bundle strong{font-size:19px}
.ico{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:rgba(212,168,67,.1);color:var(--gold2);margin-bottom:14px}
.ico svg{width:22px;height:22px}
.pills{display:flex;flex-wrap:wrap;gap:10px;margin:28px 0 0;padding:0;list-style:none}
.pills li{border:1px solid var(--line);background:var(--panel);border-radius:999px;padding:8px 16px;color:var(--text);font-size:15px}
.steps{counter-reset:s}
.step{counter-increment:s}
.step:before{content:counter(s);display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:linear-gradient(180deg,#f0cf74,#c9992f);color:#1a1307;font-weight:800;margin-bottom:14px}
.quote{display:grid;grid-template-columns:1.4fr 1fr;gap:28px;align-items:start}
@media (max-width:860px){.quote{grid-template-columns:1fr}}
form .row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
@media (max-width:560px){form .row{grid-template-columns:1fr}}
label{display:block;font-weight:600;font-size:15px;margin:0 0 6px}
label .opt{color:var(--muted);font-weight:400}
.field{margin-bottom:16px}
input,select,textarea{width:100%;font:inherit;color:var(--text);background:#0f0d0a;border:1px solid #3a3326;border-radius:12px;padding:12px 14px}
input::placeholder,textarea::placeholder{color:#7f7665}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,168,67,.2)}
textarea{min-height:120px;resize:vertical}
.money{position:relative}.money span{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--muted)}.money input{padding-left:30px}
.hp{position:absolute!important;left:-5000px!important;width:1px;height:1px;overflow:hidden}
.note{font-size:14px;color:var(--muted);margin:12px 0 0}
.status{margin-top:14px;padding:12px 14px;border-radius:12px;display:none}
.status.ok{display:block;background:rgba(123,216,143,.1);border:1px solid rgba(123,216,143,.4);color:var(--ok)}
.status.err{display:block;background:rgba(255,138,122,.08);border:1px solid rgba(255,138,122,.4);color:var(--err)}
.contact h3{margin-top:0}
.email{font-size:clamp(18px,2.4vw,22px);font-weight:700;word-break:break-all}
.faq details{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:18px 22px;margin-bottom:12px}
.faq summary{cursor:pointer;font-weight:650;font-size:18px;list-style:none;display:flex;justify-content:space-between;gap:16px}
.faq summary::-webkit-details-marker{display:none}
.faq summary:after{content:"+";color:var(--gold2);font-size:22px;line-height:1}
.faq details[open] summary:after{content:"\\2212"}
.faq details p{color:var(--muted);margin:12px 0 0}
footer{padding:40px 0 56px;color:var(--muted);font-size:15px}
footer .wrap{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:center}
footer nav{display:flex;flex-wrap:wrap;gap:16px}
footer a{color:var(--muted)}footer a:hover{color:var(--gold2)}
.thanks{min-height:70vh;display:grid;place-items:center;text-align:center;padding:60px 0}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn{transition:none}}
`;

const ICONS = {
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
  flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V4M4 4h13l-2 4 2 4H4"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
};

function faqItems(d) {
  return [
    {
      q: `Is ${d.name} really for sale?`,
      a: `Yes. ${d.name} is available to buy outright. Once the sale completes, the domain is transferred into your name and registrar account, and you own it fully.`,
    },
    {
      q: `How much does ${d.name} cost?`,
      a: `Prices are agreed per enquiry. Send a quote request with your budget or offer and you will get a reply with a price. There is no obligation to buy.`,
    },
    {
      q: "Can I buy all three Golden Hands domains together?",
      a: "Yes. goldenhands.uk, mrgoldenhands.uk and mrgoldenhands.co.uk can be bought individually or as a bundle. Choose the bundle option in the quote form to ask for a bundle price.",
    },
    {
      q: "How does the transfer work?",
      a: "Once payment is confirmed, the domain is moved to the registrar of your choice. .uk and .co.uk domains are run by Nominet, so the move is a standard registrar transfer, and you will be guided through every step.",
    },
    {
      q: "How is payment handled?",
      a: "The payment method is agreed with you before the sale, for example bank transfer or a trusted escrow service if you prefer extra protection.",
    },
  ];
}

export function renderPage(host, { year = new Date().getFullYear() } = {}) {
  const d = DOMAINS[host];
  const url = `https://${d.name}/`;
  const faqs = faqItems(d);
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Quote request: ${d.name}`)}`;
  const og = `https://${d.name}/og/${d.name}.jpg`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${url}#website`, url, name: d.name, inLanguage: "en-GB" },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: d.title,
        description: d.description,
        isPartOf: { "@id": `${url}#website` },
        primaryImageOfPage: og,
        inLanguage: "en-GB",
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  const domainCards = DOMAIN_ORDER.map((n) => {
    const x = DOMAINS[n];
    const current = n === d.name;
    return `<article class="card domain-card${current ? " current" : ""}">
      ${current ? '<span class="here">This domain</span>' : ""}
      <span class="tag">${esc(x.badge)}</span>
      <div class="name serif">${esc(x.name)}</div>
      <p>${esc(x.card)}</p>
      <div class="actions">
        <a class="btn btn-gold btn-sm" href="#quote" data-pick="${esc(x.name)}">Request a quote</a>
        ${current ? "" : `<a class="btn btn-ghost btn-sm" href="https://${esc(x.name)}/">View</a>`}
      </div>
    </article>`;
  }).join("");

  const options = [...DOMAIN_ORDER, BUNDLE_LABEL]
    .map((n) => `<option value="${esc(n)}"${n === d.name ? " selected" : ""}>${esc(n)}</option>`)
    .join("");

  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(d.title)}</title>
<meta name="description" content="${esc(d.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en-GB" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0c0b09">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(d.name)}">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(`${d.name} is for sale`)}">
<meta property="og:description" content="${esc(d.description)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`${d.name} – premium UK domain for sale`)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(`${d.name} is for sale`)}">
<meta name="twitter:description" content="${esc(d.description)}">
<meta name="twitter:image" content="${og}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
<style>${CSS}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
  <a class="brand" href="/" aria-label="${esc(d.name)} home">${LOGO}<span>${esc(d.name)}</span></a>
  <a class="btn btn-gold btn-sm" href="#quote">Get a quote</a>
</div></header>

<main id="main">
<section class="hero" aria-labelledby="h1"><div class="wrap">
  <span class="eyebrow"><span class="dot" aria-hidden="true"></span>Premium UK domain &middot; Available now</span>
  <h1 id="h1" class="serif"><span class="gold">${esc(d.name).replace(".", "<wbr>.")}</span><span class="sale">is for sale</span></h1>
  <p class="lead">${esc(d.lead)}</p>
  <div class="cta">
    <a class="btn btn-gold" href="#quote">Request a quote</a>
    <a class="btn btn-ghost" href="${esc(mailto)}">${ICONS.mail.replace("<svg", '<svg width="18" height="18"')} Email the owner</a>
  </div>
  <ul class="chips">
    <li>Buy outright, full ownership</li>
    <li>Fast, secure transfer</li>
    <li>Bundle with the matching domains</li>
  </ul>
</div></section>

<section class="alt" id="domains" aria-labelledby="h-domains"><div class="wrap">
  <h2 id="h-domains" class="serif">The Golden Hands domain collection</h2>
  <p class="sub">Three matching UK domains, available separately or together. Secure the whole brand across .uk and .co.uk before someone else does.</p>
  <div class="grid g3">${domainCards}</div>
  <div class="bundle">
    <div><strong class="serif">Want the full set?</strong><br><span style="color:var(--muted)">Ask for a bundle price on all three: ${DOMAIN_ORDER.map((n) => esc(n)).join(", ")}.</span></div>
    <a class="btn btn-gold" href="#quote" data-pick="${esc(BUNDLE_LABEL)}">Quote for the bundle</a>
  </div>
</div></section>

<section id="why" aria-labelledby="h-why"><div class="wrap">
  <h2 id="h-why" class="serif">Why ${esc(d.name)}?</h2>
  <p class="sub">A great domain is the cheapest marketing you will ever buy. Customers remember it, trust it and find it again.</p>
  <div class="grid g4">
    <div class="card"><div class="ico">${ICONS.star}</div><h3>Short &amp; memorable</h3><p>Easy to say, spell and remember, on the phone, on a van or on a business card.</p></div>
    <div class="card"><div class="ico">${ICONS.flag}</div><h3>Made for the UK</h3><p>A .uk address tells customers you are a local, British business they can rely on.</p></div>
    <div class="card"><div class="ico">${ICONS.spark}</div><h3>Instantly brandable</h3><p>"Golden hands" means skilled, careful work, a promise that sells itself.</p></div>
    <div class="card"><div class="ico">${ICONS.shield}</div><h3>Ready to transfer</h3><p>Clean registration, no hidden history. Move it to your own registrar and launch.</p></div>
  </div>
  <h3 class="serif" style="margin:44px 0 0;font-size:22px">Perfect for</h3>
  <ul class="pills">${d.perfectFor.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
</div></section>

<section class="alt" id="how" aria-labelledby="h-how"><div class="wrap">
  <h2 id="h-how" class="serif">How buying works</h2>
  <p class="sub">Simple, transparent and handled personally from start to finish.</p>
  <div class="grid g3 steps">
    <div class="card step"><h3>Request a quote</h3><p>Tell us which domain you want and your budget using the form below, or by email.</p></div>
    <div class="card step"><h3>Agree a price</h3><p>You get a clear price. No pressure and no obligation until you are happy to go ahead.</p></div>
    <div class="card step"><h3>Secure transfer</h3><p>Once payment is confirmed, the domain is transferred into your name and account.</p></div>
  </div>
</div></section>

<section id="quote" aria-labelledby="h-quote"><div class="wrap">
  <h2 id="h-quote" class="serif">Request a quote</h2>
  <p class="sub">Interested in ${esc(d.name)} or the full Golden Hands collection? Send your details and we will come back to you with a price.</p>
  <div class="quote">
    <form class="card" id="quote-form" method="post" action="/api/quote" novalidate>
      <div class="row">
        <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required maxlength="120" placeholder="Jane Smith"></div>
        <div class="field"><label for="f-email">Email address</label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="200" placeholder="jane@example.co.uk"></div>
      </div>
      <div class="row">
        <div class="field"><label for="f-phone">Phone <span class="opt">(optional)</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" placeholder="07..."></div>
        <div class="field"><label for="f-domain">Domain</label><select id="f-domain" name="domain">${options}</select></div>
      </div>
      <div class="field"><label for="f-budget">Your budget or offer <span class="opt">(optional)</span></label><div class="money"><span aria-hidden="true">&pound;</span><input id="f-budget" name="budget" inputmode="decimal" maxlength="30" placeholder="e.g. 1,500"></div></div>
      <div class="field"><label for="f-msg">Message <span class="opt">(optional)</span></label><textarea id="f-msg" name="message" maxlength="3000" placeholder="Tell us a little about your plans for the domain."></textarea></div>
      <div class="hp" aria-hidden="true"><label for="f-web">Leave this empty</label><input id="f-web" name="website" tabindex="-1" autocomplete="off"></div>
      <input type="hidden" name="site" value="${esc(d.name)}">
      <input type="hidden" name="t" value="${Date.now()}">
      <button class="btn btn-gold" type="submit" style="width:100%">Send quote request</button>
      <p class="note">Your details are only used to reply to your enquiry. They are never shared or sold.</p>
      <div class="status" id="form-status" role="status" aria-live="polite"></div>
    </form>
    <aside class="card contact" aria-labelledby="h-contact">
      <div class="ico">${ICONS.mail}</div>
      <h3 id="h-contact" class="serif" style="font-size:24px">Prefer email?</h3>
      <p>Write to the owner directly. Please mention which domain you are interested in.</p>
      <p style="margin-top:16px"><a class="email" href="${esc(mailto)}">${esc(CONTACT_EMAIL)}</a></p>
      <hr style="border:0;border-top:1px solid var(--line);margin:22px 0">
      <p style="font-size:15px">Domains in this collection:</p>
      <ul style="margin:8px 0 0;padding-left:18px;color:var(--muted)">${DOMAIN_ORDER.map((n) => `<li>${n === d.name ? `<strong style="color:var(--text)">${esc(n)}</strong>` : `<a href="https://${esc(n)}/">${esc(n)}</a>`}</li>`).join("")}</ul>
    </aside>
  </div>
</div></section>

<section class="alt faq" id="faq" aria-labelledby="h-faq"><div class="wrap">
  <h2 id="h-faq" class="serif">Questions</h2>
  <p class="sub">Everything you need to know about buying ${esc(d.name)}.</p>
  ${faqs.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}
</div></section>
</main>

<footer><div class="wrap">
  <div>&copy; ${year} ${esc(d.name)}. This domain is for sale.</div>
  <nav aria-label="Golden Hands domains">${DOMAIN_ORDER.map((n) => `<a href="https://${esc(n)}/">${esc(n)}</a>`).join("")}<a href="${esc(mailto)}">Contact</a></nav>
</div></footer>

<script>
(function(){
  var f=document.getElementById('quote-form'),s=document.getElementById('form-status'),sel=document.getElementById('f-domain');
  document.querySelectorAll('[data-pick]').forEach(function(a){a.addEventListener('click',function(){sel.value=a.getAttribute('data-pick');});});
  f.addEventListener('submit',function(e){
    e.preventDefault();s.className='status';
    var n=f.name.value.trim(),m=f.email.value.trim();
    if(!n||!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(m)){s.className='status err';s.textContent='Please enter your name and a valid email address.';return;}
    var b=f.querySelector('button[type=submit]');b.disabled=true;b.textContent='Sending\\u2026';
    fetch('/api/quote',{method:'POST',headers:{'Accept':'application/json'},body:new FormData(f)})
      .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j};});})
      .then(function(x){
        if(x.ok&&x.j.ok){f.reset();s.className='status ok';s.textContent='Thank you! Your quote request has been sent. You will get a reply by email soon.';b.textContent='Sent';}
        else{throw new Error(x.j&&x.j.error||'error');}
      })
      .catch(function(err){s.className='status err';s.textContent=(err&&err.message&&err.message!=='error'?err.message+' ':'')+'If the problem continues, email ${CONTACT_EMAIL}.';b.disabled=false;b.textContent='Send quote request';});
  });
})();
</script>
</body>
</html>`;
}

export function renderMessagePage(host, { ok, heading, body }) {
  const d = DOMAINS[host];
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(heading)} | ${esc(d.name)}</title><meta name="robots" content="noindex"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><style>${CSS}</style></head>
<body><main class="thanks"><div class="wrap" style="max-width:640px">
<div class="eyebrow" style="${ok ? "" : "color:var(--err)"}">${ok ? "Request received" : "Something went wrong"}</div>
<h1 class="serif" style="font-size:clamp(34px,6vw,56px)">${esc(heading)}</h1>
<p class="lead">${esc(body)}</p>
<div class="cta"><a class="btn btn-gold" href="/">Back to ${esc(d.name)}</a><a class="btn btn-ghost" href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a></div>
</div></main></body></html>`;
}
