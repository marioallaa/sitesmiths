// Generates the social share images and PNG icons in ./assets using Playwright (bundled into the Worker).
// Run: npm run images
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const PUBLIC = path.join(__dirname, "..", "assets");
const DOMAINS = [
  ["goldenhands.uk", "Premium UK domain"],
  ["mrgoldenhands.uk", "Brandable UK domain"],
  ["mrgoldenhands.co.uk", "Trusted .co.uk domain"],
];

const og = (name, kicker) => `<!doctype html><html><head><style>
html,body{margin:0;width:1200px;height:630px;background:#0c0b09;color:#f5f0e6;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.b{position:relative;width:1200px;height:630px;overflow:hidden;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.b:before{content:"";position:absolute;inset:-200px -100px auto;height:900px;background:radial-gradient(closest-side,rgba(212,168,67,.28),transparent 70%)}
.frame{position:absolute;inset:28px;border:2px solid #3a3122;border-radius:28px}
.k{position:relative;font-size:26px;letter-spacing:.14em;text-transform:uppercase;color:#f3d27a;border:2px solid #4a4030;border-radius:999px;padding:10px 26px}
h1{position:relative;margin:34px 0 8px;font-family:Georgia,"Times New Roman",serif;font-size:${name.length > 16 ? 96 : 112}px;line-height:1.05;letter-spacing:-2px;
background:linear-gradient(100deg,#f3d27a,#d4a843 45%,#f8e2a0 70%,#9c7424);-webkit-background-clip:text;background-clip:text;color:transparent}
h2{position:relative;margin:0;font-family:Georgia,serif;font-weight:400;font-size:56px}
p{position:relative;margin:30px 0 0;font-size:28px;color:#b8ae9b}
</style></head><body><div class="b"><div class="frame"></div>
<div class="k">${kicker}</div><h1>${name}</h1><h2>is for sale</h2><p>Request a quote &middot; ${name}</p></div></body></html>`;

const icon = (size) => `<!doctype html><html><body style="margin:0;width:${size}px;height:${size}px">${fs
  .readFileSync(path.join(PUBLIC, "favicon.svg"), "utf8")
  .replace("<svg ", `<svg width="${size}" height="${size}" `)}</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  fs.mkdirSync(path.join(PUBLIC, "og"), { recursive: true });
  for (const [name, kicker] of DOMAINS) {
    await page.setViewportSize({ width: 1200, height: 630 });
    await page.setContent(og(name, kicker));
    await page.screenshot({ path: path.join(PUBLIC, "og", `${name}.jpg`), type: "jpeg", quality: 88 });
  }
  for (const [size, file] of [[32, "favicon-32.png"], [180, "apple-touch-icon.png"]]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(icon(size));
    await page.screenshot({ path: path.join(PUBLIC, file), omitBackground: true });
  }
  await browser.close();
  console.log("Images written to", PUBLIC);
})();
