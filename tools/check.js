'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://kapilconstruction.com.au';

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

function resolveTarget(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (!clean) return null;
  const rel = decodeURIComponent(clean.replace(/^\//, ''));
  const base = path.join(ROOT, rel);
  if (clean.endsWith('/')) return path.join(base, 'index.html');
  if (path.extname(base)) return base;
  if (fs.existsSync(base + '.html')) return base + '.html';
  return path.join(base, 'index.html');
}

function idsIn(html) {
  return new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
}

const pages = walk(ROOT);
const pageIds = new Map(pages.map((file) => [file, idsIn(fs.readFileSync(file, 'utf8'))]));
const errors = [];
const warnings = [];
const titles = new Map();
const descriptions = new Map();

for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const is404 = rel === '404.html';

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const description = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  const h1s = [...html.matchAll(/<h1[\s>]/g)].length;

  if (!title) errors.push(`${rel}: missing title`);
  else {
    if (title.length > 70) warnings.push(`${rel}: title is ${title.length} chars`);
    if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`);
    else titles.set(title, rel);
  }

  if (!description) errors.push(`${rel}: missing meta description`);
  else {
    if (description.length > 165) warnings.push(`${rel}: description is ${description.length} chars`);
    if (descriptions.has(description)) errors.push(`${rel}: duplicate description with ${descriptions.get(description)}`);
    else descriptions.set(description, rel);
  }

  if (h1s !== 1) warnings.push(`${rel}: ${h1s} h1 elements`);
  if (!/<html lang="en-AU">/.test(html)) errors.push(`${rel}: missing lang="en-AU"`);

  if (!is404) {
    const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    const expectedPath = rel === 'index.html' ? '/' : `/${rel.replace(/index\.html$/, '')}`;
    const expected = SITE + expectedPath;
    if (canonical !== expected) errors.push(`${rel}: canonical ${canonical || '(missing)'} should be ${expected}`);

    if (!html.includes('G-3ENWPW4HBF')) errors.push(`${rel}: missing GA4 measurement ID`);
    if (!html.includes('googletagmanager.com/gtag/js?id=')) errors.push(`${rel}: missing GA4 head snippet`);
    if (rel === 'review/index.html') {
      if (!html.includes('<meta name="robots" content="noindex, follow">')) {
        errors.push('review: must be noindex, follow');
      }
      if (!html.includes('search.google.com/local/writereview?placeid=ChIJYzpO8W-XMioRBacY5JhlEwQ')) {
        errors.push('review: missing official Google review link');
      }
    }
    if (rel === 'index.html') {
      if (!html.includes('data-project-matrix')) {
        errors.push('homepage: missing Colorbond colour matrix');
      }
      if (!html.includes('data-project-colour="domain"')) {
        errors.push('homepage: missing Domain colour card');
      }
      if (!html.includes('Domain &middot; Ellenbrook')) {
        errors.push('homepage: Domain card must show colour and suburb');
      }
    }
    if (rel === 'blog/index.html' && !html.includes('class="post-colour">Domain')) {
      errors.push('blog index: missing colour badge for the Ellenbrook post');
    }
    if (rel === 'blog/ellenbrook-colorbond-fence-stairs-domain/index.html') {
      if (/\b(retirement|village)\b/i.test(html)) {
        errors.push('ellenbrook: must not mention a retirement village');
      }
      if (!html.includes('og:image:alt" content="Colorbond Domain fence stepping up beside a stairway in Ellenbrook"')) {
        errors.push('ellenbrook: missing descriptive og:image:alt');
      }
    }
    if (!/src="\/?script\.js"/.test(html)) errors.push(`${rel}: missing script.js`);
  }

  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(match[1]);
    } catch (error) {
      errors.push(`${rel}: invalid JSON-LD (${error.message})`);
    }
  }

  const allIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = allIds.filter((id, index) => allIds.indexOf(id) !== index);
  if (duplicates.length) errors.push(`${rel}: duplicate ids ${[...new Set(duplicates)].join(', ')}`);

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(url)) continue;
    if (url === '' || url === '#') continue;

    const target = url.startsWith('#') ? file : resolveTarget(url);
    if (!target || !fs.existsSync(target)) {
      errors.push(`${rel}: broken link ${url}`);
      continue;
    }

    const hash = url.includes('#') ? url.split('#')[1] : '';
    if (hash && pageIds.has(target) && !pageIds.get(target).has(hash)) {
      errors.push(`${rel}: missing anchor ${url}`);
    }
  }
}

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
if (sitemap.includes('/review/')) errors.push('sitemap: review page must not be included');
for (const match of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const loc = match[1];
  if (!loc.startsWith(SITE)) {
    errors.push(`sitemap: unexpected origin ${loc}`);
    continue;
  }
  const target = resolveTarget(loc.slice(SITE.length));
  if (!target || !fs.existsSync(target)) errors.push(`sitemap: missing page ${loc}`);
}

const pageCount = sitemap.match(/<url>/g)?.length || 0;
console.log(`Checked ${pages.length} HTML files and ${pageCount} sitemap URLs.`);
for (const warning of warnings) console.log('WARN', warning);
for (const error of errors) console.log('ERROR', error);
if (!warnings.length && !errors.length) console.log('No issues found.');
process.exitCode = errors.length ? 1 : 0;
