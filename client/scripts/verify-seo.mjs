import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert.equal(locs.length, 74, `Expected 74 indexable URLs in sitemap.xml, found ${locs.length}`);

const requiredRootBlogs = [
  'https://garudasecurityservices.in/cctv-installation-delhi/',
  'https://garudasecurityservices.in/cctv-installation-noida/',
  'https://garudasecurityservices.in/cctv-installation-ghaziabad/',
  'https://garudasecurityservices.in/cctv-amc-services-delhi-ncr/',
  'https://garudasecurityservices.in/access-control-system-installation/',
  'https://garudasecurityservices.in/video-door-phone-installation/',
];

const requiredCategoryHubSamples = [
  'https://garudasecurityservices.in/blog/best-cctv-camera-for-home-security-delhi-ncr/',
  'https://garudasecurityservices.in/blog/best-video-door-phone-systems-modern-homes/',
  'https://garudasecurityservices.in/blog/what-is-smart-home-automation-how-it-works/',
  'https://garudasecurityservices.in/blog/best-biometric-attendance-machines-for-offices/',
];

for (const blogLoc of [...requiredRootBlogs, ...requiredCategoryHubSamples]) {
  assert.ok(locs.includes(blogLoc), `Missing required blog URL in sitemap: ${blogLoc}`);
}

const titles = new Map();
const descs = new Map();

for (const loc of locs) {
  const urlObj = new URL(loc);
  const rel =
    urlObj.pathname === '/'
      ? 'index.html'
      : path.join(urlObj.pathname.replace(/^\/+|\/+$/g, ''), 'index.html');
  const filePath = path.join(distDir, rel);
  assert.ok(fs.existsSync(filePath), `Missing prerendered HTML for ${loc}`);

  const html = fs.readFileSync(filePath, 'utf8');
  const title = html.match(/<title data-rh="true">([^<]+)<\/title>/)?.[1];
  const desc = html.match(/<meta data-rh="true" name="description" content="([^"]+)"/)?.[1];
  const canonical = html.match(/<link data-rh="true" rel="canonical" href="([^"]+)"/)?.[1];
  const ogUrl = html.match(/<meta data-rh="true" property="og:url" content="([^"]+)"/)?.[1];
  const robots = html.match(/<meta\s+data-rh="true"\s+name="robots"\s+content="([^"]+)"/)?.[1];

  const decodedTitle = title?.replace(/&amp;/g, '&');
  const decodedDesc = desc?.replace(/&amp;/g, '&');

  assert.ok(decodedTitle && decodedTitle.length <= 68, `Title length invalid on ${loc}: ${decodedTitle}`);
  assert.ok(
    decodedDesc && decodedDesc.length >= 100 && decodedDesc.length <= 165,
    `Description length invalid on ${loc} (${decodedDesc?.length}): ${decodedDesc}`
  );
  assert.equal(canonical, loc, `Canonical mismatch on ${loc}`);
  assert.equal(ogUrl, loc, `og:url mismatch on ${loc}`);
  assert.ok(robots?.includes('index, follow'), `Missing index, follow on ${loc}`);

  assert.ok(!titles.has(title), `Duplicate title: ${title}`);
  assert.ok(!descs.has(desc), `Duplicate description: ${desc}`);
  titles.set(title, loc);
  descs.set(desc, loc);

  const jsonLds = [
    ...html.matchAll(/<script data-rh="true" type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ];
  assert.ok(jsonLds.length >= 1, `Missing JSON-LD on ${loc}`);
  for (const m of jsonLds) {
    const parsed = JSON.parse(m[1]);
    assert.ok(parsed['@context'] === 'https://schema.org', `Invalid @context on ${loc}`);
    assert.ok(parsed['@type'], `Missing @type on ${loc}`);
  }

  const rootMatch = html.match(/<div id="root">([\s\S]*)<\/div>\s*<\/body>/);
  assert.ok(rootMatch && rootMatch[1].length > 1000, `Empty or thin SSR root on ${loc}`);
  const h1Count = (rootMatch[1].match(/<h1[\s>]/g) || []).length;
  assert.equal(h1Count, 1, `Expected 1 H1 on ${loc}, got ${h1Count}`);

  assert.ok(!rootMatch[1].includes('/assets%20/'), `Old assets%20 path found on ${loc}`);
  assert.ok(!rootMatch[1].includes('/services/cctv-'), `Legacy /services/cctv- link found on ${loc}`);
}

for (const noindexFile of ['404.html', 'privacy-policy/index.html', 'terms-of-service/index.html']) {
  const fp = path.join(distDir, noindexFile);
  assert.ok(fs.existsSync(fp), `Missing ${noindexFile}`);
  const html = fs.readFileSync(fp, 'utf8');
  assert.ok(html.includes('content="noindex, nofollow"'), `Missing noindex on ${noindexFile}`);
  assert.ok(!html.includes('rel="canonical"'), `Unexpected canonical on noindex ${noindexFile}`);
}

const robotsTxt = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
assert.ok(robotsTxt.includes('Sitemap: https://garudasecurityservices.in/sitemap.xml'));

const htaccess = fs.readFileSync(path.join(distDir, '.htaccess'), 'utf8');
assert.ok(htaccess.includes('ErrorDocument 404 /404.html'));
assert.ok(!htaccess.includes('RewriteRule ^ /index.html [L]'), 'Soft-404 catchall still present');

console.log(
  `[SEO Verify] PASSED: ${locs.length} indexable SSG routes, 3 noindex routes (incl. 404.html), JSON-LD schemas, canonicals, H1s, sitemap.xml, robots.txt, and .htaccess.`
);
