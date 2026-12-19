import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, '.ssr');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

function inject(file, url) {
  const htmlPath = path.join(dist, file);
  let html = fs.readFileSync(htmlPath, 'utf8');
  if (!html.includes('<!--app-head-->') || !html.includes('<!--app-html-->')) {
    throw new Error(`Missing injection markers in ${file}`);
  }
  const { html: appHtml, head } = render(url);
  html = html.replace('<!--app-head-->', head).replace('<!--app-html-->', appHtml);
  fs.writeFileSync(htmlPath, html);
  console.log(`Prerendered ${file} (${appHtml.length} bytes HTML)`);
}

inject('index.html', '/');
inject('book/index.html', '/book/');

// 404 page built from the home shell (styles only, no hydration script)
const homeHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const notFoundHtml = homeHtml
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found | Celusa</title>')
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="This chair is empty. Return to Celusa." />')
  .replace(/<meta name="robots"[^>]*>/g, '')
  .replace(/<link rel="canonical"[^>]*>/g, '')
  .replace(/<meta name="robots" content="noindex,follow" \/>/g, '')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
  .replace(/<script type="module"[^>]*><\/script>/g, '')
  .replace(/<link rel="modulepreload"[^>]*>/g, '')
  .replace(/<div id="root">[\s\S]*?<\/div>\s*<noscript>/, `<div id="root"><div class="page-404">
  <div class="page-404__glow" aria-hidden="true"></div>
  <div class="page-404__inner">
    <a class="page-404__brand" href="/" aria-label="Celusa — home">CELUSA <span aria-hidden="true">✦</span></a>
    <p class="eyebrow">(404) — Wrong door</p>
    <h1 class="page-404__title">This chair is <em>empty.</em></h1>
    <p class="page-404__copy">The page you’re looking for has left the building. Let’s get you back to a seat that’s waiting.</p>
    <div class="page-404__actions">
      <a class="btn btn--saffron" href="/"><span class="btn__label">Back to the house</span><span class="btn__coin" aria-hidden="true">↗</span></a>
      <a class="btn btn--porcelain" href="/book/"><span class="btn__label">Reserve your chair</span><span class="btn__coin" aria-hidden="true">↗</span></a>
    </div>
    <p class="page-404__foot">The art of arriving.</p>
  </div>
</div></div>
<noscript>`);
fs.writeFileSync(path.join(dist, '404.html'), notFoundHtml);
console.log('Generated 404.html');

// Basic post-build checks
for (const file of ['index.html', 'book/index.html', '404.html']) {
  const p = path.join(dist, file);
  if (!fs.existsSync(p)) throw new Error(`Build output missing: ${file}`);
}
const homeOut = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!homeOut.includes('application/ld+json') || !homeOut.includes('The art of')) {
  throw new Error('Home prerender check failed');
}
console.log('Prerender verification passed.');
