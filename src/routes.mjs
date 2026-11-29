import { origin } from './data/site.mjs';
import { services, servicePath, retailPath } from './data/services.mjs';
import { projects, projectPath } from './data/work.mjs';
import { home } from './pages/home.mjs';
import { serviceIndex, serviceDetail, retail } from './pages/services.mjs';
import {
  about,
  contactPage,
  region,
  workIndex,
  projectPage,
  missing,
} from './pages/company.mjs';
import { legal } from './pages/legal.mjs';

function serviceSchema(name, path) {
  return [
    {
      '@type': 'Service',
      name,
      url: origin + path,
      provider: { '@id': origin + '/#organisation' },
      areaServed: 'United Kingdom',
    },
  ];
}

export function websitePages() {
  return [
    {
      path: '/',
      title: 'Starvius | Business technology built around you',
      description:
        'A founder-led South Yorkshire consultancy helping UK businesses with websites, online shops, stock systems and automation. Start with a free conversation.',
      body: home(),
    },
    {
      path: '/services',
      title: 'Business technology services',
      description:
        'Explore web development, online shops, retail systems, workflow automation, search and technical support for independent UK businesses.',
      kind: 'CollectionPage',
      body: serviceIndex(),
    },
    ...services.map((s) => ({
      path: servicePath(s),
      title: s.name,
      description: s.summary,
      schema: serviceSchema(s.name, servicePath(s)),
      body: serviceDetail(s),
    })),
    {
      path: retailPath,
      title: 'Retail and grocery POS & stock management',
      description:
        'Till setup, product catalogue clean-up and inventory systems for UK shops. Try a sample till and see how a sale updates the stock count.',
      schema: serviceSchema('Retail and grocery systems', retailPath),
      body: retail(),
    },
    {
      path: '/work',
      title: 'Our work with businesses and community organisations',
      description:
        'Explore Starvius projects for Hebron Pentecostal Assembly and MedDocCall, from church media systems to a healthcare coordination website.',
      kind: 'CollectionPage',
      body: workIndex(),
    },
    ...projects.map((p) => ({
      path: projectPath(p),
      title: p.name + ' case study',
      description: p.description,
      body: projectPage(p),
    })),
    {
      path: '/about-us',
      title: 'About Starvius and founder Jaan Nelson',
      description:
        'Meet the person behind Starvius and see how we work with business owners from the first conversation to launch, training and support.',
      kind: 'AboutPage',
      body: about(),
    },
    {
      path: '/south-yorkshire',
      title: 'Business technology consultancy in South Yorkshire',
      description:
        'Practical website, retail and systems support for businesses in Barnsley, Doncaster, Sheffield and Rotherham, with remote work across the UK.',
      body: region(),
    },
    {
      path: '/contact',
      title: 'Contact Starvius for a free consultation',
      description:
        'Tell Starvius about a website, a business system or a job that takes too long. Ask for a free first conversation by email, phone or enquiry form.',
      kind: 'ContactPage',
      body: contactPage(),
    },
    {
      path: '/privacy-policy',
      title: 'Privacy policy',
      description:
        'How Starvius handles enquiries, project information and website activity, and how to contact us about your personal data.',
      body: legal('privacy'),
    },
    {
      path: '/terms-of-service',
      title: 'Terms of service',
      description:
        'The terms for Starvius technology consultancy and project work, including payment, intellectual property, confidentiality and delivery.',
      body: legal('terms'),
    },
  ];
}
export const notFound = {
  path: '/404',
  title: 'Page not found',
  description:
    'Find your way back to the Starvius homepage, services or contact information.',
  noindex: true,
  body: missing(),
};

export const redirects = Object.fromEntries(
  ['barnsley', 'doncaster', 'rotherham', 'sheffield'].map((town) => [
    '/business-technology-' + town,
    '/south-yorkshire',
  ]),
);
export const routeFamilies = { '/blog': '/', '/project': '/work' };

export function redirectFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (redirects[path]) return redirects[path];
  for (const [prefix, target] of Object.entries(routeFamilies)) {
    if (path === prefix || path.startsWith(prefix + '/')) return target;
  }
  return null;
}
