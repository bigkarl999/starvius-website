import { contact, faqs, steps } from '../data/site.mjs';
import { projects, projectPath } from '../data/work.mjs';
import { services } from '../data/services.mjs';
import {
  button,
  crumbs,
  eyebrow,
  escape,
  icon,
  invite,
  pageHead,
  projectCard,
  projectImage,
  questions,
  textLink,
} from '../ui.mjs';

export function workIndex() {
  return (
    pageHead({
      section: 'Our work',
      heading: 'Made for <em>real life.</em>',
      intro:
        'A church service goes live every Sunday. A healthcare coordinator needs people to understand how to book. These are two of the briefs behind our work.',
      trail: [['Our work']],
    }) +
    `<section class="section-space"><div class="wrap"><h2 class="work-index-title">Selected projects</h2><div class="project-grid">${projects.map(projectCard).join('')}</div></div></section>${invite()}`
  );
}

export function projectPage(project) {
  const other = projects.find((p) => p.id !== project.id);
  return `<div class="page-lead case-lead"><div class="wrap">${crumbs([['Our work', '/work'], [project.name]])}
    <div class="lead-content">${eyebrow('Our work / ' + project.sector)}<h1>${escape(project.name)}</h1><p class="lede">${escape(project.description)}</p></div></div></div>
    <article class="case-body"><div class="wrap"><div class="case-mat mat-${project.image}"><div class="browser-frame"><span class="browser-chrome" aria-hidden="true"><i></i><i></i><i></i></span>${projectImage(project, true)}</div></div>
    <div class="case-text section-space"><aside><h2>Project scope</h2><ul>${project.scope.map((s) => '<li>' + escape(s) + '</li>').join('')}</ul>${textLink(project.link, project.url)}</aside><div class="prose"><p class="case-intro">${escape(project.intro)}</p>${project.sections.map(([title, body]) => `<h2>${escape(title)}</h2><p>${escape(body)}</p>`).join('')}
    <p class="next-project">${textLink('Next project: ' + other.name, projectPath(other))}</p></div></div></div></article>${invite()}`;
}

export function about() {
  return (
    pageHead({
      section: 'About Starvius',
      heading: 'Someone who knows <em>your business.</em>',
      intro:
        'Starvius is a founder-led technology consultancy in South Yorkshire. We work with owners who need a website or a better way to run things, and want someone they can talk it through with.',
      trail: [['About Starvius']],
    }) +
    `<section class="section-space"><div class="wrap split-layout"><div class="section-intro">${eyebrow('Meet the founder')}<h2>Jaan <em>Nelson.</em></h2>${textLink('Find Jaan on LinkedIn', contact.founderLinkedIn)}</div>
      <div class="prose founder-copy"><p class="case-intro">Jaan comes from an engineering background. His starting point is usually a question about the job itself. Who does it, where does the information go, and which bit causes trouble?</p>
      <p>That’s the idea behind Starvius. A shop owner should be able to ask about a better stock system without having to write a technical brief first. Sometimes the answer is a small change to something you already use.</p></div></div></section>
      <section class="approach section-space"><div class="wrap split-layout"><div class="section-intro">${eyebrow('Our approach')}<h2>From the first conversation to <em>handover.</em></h2></div>
      <ol class="steps">${steps.map(([name, text]) => `<li><span class="step-mark" aria-hidden="true"></span><div><h3>${escape(name)}</h3><p>${escape(text)}</p></div></li>`).join('')}</ol></div></section>
      <section class="section-space"><div class="wrap split-layout"><div class="section-intro">${eyebrow('Working together')}<h2>Things you might <em>wonder.</em></h2></div>${questions(faqs)}</div></section>${invite()}`
  );
}

export function region() {
  return (
    pageHead({
      section: 'South Yorkshire',
      heading: 'Technology help <em>close to home.</em>',
      intro:
        'Starvius works with businesses in Barnsley, Doncaster, Sheffield and Rotherham, as well as remotely across the UK.',
      trail: [['South Yorkshire']],
    }) +
    `<section class="section-space"><div class="wrap split-layout"><div class="section-intro">${eyebrow('Working locally')}<h2>Show us how <em>it works.</em></h2></div>
    <div class="prose"><p class="case-intro">If the problem is on the shop floor, it can help to see it. When you get in touch, tell us where you’re based and whether it would be useful to discuss a visit.</p>
    <h2>What we can look at</h2><p>A till that doesn’t share stock figures with your online shop. A diary that only one person can access. A website that sends people to the wrong branch. We can start with any of those.</p>
    ${textLink('See the services', '/services')}<h2>Work in the area</h2><p>At Hebron Pentecostal Assembly, the project connected a new website with live-streaming and audio work for the church team.</p>${textLink('Read the Hebron project', '/case-studies/hebron-pentecostal-assembly')}</div></div></section>${invite()}`
  );
}

export function contactPage() {
  const choices = services
    .map((s) => [s.id, s.name])
    .concat([['retail', 'Retail & grocery systems']]);
  return `<div class="page-lead contact-lead"><div class="wrap">${crumbs([['Contact']])}<div class="lead-content">${eyebrow('Contact Starvius')}<h1>Let’s have <em>a chat.</em></h1>
    <p class="lede">Tell us what you have in mind, even if it’s still taking shape. The first consultation is free.</p></div></div></div>
    <section class="section-space contact-section"><div class="wrap contact-layout"><div class="contact-aside"><h2>Prefer to talk <em>directly?</em></h2><div class="direct-links">
      <a href="mailto:${contact.email}">${icon('mail', 21)}${contact.email}</a><a href="tel:${contact.tel}">${icon('phone', 21)}${contact.phone}</a></div><p>Based in South Yorkshire.<br>Working with businesses across the UK.</p></div>
      <form class="enquiry-form" action="${contact.endpoint}" method="post" id="enquiry"><h2>Tell us about your business</h2><p class="form-note">A few lines are plenty.</p>
      <input type="hidden" name="_subject" value="New Contact Form Submission from Starvius">
      <div hidden aria-hidden="true"><label>Leave this field empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
      <div class="form-pair"><label for="full-name">Your name<input id="full-name" name="name" type="text" autocomplete="name" maxlength="120" required></label>
      <label for="email">Email address<input id="email" name="email" type="email" autocomplete="email" maxlength="254" required></label></div>
      <label for="message">What would you like a hand with?<textarea id="message" name="message" rows="5" maxlength="5000" required></textarea></label>
      <details class="optional-fields"><summary>Add a phone number or service <span>(optional)</span></summary><div class="form-pair"><label for="phone">Phone number<input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></label>
      <label for="service">Service<select id="service" name="service"><option value="">Choose a service</option>${choices.map(([id, name]) => `<option value="${id}">${escape(name)}</option>`).join('')}</select></label></div></details>
      <label class="consent"><input type="checkbox" name="consent" value="yes" required><span>I’ve read the <a href="/privacy-policy">privacy policy</a> and agree to Starvius contacting me about this enquiry.</span></label>
      <button type="submit" class="button button-dark">Send my message</button>
      <p class="form-status" role="status" aria-live="polite" tabindex="-1"></p></form></div></section>`;
}

export function missing() {
  return pageHead({
    section: 'Page not found',
    heading: 'We couldn’t find <em>that page.</em>',
    intro:
      'The address might have changed or there may be a typo in the link. You can get back to the homepage or explore our services.',
    trail: [['Page not found']],
    extra:
      '<div class="actions">' +
      button('Back to the homepage', '/') +
      textLink('Explore our services', '/services') +
      '</div>',
  });
}
