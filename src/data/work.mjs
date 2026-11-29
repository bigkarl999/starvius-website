export const projects = [
  {
    id: 'hebron-pentecostal-assembly',
    image: 'hebron',
    name: 'Hebron Pentecostal Assembly',
    sector: 'Church & community',
    caption: 'A church website and a Sunday broadcast its volunteers can run.',
    description:
      'A new website, live-streaming setup and volunteer handover for a church serving Rotherham and Grantham.',
    alt: 'Hebron’s homepage with a church family photograph and links to Sunday services and sermons',
    url: 'https://hebronpentecostalassembly.org/',
    link: 'Visit the church website',
    intro:
      'For someone visiting Hebron for the first time, the first question might be where to go on Sunday. For a volunteer on the sound desk, it’s whether the online congregation can hear. The project brought both sides of the service together.',
    scope: [
      'Website & CMS',
      'Search setup',
      'Live streaming & audio',
      'Volunteer training',
    ],
    sections: [
      [
        'Finding the service',
        'The new website gives visitors a place to find service information, locations and sermons. A content management system lets the church update its own pages as things change.',
      ],
      [
        'Behind the broadcast',
        'The work extended into the building. We set up the live-streaming and audio workflow so the people running a service had a more consistent starting point each week.',
      ],
      [
        'Handing it over',
        'Volunteers worked through the setup they would use on Sundays. Training and ongoing support were part of the project alongside the website and equipment.',
      ],
    ],
  },
  {
    id: 'meddoccall',
    image: 'meddoccall',
    name: 'MedDocCall',
    sector: 'Healthcare coordination',
    caption:
      'A brand and website for people arranging specialist consultations.',
    description:
      'Brand identity, web development and search setup for a UK–India healthcare coordination service.',
    alt: 'MedDocCall’s homepage introducing UK–India healthcare coordination beside an image of a mother and daughter',
    url: 'https://meddoccall.co.uk/',
    link: 'Visit the MedDocCall website',
    intro:
      'MedDocCall helps people in the UK connect with medical specialists in India. Visitors need to understand who they’re contacting and what happens after they ask about an appointment.',
    scope: [
      'Brand identity',
      'Web development',
      'Technical SEO',
      'Google setup',
    ],
    sections: [
      [
        'Introducing the service',
        'The brief covered MedDocCall’s visual identity and website. A visitor can read about the service and find a clear route to ask about a consultation.',
      ],
      [
        'Making it findable',
        'The brief also covers technical SEO and Google setup, so someone who hears about MedDocCall can find the right place to ask about an appointment.',
      ],
    ],
  },
];
export const projectPath = (p) => '/case-studies/' + p.id;
