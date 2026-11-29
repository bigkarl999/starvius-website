import { services, servicePath, startingPoints } from '../data/services.mjs';
import { projects } from '../data/work.mjs';
import { steps } from '../data/site.mjs';
import {
  button,
  eyebrow,
  escape,
  icon,
  invite,
  projectCard,
  textLink,
} from '../ui.mjs';

function finder() {
  return `<section class="finder section-space" id="services"><div class="wrap split-layout">
    <div class="section-intro">${eyebrow('How we can help')}<h2>What would you like to make <em>easier?</em></h2>
      <p>Think of a job that takes longer than it should. Pick the one that sounds most like your business.</p>
      ${textLink('See all services', '/services')}</div>
    <div class="finder-list">${startingPoints
      .map((choice, index) => {
        const service = services.find((item) => item.id === choice.service);
        return `<details name="starting-point" class="finder-item" ${index === 0 ? 'open' : ''}>
        <summary><span class="finder-icon">${icon(choice.icon, 23)}</span><span>${escape(choice.label)}</span><span class="finder-plus">${icon('plus', 18)}</span></summary>
        <div class="finder-answer"><p>${escape(choice.text)}</p>${textLink(service.name, servicePath(service))}</div></details>`;
      })
      .join('')}</div></div></section>`;
}

export function home() {
  return `<section class="hero"><div class="wrap hero-layout">
    <div class="hero-copy">${eyebrow('Business technology consultancy')}
      <h1><span>Technology,</span> <span>built around</span> <em>you.</em></h1>
      <p>We build websites, sort out stock systems and help you spend less time on the admin that slows your business down.</p>
      <div class="actions">${button('Let’s have a chat', '/contact')}${textLink('Explore our services', '#services')}</div></div>
    <div class="hero-art" aria-hidden="true"><img width="1280" height="853" src="/media/starvius-sculpture-900.webp" srcset="/media/starvius-sculpture-440.webp 440w, /media/starvius-sculpture-680.webp 680w, /media/starvius-sculpture-900.webp 900w, /media/starvius-sculpture-1280.webp 1280w" sizes="(max-width: 720px) 100vw, (max-width: 1500px) 59vw, 870px" alt="" fetchpriority="high" decoding="async"></div>
    </div><div class="wrap hero-foot"><div>${icon('pin', 16)}<span>South Yorkshire <span class="location-divider">/</span> UK-wide</span></div><div class="hero-foot-links">
      <a href="/services/digital-infrastructure">Websites</a><span aria-hidden="true">/</span><a href="/services/business-systems">Business systems</a><span aria-hidden="true">/</span><a href="/services/automation-ai">Automation</a>
    </div></div></section>
    ${finder()}
    <section class="work-section section-space" id="portfolio"><div class="wrap"><div class="section-top"><div>${eyebrow('Selected work')}<h2>Out in <em>the world.</em></h2></div>${textLink('View our work', '/work')}</div>
      <div class="project-grid">${projects.map(projectCard).join('')}</div></div></section>
    <section class="approach section-space" id="why-us"><div class="wrap split-layout">
      <div class="section-intro">${eyebrow('Working with Starvius')}<h2>It starts with <em>a chat.</em></h2>
      <p>Jaan founded Starvius to help business owners get practical help with technology. Here’s what working together looks like.</p>${textLink('Meet Starvius', '/about-us')}</div>
      <ol class="steps">${steps.map(([label, detail]) => `<li><span class="step-mark" aria-hidden="true"></span><div><h3>${escape(label)}</h3><p>${escape(detail)}</p></div></li>`).join('')}</ol></div></section>
    ${invite()}`;
}
