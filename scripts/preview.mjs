import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build, output, securityHeaders } from './build.mjs';
import { redirectFor } from '../src/routes.mjs';

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
};

export function previewServer(directory = output) {
  return createServer(async (request, response) => {
    for (const [key, value] of Object.entries(securityHeaders))
      response.setHeader(key, value);
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    let pathname, query;
    try {
      const url = new URL(request.url, 'http://localhost');
      pathname = decodeURIComponent(url.pathname);
      if (
        !pathname.startsWith('/') ||
        pathname.startsWith('//') ||
        /[\\\p{Cc}]/u.test(pathname)
      ) {
        response.writeHead(400).end();
        return;
      }
      query = url.search;
    } catch {
      response.writeHead(400).end();
      return;
    }
    const destination =
      redirectFor(pathname) ||
      (pathname !== '/' && pathname.endsWith('/')
        ? pathname.replace(/\/+$/, '') || '/'
        : null);
    if (destination) {
      response
        .writeHead(301, { Location: encodeURI(destination) + query })
        .end();
      return;
    }
    const file = extname(pathname) ? pathname : join(pathname, 'index.html');
    const filename = resolve(directory, '.' + file);
    if (
      !filename.startsWith(resolve(directory) + sep) ||
      pathname.split('/').some((part) => part.startsWith('.'))
    ) {
      response.writeHead(404).end();
      return;
    }
    let status = 200;
    let body;
    let type = mime[extname(filename)] || 'application/octet-stream';
    try {
      body = await readFile(filename);
    } catch {
      status = 404;
      body = await readFile(join(directory, '404.html'));
      type = mime['.html'];
    }
    const compress =
      /text\/|application\/xml|image\/svg/.test(type) &&
      /\bgzip\b/.test(request.headers['accept-encoding'] || '');
    const data = compress ? gzipSync(body) : body;
    if (compress) response.setHeader('Content-Encoding', 'gzip');
    response.setHeader('Vary', 'Accept-Encoding');
    response.setHeader(
      'Cache-Control',
      status === 200 && /^(image\/|font\/)/.test(type)
        ? 'public, max-age=604800'
        : 'no-cache',
    );
    response
      .writeHead(status, {
        'Content-Type': type,
        'Content-Length': data.length,
      })
      .end(request.method === 'HEAD' ? undefined : data);
  });
}

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  const args = process.argv.slice(2);
  const flag = (key, fallback) =>
    args.includes(key) ? args[args.indexOf(key) + 1] : fallback;
  const port = Number(flag('--port', process.env.PORT || '3000'));
  const host = flag('--host', process.env.HOST || '0.0.0.0');
  await build();
  previewServer().listen(port, host, () =>
    console.log('Starvius preview listening on port ' + port),
  );
}
