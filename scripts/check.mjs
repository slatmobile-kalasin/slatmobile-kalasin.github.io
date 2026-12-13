import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
const origin = new URL(process.env.SITE_URL).origin;
const home = `${origin}/`;
const expectedLineUrl = 'https://line.me/R/ti/p/%40455gbkoj';
const files = await readdir(output);
const [html, robots, sitemap] = await Promise.all(
  ['index.html', 'robots.txt', 'sitemap.xml'].map(file => readFile(new URL(file, output), 'utf8')),
);

assert.match(html, /<html lang="th">/);
assert.match(html, /<title>[^<]*ซ่อมมือถือกาฬสินธุ์[^<]+<\/title>/);
assert.match(html, /<meta name="description" content="[^"]+">/);
assert.equal(html.match(/<h1[\s>]/g)?.length, 1);
assert.ok(html.includes(`<link rel="canonical" href="${home}">`));
assert.ok(html.includes(`<meta property="og:url" content="${home}">`));
assert.ok(html.includes(`<meta property="og:image" content="${home}hero.jpg">`));
assert.ok(!html.includes('slatmobile.example'));
assert.equal(html.includes('content="noindex"'), process.argv.includes('--preview'));
assert.ok(html.includes(`href="${expectedLineUrl}"`) && html.includes('src="line-qr.gif"'));
assert.deepEqual(robots.trim().split(/\r?\n/), ['User-agent: *', 'Allow: /', `Sitemap: ${home}sitemap.xml`]);
assert.ok(sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'));
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]), [home]);

const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
assert.equal(schema['@type'], 'LocalBusiness');
assert.equal(schema.name, 'Slat Mobile');
assert.equal(schema.url, home);
assert.equal(schema.image, `${home}hero.jpg`);
assert.ok(html.includes(`tel:${schema.telephone}`));

for (const [, target] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
  if (target.startsWith('#')) {
    assert.ok(html.includes(`id="${target.slice(1)}"`), `Missing anchor: ${target}`);
  } else if (!/^[a-z]+:|^\//i.test(target)) {
    await access(new URL(target, output));
  }
}
assert.ok(files.every(file => /^(index\.html|robots\.txt|sitemap\.xml|style\.css|hero\.jpg|line-qr\.gif|google[a-f0-9]+\.html)$/i.test(file)));
console.log('Static site, internal links, contact links, and SEO output passed.');
