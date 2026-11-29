import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { mkdtemp, mkdir, readFile, rm, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { tmpdir } from 'node:os';
import { once } from 'node:events';
import { build } from '../scripts/build.mjs';
import { previewServer } from '../scripts/preview.mjs';
import { websitePages, redirects, redirectFor } from '../src/routes.mjs';
import { contact, origin } from '../src/data/site.mjs';
import { services, startingPoints } from '../src/data/services.mjs';
import { projects, projectPath } from '../src/data/work.mjs';

const pages = websitePages();
const paths = new Set(pages.map((p) => p.path));
const rendered = new Map();
let temp, directory, server, base;

before(async () => {
  temp = await mkdtemp(join(tmpdir(), 'starvius-test-'));
  directory = join(temp, 'site');
  await mkdir(directory);
  await build(directory);
  for (const path of paths)
    rendered.set(
      path,
      await readFile(join(directory, path, 'index.html'), 'utf8'),
    );
  server = previewServer(directory);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  base = 'http://127.0.0.1:' + address.port;
});
after(async () => {
  if (server) await new Promise((done) => server.close(done));
  if (temp) await rm(temp, { recursive: true, force: true });
});

test('each public page is pre-rendered with a distinct title, description, canonical and valid schema', () => {
  const titles = new Set(),
    descriptions = new Set();
  for (const [path, html] of rendered) {
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, path);
    assert.ok(html.includes('<html lang="en-GB">'));
    assert.ok(
      html.includes('<link rel="canonical" href="' + origin + path + '">'),
      path,
    );
    titles.add(html.match(/<title>(.*?)<\/title>/s)[1]);
    descriptions.add(
      html.match(/<meta name="description" content="([^"]+)"/)[1],
    );
    const schema = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
    );
    assert.ok(schema['@graph'].some((item) => item.url === origin + path));
    assert.ok(
      html.includes('name="twitter:card"') &&
        html.includes('property="og:image"'),
    );
  }
  assert.equal(titles.size, paths.size);
  assert.equal(descriptions.size, paths.size);
});

test('all internal navigation, citations to page sections, images, responsive variants and fonts resolve', async () => {
  for (const [path, html] of rendered) {
    const links = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(
      (m) => m[1],
    );
    for (const srcset of html.matchAll(/srcset="([^"]+)"/g))
      links.push(...srcset[1].split(',').map((s) => s.trim().split(' ')[0]));
    for (const href of links) {
      if (!/^[#/]/.test(href)) continue;
      const url = new URL(href, origin + path);
      if (extname(url.pathname)) {
        assert.ok(
          (await stat(join(directory, url.pathname))).isFile(),
          path + ' => ' + href,
        );
      } else {
        assert.ok(paths.has(url.pathname), path + ' => ' + href);
        if (url.hash)
          assert.ok(
            rendered
              .get(url.pathname)
              .includes('id="' + url.hash.slice(1) + '"'),
            path + ' => ' + href,
          );
      }
    }
  }
  const css = await readFile(join(directory, 'site.css'), 'utf8');
  for (const match of css.matchAll(/url\("(\/fonts\/[^"]+)"\)/g))
    assert.ok((await stat(join(directory, match[1]))).isFile());
});

test('the sitemap lists every canonical page, and the published hostname is retained', async () => {
  const sitemap = await readFile(join(directory, 'sitemap.xml'), 'utf8');
  const entries = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  assert.deepEqual(
    entries.sort(),
    [...paths].map((path) => origin + path).sort(),
  );
  assert.ok(
    (await readFile(join(directory, 'robots.txt'), 'utf8')).includes(
      origin + '/sitemap.xml',
    ),
  );
});

test('the four original local URLs, former blog and sample projects give permanent redirects', async () => {
  const oldPaths = {
    ...redirects,
    '/blog/old-article': '/',
    '/project/sample': '/work',
  };
  const hostRules = await readFile(join(directory, '.htaccess'), 'utf8');
  assert.match(hostRules, /^DirectorySlash Off$/m);
  assert.match(hostRules, /^RewriteOptions AllowNoSlash$/m);
  for (const [from, to] of Object.entries(oldPaths)) {
    assert.equal(redirectFor(from + '/'), to);
    const res = await fetch(base + from + '?ref=test', { redirect: 'manual' });
    assert.equal(res.status, 301, from);
    assert.equal(res.headers.get('location'), to + '?ref=test');
    assert.ok(hostRules.includes('^' + from.slice(1).split('/')[0]), from);
  }
  assert.equal(redirectFor('/projects-extra'), null);
});

test('all content routes return HTML and an unknown path returns the real 404', async () => {
  for (const path of paths) {
    const res = await fetch(base + path);
    assert.equal(res.status, 200, path);
    assert.match(res.headers.get('content-type'), /text\/html/);
  }
  const missing = await fetch(base + '/unavailable-page');
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /name="robots" content="noindex/);
});

test('enquiries retain the existing Formspree contract and a non-JavaScript route', () => {
  const page = rendered.get('/contact');
  assert.ok(page.includes('action="' + contact.endpoint + '" method="post"'));
  for (const key of [
    'name',
    'email',
    'message',
    'phone',
    'consent',
    '_subject',
  ])
    assert.ok(page.includes('name="' + key + '"'));
  assert.match(page, /name="email"[^>]*required/);
  assert.doesNotMatch(page, /name="phone"[^>]*required/);
  assert.match(page, /name="consent"[^>]*required/);
  for (const s of services) assert.ok(page.includes('value="' + s.id + '"'));
});

test('the service finder and case studies resolve using their published subjects', () => {
  for (const choice of startingPoints)
    assert.ok(services.some((s) => s.id === choice.service));
  const home = rendered.get('/');
  for (const id of ['services', 'portfolio', 'why-us'])
    assert.ok(home.includes('id="' + id + '"'));
  for (const project of projects)
    assert.ok(
      rendered.get(projectPath(project)).includes('href="' + project.url + '"'),
    );
});
