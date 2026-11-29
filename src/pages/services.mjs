import { services, servicePath, retailPath } from '../data/services.mjs';
import { faqs } from '../data/site.mjs';
import {
  button,
  crumbs,
  escape,
  eyebrow,
  icon,
  invite,
  pageHead,
  questions,
  serviceLinks,
  textLink,
} from '../ui.mjs';

export function serviceIndex() {
  return (
    pageHead({
      section: 'Our services',
      heading: 'Where can we <em>help?</em>',
      intro:
        'You can come to us with a website brief, a messy stock list or a job you wish took half the time. Here’s the work we do.',
      trail: [['Services']],
    }) +
    `<section class="section-space"><div class="wrap split-layout"><div class="section-intro">${eyebrow('Explore our services')}<h2>What we <em>do.</em></h2><p>We’ll look at the tools you already use and explain what’s worth keeping before you spend money on anything new.</p></div>${serviceLinks()}</div></section>
    <section class="retail-band"><div class="wrap band-inner"><div>${eyebrow('In the shop')}<h2>Running a <em>retail business?</em></h2><p>Look at how the till, stockroom and online shop can work together.</p></div>${button('Explore retail systems', retailPath, 'dark')}</div></section>
    <section class="section-space"><div class="wrap split-layout"><div class="section-intro">${eyebrow('Before you get in touch')}<h2>A few <em>questions.</em></h2></div>${questions(faqs)}</div></section>${invite()}`
  );
}

export function serviceDetail(service) {
  const related = services.find((item) => item.id === service.related);
  return `<div class="page-lead"><div class="wrap">${crumbs([['Services', '/services'], [service.name]])}
      <div class="service-lead"><div>${eyebrow(service.name)}<h1>${escape(service.title)}</h1><p class="lede">${escape(service.intro)}</p>
      <div class="actions">${button('Talk to us about this', '/contact?service=' + service.id)}</div></div>
      <div class="service-symbol" aria-hidden="true">${icon(service.icon, 110)}</div></div></div></div>
    <section class="section-space"><div class="wrap split-layout"><div class="section-intro">${eyebrow('What’s involved')}<h2>How we <em>can help.</em></h2></div><dl class="detail-list">${service.includes.map(([name, detail]) => `<div><dt>${escape(name)}</dt><dd>${escape(detail)}</dd></div>`).join('')}</dl></div></section>
    <section class="example-band"><div class="wrap split-layout"><div>${eyebrow('An example')}<h2>${escape(service.question)}</h2></div>
      <div class="example-copy"><p>${escape(service.example)}</p>${service.id === 'business-systems' ? textLink('Explore retail and grocery systems', retailPath) : textLink('Related service: ' + related.name, servicePath(related))}</div></div></section>${invite()}`;
}

export function retail() {
  return (
    pageHead({
      section: 'Retail & grocery',
      heading: 'From the till to <em>the stockroom.</em>',
      intro:
        'When the shop gets busy, your team needs to know what’s in stock and what to reorder. We set up tills, product catalogues and inventory tools around the way your shop works.',
      trail: [['Services', '/services'], ['Retail systems']],
      extra:
        '<div class="actions">' +
        button('Talk about your shop', '/contact?service=retail') +
        '</div>',
    }) +
    `<section class="section-space"><div class="wrap split-layout"><div class="section-intro">${eyebrow('A small till demo')}<h2>Try a sale <em>for yourself.</em></h2><p>In this example, recording a sale also changes the stock count and takings. An extra sale after the last pack is gone is blocked.</p></div>
      <div class="till-demo" data-till><div class="till-label"><span>${icon('stock', 20)} Example till</span><span>Demo data</span></div><h3>House coffee <small>250 g pack</small></h3><dl class="till-figures"><div><dt>On the shelf</dt><dd data-stock>8</dd></div><div><dt>Takings</dt><dd data-total>£0.00</dd></div></dl>
      <div class="till-actions" hidden><button type="button" class="button button-dark" data-sell>Sell a pack · £6</button><button type="button" class="link-button" data-reset>Reset demo</button></div><p role="status" class="till-status" data-till-status></p><noscript><p>In this example, selling one pack leaves seven on the shelf and adds £6 to takings.</p></noscript></div></div></section>
      <section class="work-section section-space"><div class="wrap split-layout"><div class="section-intro">${eyebrow('Setting up your shop')}<h2>What goes into <em>the setup?</em></h2></div><dl class="detail-list">
      <div><dt>Your catalogue</dt><dd>We review your current stock list, tidy duplicates and agree product names, barcodes and prices before import.</dd></div>
      <div><dt>Tills and locations</dt><dd>We look at your hardware, staff permissions and how deliveries, returns and transfers should change stock at each branch.</dd></div>
      <div><dt>Selling online</dt><dd>If you also take orders online, we can look at catalogue synchronisation and the rules for collection and delivery.</dd></div>
      <div><dt>The handover</dt><dd>Your team practises a sale, a refund and a stock adjustment, then learns where to look when the figures don’t add up.</dd></div></dl></div></section>${invite()}`
  );
}
