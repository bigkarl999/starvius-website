import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { websitePages } from '../src/routes.mjs';
import { contact } from '../src/data/site.mjs';
import { build } from '../scripts/build.mjs';
import { previewServer } from '../scripts/preview.mjs';

let browser, server, base, temp;
const pages = websitePages();
before(async () => {
  temp = await mkdtemp(join(tmpdir(), 'starvius-browser-'));
  const output = join(temp, 'site');
  await build(output);
  server = previewServer(output);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  base = 'http://127.0.0.1:' + address.port;
  browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
});
after(async () => {
  await browser?.close();
  if (server) await new Promise((done) => server.close(done));
  if (temp) await rm(temp, { recursive: true, force: true });
});

async function isolatedPage(options = {}) {
  const page = await browser.newPage(options);
  // Keep browser tests isolated from the real enquiry inbox and all third-party sites.
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === base
      ? route.continue()
      : route.abort(),
  );
  return page;
}

test('every page fits phone, tablet, laptop, desktop and ultrawide viewports without horizontal scrolling or application errors', async () => {
  const page = await isolatedPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (entry) => {
    if (entry.type() === 'error') errors.push(entry.text());
  });
  try {
    for (const width of [320, 390, 768, 1024, 1440, 2560]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of pages) {
        await page.goto(base + route.path);
        const result = await page.evaluate(async () => {
          await document.fonts.ready;
          return {
            width: window.innerWidth,
            content: document.documentElement.scrollWidth,
          };
        });
        assert.ok(
          result.content <= result.width,
          route.path +
            ' overflows at ' +
            width +
            'px: ' +
            JSON.stringify(result),
        );
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test('axe WCAG A/AA rules pass on all pages at narrow and desktop widths', async () => {
  const page = await isolatedPage({ reducedMotion: 'reduce' });
  try {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of pages) {
        await page.goto(base + route.path);
        await page.addScriptTag({ content: axe.source });
        const violations = await page.evaluate(async () => {
          const checker = /** @type {typeof import('axe-core')} */ (
            Reflect.get(window, 'axe')
          );
          const result = await checker.run(document, {
            runOnly: {
              type: 'tag',
              values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
            },
          });
          return result.violations.map((v) => ({
            id: v.id,
            nodes: v.nodes.map((n) => n.target),
          }));
        });
        assert.deepEqual(
          violations,
          [],
          route.path + ' at ' + width + 'px: ' + JSON.stringify(violations),
        );
      }
    }
  } finally {
    await page.close();
  }
});

test('keyboard users can open and dismiss the mobile menu, use the finder and reach a prefilled enquiry', async () => {
  const page = await isolatedPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  try {
    await page.goto(base);
    await page.keyboard.press('Tab');
    assert.equal(
      await page.evaluate(() => document.activeElement.textContent),
      'Skip to content',
    );
    const menu = page.locator('summary[aria-label="Main menu"]');
    await menu.focus();
    await page.keyboard.press('Enter');
    assert.equal(
      await page
        .getByRole('navigation', { name: 'Main', exact: true })
        .isVisible(),
      true,
    );
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.mobile-menu[open]').count(), 0);
    assert.equal(
      await menu.evaluate((el) => el === document.activeElement),
      true,
    );
    const stock = page.getByText('Get a handle on stock', { exact: true });
    await stock.click();
    assert.equal(await page.locator('.finder-item[open]').count(), 1);
    await page
      .getByRole('link', { name: 'Stock, tills & business systems' })
      .click();
    await page.getByRole('link', { name: 'Talk to us about this' }).click();
    assert.equal(
      await page.locator('#service').inputValue(),
      'business-systems',
    );
    assert.equal(await page.locator('#service').isVisible(), true);
  } finally {
    await page.close();
  }
});

test('the example till sells eight packs, blocks a ninth sale and resets', async () => {
  const page = await isolatedPage();
  try {
    await page.goto(base + '/retail-grocery-pos-stock-management-uk');
    const sell = page.getByRole('button', { name: 'Sell a pack' });
    for (let i = 0; i < 8; i++) await sell.click();
    assert.equal(await sell.isDisabled(), true);
    assert.equal(await page.locator('[data-stock]').innerText(), '0');
    assert.equal(await page.locator('[data-total]').innerText(), '£48.00');
    await page.getByRole('button', { name: 'Reset demo' }).click();
    assert.equal(await sell.isEnabled(), true);
    assert.equal(await page.locator('[data-total]').innerText(), '£0.00');
  } finally {
    await page.close();
  }
});

test('enquiry validation, failure, rate limit, network failure and success use a mocked Formspree endpoint', async () => {
  const page = await isolatedPage();
  try {
    const replies = [422, 429, 0, 200];
    const payloads = [];
    await page.route(contact.endpoint, async (route) => {
      payloads.push(route.request().postDataJSON());
      const code = replies.shift();
      if (!code) return route.abort();
      return route.fulfill({
        status: code,
        contentType: 'application/json',
        body: JSON.stringify({ ok: code === 200 }),
      });
    });
    await page.goto(base + '/contact');
    const submit = page.getByRole('button', { name: 'Send my message' });
    await submit.click();
    assert.equal(payloads.length, 0);
    await page.getByLabel('Your name').fill('QA Example');
    await page.getByLabel('Email address').fill('example@example.test');
    await page
      .getByLabel('What would you like a hand with?')
      .fill('A local, intercepted form test.');
    await page.getByRole('checkbox').check();
    for (const expected of [
      'couldn’t be sent',
      'several attempts',
      'couldn’t confirm delivery',
      'has been sent',
    ]) {
      await submit.click();
      await page.getByRole('status').filter({ hasText: expected }).waitFor();
      if (expected !== 'has been sent')
        assert.equal(
          await page.getByLabel('Your name').inputValue(),
          'QA Example',
        );
    }
    assert.equal(payloads.length, 4);
    assert.equal(
      payloads[0]._subject,
      'New Contact Form Submission from Starvius',
    );
    assert.equal(await page.getByLabel('Your name').inputValue(), '');
  } finally {
    await page.close();
  }
});

test('the mobile site, project links, form action and service finder work without JavaScript', async () => {
  const page = await isolatedPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 700 },
  });
  try {
    await page.goto(base);
    const menu = page.locator('.mobile-menu summary');
    await menu.click();
    assert.equal(
      await page
        .getByRole('navigation', { name: 'Main', exact: true })
        .isVisible(),
      true,
    );
    await menu.click();
    await page.getByText('Cut down on admin', { exact: true }).click();
    await page.getByRole('link', { name: 'Automation & integrations' }).click();
    await page.getByRole('link', { name: 'Talk to us about this' }).click();
    assert.equal(
      await page.locator('form').getAttribute('action'),
      contact.endpoint,
    );
  } finally {
    await page.close();
  }
});
