const base = process.env.SITE_URL || "https://debarilorenzogabriel.github.io/informatic-point/";
const checks = [];
const get = async (url) => { const r = await fetch(url, { redirect: "follow" }); return { url, status: r.status, text: await r.text() }; };
const home = await get(base); checks.push(["home", home.status === 200, home.status]);
checks.push(["no-fake-reviews", !/Testimonianze|Marco L/.test(home.text), ""]);
const assets = [...home.text.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(m => new URL(m[1], base).href);
for (const a of assets) { const r = await fetch(a); checks.push([a, r.ok, r.status]); }
for (const f of ["robots.txt", "sitemap.xml"]) { const r = await fetch(new URL(f, base)); checks.push([f, r.ok, r.status]); }
const sm = await get(new URL("sitemap.xml", base).href);
for (const m of sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)) { const u = m[1].split("#")[0]; try { const r = await fetch(u); checks.push([m[1], r.ok, r.status]); } catch(e) { checks.push([m[1], false, e.message]); } }
let bad = 0; for (const [n, ok, s] of checks) { console.log(`${ok ? "OK" : "FAIL"} ${n} ${s}`); if (!ok) bad++; }
process.exit(bad ? 1 : 0);
