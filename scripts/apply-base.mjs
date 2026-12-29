import fs from 'node:fs';
import path from 'node:path';

const rawBase = (process.env.BASE_PATH || '').trim();
const base = rawBase.replace(/\/+$/, '');
const distDir = path.resolve('dist');

if (!fs.existsSync(distDir)) {
  console.error('dist directory not found');
  process.exit(1);
}

// Always add .nojekyll so GitHub Pages serves _astro/ cleanly
fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

if (!base || base === '/') {
  console.log('BASE_PATH is root; wrote .nojekyll only.');
  process.exit(0);
}

const escapedBase = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const siteUrl = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
let siteOrigin = '';
if (siteUrl) {
  try {
    siteOrigin = new URL(siteUrl).origin;
  } catch {
    siteOrigin = '';
  }
}

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
};

const prefixRootPath = (p) => {
  if (!p.startsWith('/') || p.startsWith('//')) return p;
  if (p === base || p.startsWith(base + '/')) return p;
  return base + p;
};

const rewriteHtml = (content) => {
  let next = content;
  // Rewrite href, src, action attributes starting with single "/"
  next = next.replace(
    /\b(href|src|action)=("|')(\/(?!\/)[^"']*)\2/g,
    (_, attr, quote, val) => `${attr}=${quote}${prefixRootPath(val)}${quote}`,
  );
  // Rewrite srcset items (comma-separated)
  next = next.replace(/\bsrcset=("|')([^"']+)\1/g, (_, quote, val) => {
    const rewritten = val
      .split(',')
      .map((part) => {
        const trimmed = part.trim();
        if (!trimmed) return trimmed;
        const [url, ...rest] = trimmed.split(/\s+/);
        return [prefixRootPath(url), ...rest].join(' ');
      })
      .join(', ');
    return `srcset=${quote}${rewritten}${quote}`;
  });
  // Rewrite CSS url(...) inside inline styles
  next = next.replace(
    /url\(\s*(['"]?)(\/(?!\/)[^)'"]+)\1\s*\)/g,
    (_, quote, val) => `url(${quote}${prefixRootPath(val)}${quote})`,
  );
  // Rewrite embedded JSON / script route & asset paths
  next = next.replace(
    /("|')(\/(?:about|cases|contact|platform|products|service|solutions|logos|image-credits\.txt|cover-[^"']*|screen-[^"']*|p\d+\.webp|home\.webp|hotel\.webp|factory\.webp|rooftop\.webp|group\.webp|workshop\.webp|resort\.webp|residence\.webp|park\.webp|hero\.webp)[^"']*)\1/g,
    (_, quote, val) => `${quote}${prefixRootPath(val)}${quote}`,
  );
  // Fix absolute og:image / canonical URLs if Astro resolved root "/" against origin without base
  if (siteOrigin) {
    const escapedOrigin = siteOrigin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const originRe = new RegExp(
      `\\b(content|href)=("|')${escapedOrigin}(?!${escapedBase}(?:/|$))(/[^"']*)\\2`,
      'g',
    );
    next = next.replace(
      originRe,
      (_, attr, quote, p) => `${attr}=${quote}${siteOrigin}${base}${p}${quote}`,
    );
  }
  return next;
};

const rewriteCss = (content) =>
  content.replace(
    /url\(\s*(['"]?)(\/(?!\/)[^)'"]+)\1\s*\)/g,
    (_, quote, val) => `url(${quote}${prefixRootPath(val)}${quote})`,
  );

const rewriteJs = (content) =>
  content.replace(
    /("|')(\/(?:about|cases|contact|platform|products|service|solutions|logos|image-credits\.txt)[^"'`]*)\1/g,
    (_, quote, val) => `${quote}${prefixRootPath(val)}${quote}`,
  );

let touched = 0;
for (const file of walk(distDir)) {
  const ext = path.extname(file).toLowerCase();
  if (!['.html', '.css', '.js', '.mjs'].includes(ext)) continue;
  const orig = fs.readFileSync(file, 'utf8');
  let next = orig;
  if (ext === '.html') next = rewriteHtml(orig);
  else if (ext === '.css') next = rewriteCss(orig);
  else next = rewriteJs(orig);
  if (next !== orig) {
    fs.writeFileSync(file, next, 'utf8');
    touched++;
  }
}

console.log(`Applied BASE_PATH=${base} across ${touched} files in dist/.`);
