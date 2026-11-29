import terms from '../data/terms.json' with { type: 'json' };
import { crumbs, escape, eyebrow } from '../ui.mjs';
import { contact } from '../data/site.mjs';

const privacy = {
  title: 'Privacy policy',
  updated: '29 November 2026',
  intro:
    'This policy explains what Starvius does with information you share when you visit this website, get in touch or ask us to work on a project.',
  sections: [
    {
      id: 'information',
      title: 'Information we collect',
      html: '<p>When you send an enquiry, we receive your name, email address and message, along with a phone number or service choice if you add one. For client work, we may also receive company details, information about existing systems and records needed to carry out the agreed work.</p>',
    },
    {
      id: 'use',
      title: 'How we use your information',
      html: '<p>We use enquiry details to reply to you and discuss your request. For clients, we use the information needed to provide the agreed service, send project updates, prepare invoices and review the performance of the systems we work on.</p>',
    },
    {
      id: 'client-data',
      title: 'Information you share for a project',
      html: '<p>Where a project involves customer lists, databases or access credentials, we treat them as confidential and use them for the agreed work. We only share project data with people authorised to handle it. Please keep passwords, API keys and sensitive personal information out of the website enquiry form.</p>',
    },
    {
      id: 'cookies',
      title: 'Cookies and website activity',
      html: '<p>This website uses no analytics or advertising cookies. The service finder and till demonstration run in your browser and reset when you reload the page. Our hosting provider may process technical information such as IP addresses when it serves a page.</p>',
    },
    {
      id: 'security',
      title: 'Keeping information secure',
      html: '<p>We use encryption and secure storage and restrict access to authorised people who need the information for their work. Staff are bound by confidentiality agreements.</p>',
    },
    {
      id: 'rights',
      title: 'Your rights',
      html: '<p>You can ask to see the personal information we hold about you, correct an error, or request erasure or a restriction on processing where these rights apply. You can contact us using the email address below.</p>',
    },
    {
      id: 'providers',
      title: 'Services we use',
      html: '<p>Formspree processes messages sent through our enquiry form. You can also email or call Starvius directly. Client projects may use other providers, such as a hosting company or CRM provider, depending on the services agreed. Providers may use personal information only to carry out the agreed work on our behalf.</p><p><a href="https://formspree.io/legal/privacy-policy/">Read Formspree’s privacy policy</a></p>',
    },
    {
      id: 'contact',
      title: 'Contact Starvius',
      html:
        '<p>For questions about your personal information or this policy, email <a href="mailto:' +
        contact.email +
        '">' +
        contact.email +
        '</a>.</p>',
    },
  ],
};

export function legal(type) {
  const data = type === 'privacy' ? privacy : terms;
  const title = type === 'privacy' ? 'Privacy policy' : 'Terms of service';
  const updated = type === 'privacy' ? privacy.updated : 'January 2026';
  return `<div class="page-lead"><div class="wrap">${crumbs([[title]])}<div class="lead-content">${eyebrow('Site information')}<h1>${title}</h1>
    <p class="lede">Last updated ${updated}</p></div></div></div>
    <div class="wrap legal-grid section-space"><nav aria-label="On this page"><h2>On this page</h2><ul>${data.sections.map((s) => `<li><a href="#${s.id}">${escape(s.title)}</a></li>`).join('')}</ul></nav>
    <article class="prose legal-prose">${type === 'privacy' ? '<p>' + escape(privacy.intro) + '</p>' : ''}${data.sections.map((s) => `<section id="${s.id}"><h2>${escape(s.title)}</h2>${s.html}</section>`).join('')}</article></div>`;
}
