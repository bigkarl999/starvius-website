import { contact, origin } from './data/site.mjs';
import { servicePath, services } from './data/services.mjs';
import { projectPath } from './data/work.mjs';

export function escape(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ],
  );
}

const shapes = {
  spark: '<path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M5.3 18.7 18.7 5.3"/>',
  browser:
    '<rect x="2.7" y="4.2" width="18.6" height="15.6" rx="2"/><path d="M3 9h18M6.2 6.7h.1m2.3 0h.1"/>',
  stock:
    '<path d="m3 7 9-4.5L21 7l-9 4.8L3 7Zm0 0v10l9 4.5 9-4.5V7m-9 4.8v9.7M7.5 4.8l9 4.9"/>',
  connect:
    '<rect x="2.5" y="2.5" width="6.5" height="6.5" rx="1.6"/><rect x="15" y="15" width="6.5" height="6.5" rx="1.6"/><path d="M6 9v5a4 4 0 0 0 4 4h5m3-3v-5a4 4 0 0 0-4-4H9"/>',
  search: '<circle cx="10.7" cy="10.7" r="6.9"/><path d="m16 16 5 5"/>',
  support:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.5 3.5m5.8 5.8 3.5 3.5m0-12.8-3.5 3.5m-5.8 5.8-3.5 3.5"/>',
  chat: '<path d="M4 4.5h16v12H9l-5 4v-16Z"/><path d="M8 9h8m-8 3.5h5"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.3" ry="9"/><path d="M3 12h18"/>',
  menu: '<path d="M3 8h18M3 16h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  plus: '<path d="M4 12h16"/><path class="plus-upright" d="M12 4v16"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7L21 6"/>',
  phone:
    '<path d="M6 3h3l1.4 4.6-2 1.6c1.2 2.8 3.5 5.1 6.3 6.3l1.7-2 4.6 1.5v3a2.5 2.5 0 0 1-2.8 2.5A17.3 17.3 0 0 1 3.5 5.8 2.5 2.5 0 0 1 6 3Z"/>',
  pin: '<path d="M19.3 10c0 5.1-7.3 11-7.3 11s-7.3-5.9-7.3-11a7.3 7.3 0 1 1 14.6 0Z"/><circle cx="12" cy="10" r="2.4"/>',
};

export function icon(name, size = 22) {
  if (!shapes[name]) throw new Error('Unknown icon ' + name);
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
}
export const eyebrow = (text) =>
  `<p class="eyebrow"><span aria-hidden="true"></span>${escape(text)}</p>`;
export const button = (label, href, variant = 'primary') =>
  `<a class="button button-${variant}" href="${escape(href)}">${escape(label)}</a>`;
export const textLink = (label, href) =>
  `<a class="text-link" href="${escape(href)}">${escape(label)}</a>`;
const logo =
  '<img class="wordmark" src="/media/starvius-wordmark.png" alt="Starvius" width="486" height="93">';

function header(currentPath) {
  const links = [
    ['/services', 'Services'],
    ['/work', 'Our work'],
    ['/about-us', 'About'],
  ];
  const active = (path) => (currentPath === path ? ' aria-current="page"' : '');
  const navigation = links
    .map(([path, name]) => `<a href="${path}"${active(path)}>${name}</a>`)
    .join('');
  return `<a class="skip" href="#main">Skip to content</a>
    <header class="site-header"><div class="wrap nav-row">
      <a class="logo-link" href="/" aria-label="Starvius home">${logo}</a>
      <nav aria-label="Main" class="main-nav desktop-nav">${navigation}</nav>
      <a class="nav-chat" href="/contact"${active('/contact')}>${icon('chat', 17)}<span>Let’s talk</span></a>
      <details class="mobile-menu"><summary class="menu-toggle" aria-label="Main menu" aria-controls="mobile-nav">${icon('menu')}${icon('close')}</summary>
        <nav aria-label="Main" id="mobile-nav" class="main-nav">${navigation}</nav></details>
    </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="wrap"><div class="footer-grid">
    <div class="footer-brand"><a class="logo-link" href="/" aria-label="Starvius home">${logo}</a><p>Business technology consultancy<br>South Yorkshire, UK</p></div>
    <div><h2>Explore</h2><a href="/services">Our services</a><a href="/work">Our work</a><a href="/about-us">About Starvius</a><a href="/south-yorkshire">South Yorkshire</a></div>
    <div><h2>Get in touch</h2><a href="mailto:${contact.email}">${contact.email}</a><a href="tel:${contact.tel}">${contact.phone}</a><a href="/contact">Book a free consultation</a></div>
    <div><h2>Follow</h2><a href="${contact.instagram}">Instagram</a><a href="${contact.facebook}">Facebook</a></div>
    </div><div class="footer-base"><span>© ${new Date().getUTCFullYear()} Starvius</span><div><a href="/privacy-policy">Privacy policy</a><a href="/terms-of-service">Terms of service</a></div></div></div></footer>`;
}

export function invite() {
  return `<section class="invitation"><div class="wrap invite-inner"><div>${eyebrow('Get in touch')}<h2>What’s on <em>your mind?</em></h2>
      <p>A new idea, a job that takes ages, a system you’ve outgrown. Tell us where you’d like to start.</p></div>
      <div class="invite-actions">${button('Let’s have a chat', '/contact', 'dark')}${textLink(contact.email, 'mailto:' + contact.email)}</div></div></section>`;
}

export function crumbs(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${items.map(([name, url]) => `<li>${url ? `<a href="${escape(url)}">${escape(name)}</a>` : `<span aria-current="page">${escape(name)}</span>`}</li>`).join('')}</ol></nav>`;
}

export function projectImage(project, eager = false) {
  return `<img src="/media/${project.image}-700.webp" srcset="/media/${project.image}-700.webp 700w, /media/${project.image}-1280.webp 1280w" sizes="${eager ? '(min-width: 1180px) 1120px, 94vw' : '(min-width: 1250px) 565px, (min-width: 760px) 46vw, 90vw'}" width="1280" height="799" alt="${escape(project.alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}

export function projectCard(project) {
  return `<a class="project-card" href="${projectPath(project)}">
    <div class="work-mat mat-${project.image}"><div class="browser-frame"><span class="browser-chrome" aria-hidden="true"><i></i><i></i><i></i></span>${projectImage(project)}</div></div>
    <p class="project-sector">${escape(project.sector)}</p><h3>${escape(project.name)}</h3><p>${escape(project.caption)}</p></a>`;
}

export function serviceLinks() {
  return `<div class="service-list">${services.map((service) => `<a class="service-row" href="${servicePath(service)}"><span class="line-icon">${icon(service.icon)}</span><div><h3>${escape(service.name)}</h3><p>${escape(service.summary)}</p></div></a>`).join('')}</div>`;
}

export function questions(entries) {
  return `<div class="questions">${entries.map(([q, a]) => `<details><summary>${escape(q)}${icon('plus', 18)}</summary><p>${escape(a)}</p></details>`).join('')}</div>`;
}

export function pageHead({ section, heading, intro, trail = [], extra = '' }) {
  return `<div class="page-lead"><div class="wrap">${crumbs(trail)}<div class="lead-content">${eyebrow(section)}<h1>${heading}</h1><p class="lede">${escape(intro)}</p>${extra}</div></div></div>`;
}

export function layout(page) {
  const title = page.path === '/' ? page.title : page.title + ' | Starvius';
  const url = origin + page.path;
  const share = origin + '/media/starvius-sculpture-share.jpg';
  const org = {
    '@type': 'Organization',
    '@id': origin + '/#organisation',
    name: 'Starvius',
    url: origin,
    logo: origin + '/media/starvius-wordmark.png',
    email: contact.email,
    telephone: contact.tel,
    sameAs: [contact.instagram, contact.facebook],
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
  };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebSite',
        '@id': origin + '/#website',
        url: origin,
        name: 'Starvius',
        publisher: { '@id': org['@id'] },
      },
      {
        '@type': page.kind || 'WebPage',
        '@id': url + '#page',
        url,
        name: title,
        description: page.description,
        isPartOf: { '@id': origin + '/#website' },
        inLanguage: 'en-GB',
      },
      ...(page.schema || []),
    ],
  };
  return `<!doctype html>
<html lang="en-GB"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${escape(url)}">`}
<meta name="theme-color" content="#04141d"><meta name="google-site-verification" content="D0cqwgHG-3umyn_d-mD8UcLyWo8ev3U-TVAUAE3xigw">
<meta property="og:type" content="website"><meta property="og:locale" content="en_GB"><meta property="og:site_name" content="Starvius">
<meta property="og:url" content="${escape(url)}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(page.description)}">
<meta property="og:image" content="${share}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A turquoise and ivory ribbon sculpture by Starvius">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(page.description)}"><meta name="twitter:image" content="${share}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/fonts/dm-sans-variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css"><script type="module" src="/site.js"></script>
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
</head><body>${header(page.path)}<main id="main" tabindex="-1">${page.body}</main>${footer()}</body></html>`;
}
