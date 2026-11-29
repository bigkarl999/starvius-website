import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  rename,
  rm,
  writeFile,
} from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  websitePages,
  redirects,
  routeFamilies,
  notFound,
} from '../src/routes.mjs';
import { origin } from '../src/data/site.mjs';
import { escape, layout } from '../src/ui.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const output = join(root, 'dist');
const serverHeaders =
  'X-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin';
export const securityHeaders = Object.fromEntries(
  serverHeaders.split('\n').map((line) => line.split(': ')),
);

const redirectShell = (target) =>
  `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Page moved | Starvius</title><meta name="robots" content="noindex, follow"><link rel="canonical" href="${origin + target}"><meta http-equiv="refresh" content="0; url=${target}"></head><body><a href="${target}">Continue to Starvius</a></body></html>`;

function apacheConfig() {
  const lines = [
    'Options -Indexes -MultiViews',
    'DirectoryIndex index.html',
    'DirectorySlash Off',
    'ErrorDocument 404 /404.html',
    'RewriteEngine On',
    'RewriteOptions AllowNoSlash',
    'RewriteCond %{HTTP_HOST} ^www\\.starvius\\.co\\.uk$ [NC]',
    'RewriteRule ^ https://starvius.co.uk%{REQUEST_URI} [R=301,L,NE]',
    ...Object.entries(redirects).map(
      ([from, to]) => `RewriteRule ^${from.slice(1)}/?$ ${to} [R=301,L]`,
    ),
    ...Object.entries(routeFamilies).map(
      ([from, to]) => `RewriteRule ^${from.slice(1)}(?:/.*)?$ ${to} [R=301,L]`,
    ),
    'RewriteCond %{THE_REQUEST} \\s/+([^/?\\s][^?\\s]*?)/+[?\\s]',
    'RewriteRule ^ /%1 [R=301,L,NE]',
    'RewriteCond %{REQUEST_FILENAME}/index.html -f',
    'RewriteRule ^(.+?)/?$ $1/index.html [END]',
    '<IfModule mod_headers.c>',
    ...Object.entries(securityHeaders).map(
      ([k, v]) => `Header always set ${k} "${v}"`,
    ),
    'Header always set X-Frame-Options "SAMEORIGIN"',
    '</IfModule>',
    '<IfModule mod_deflate.c>',
    'AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/xml image/svg+xml',
    '</IfModule>',
    '<IfModule mod_expires.c>',
    'ExpiresActive On',
    'ExpiresByType image/webp "access plus 7 days"',
    'ExpiresByType font/woff2 "access plus 30 days"',
    '</IfModule>',
  ];
  return lines.join('\n') + '\n';
}

export async function build(destination = output) {
  const pages = websitePages();
  const parent = dirname(destination);
  await mkdir(parent, { recursive: true });
  const staging = await mkdtemp(join(parent, '.starvius-build-'));
  try {
    await cp(join(root, 'public'), staging, { recursive: true });
    for (const page of pages) {
      const folder = join(staging, page.path);
      await mkdir(folder, { recursive: true });
      await writeFile(join(folder, 'index.html'), layout(page));
    }
    await writeFile(join(staging, '404.html'), layout(notFound));
    for (const [from, to] of Object.entries({
      ...redirects,
      ...routeFamilies,
    })) {
      const folder = join(staging, from);
      await mkdir(folder, { recursive: true });
      await writeFile(join(folder, 'index.html'), redirectShell(to));
    }
    const urls = pages
      .map((p) => `  <url><loc>${escape(origin + p.path)}</loc></url>`)
      .join('\n');
    await writeFile(
      join(staging, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );
    await writeFile(
      join(staging, 'robots.txt'),
      'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n',
    );
    await writeFile(join(staging, '.htaccess'), apacheConfig());
    // Read back a generated entry point before replacing the previous output.
    await readFile(join(staging, 'index.html'));
    await rm(destination, { recursive: true, force: true });
    await rename(staging, destination);
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
  return pages.length;
}

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  console.log(`Built ${await build()} pages, redirects, sitemap and 404 page.`);
}
