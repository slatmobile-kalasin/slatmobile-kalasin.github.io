import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';

const source = new URL('../site/', import.meta.url);
const output = new URL('../dist/', import.meta.url);
const templateOrigin = 'https://slatmobile.example';
const preview = process.argv.includes('--preview');
const allowedHost = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?.)+[a-z]{2,}$/i;
const productionOrigin = process.env.SITE_URL?.trim();

if (!preview && !productionOrigin) {
  throw new Error('Set SITE_URL to the live HTTPS origin, or use --preview for a local build.');
}

const site = new URL(productionOrigin || 'https://preview.example');
if (
  site.protocol !== 'https:' || !allowedHost.test(site.hostname) ||
  (productionOrigin && ![site.origin, site.origin + '/'].includes(productionOrigin)) ||
  (!preview && site.hostname.endsWith('.example'))
) {
  throw new Error('SITE_URL must be a plain HTTPS origin, such as https://your-project.pages.dev.');
}

const index = await readFile(new URL('index.html', source), 'utf8');
const robots = await readFile(new URL('robots.txt', source), 'utf8');
const sitemap = await readFile(new URL('sitemap.xml', source), 'utf8');
const sourceFiles = await readdir(source);
const verificationFiles = sourceFiles.filter(file => /^google[a-f0-9]+.html$/i.test(file));
const assets = ['style.css', 'hero.jpg', 'line-qr.gif', ...verificationFiles];
const withOrigin = content => content.replaceAll(templateOrigin, site.origin);

await rm(output, { recursive: true, force: true });
await mkdir(output);
await Promise.all([
  writeFile(new URL('index.html', output), withOrigin(preview
    ? index.replace('</head>', '  <meta name="robots" content="noindex">\n</head>')
    : index)),
  writeFile(new URL('robots.txt', output), withOrigin(robots)),
  writeFile(new URL('sitemap.xml', output), withOrigin(sitemap)),
  ...assets.map(file => copyFile(new URL(file, source), new URL(file, output))),
]);
console.log('Built ' + (preview ? 'preview' : 'production') + ' for ' + site.origin + ' in dist/');
