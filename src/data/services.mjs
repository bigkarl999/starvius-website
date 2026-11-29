/** The published service URLs are also used in customer enquiries and inbound links. */
export const services = [
  {
    id: 'digital-infrastructure',
    name: 'Websites & online shops',
    icon: 'browser',
    title: 'Websites that do a job.',
    accent: 'online',
    summary:
      'Give customers a place to find you, buy from you or book their next visit.',
    intro:
      'A good website should make the next step obvious. We design and build sites around what your customers come to do, whether that’s checking a price, booking an appointment or placing an order.',
    question: '“Could people book through my website?”',
    example:
      'If you take bookings over the phone, we can look at an online diary that shows your available slots and sends a confirmation when someone books.',
    includes: [
      [
        'Web design & development',
        'A site you can update yourself, with clear pages for the things people ask about most.',
      ],
      [
        'Online shops & payments',
        'Product listings, checkout and payment setup, with delivery or collection rules that suit the way you sell.',
      ],
      [
        'Bookings & customer portals',
        'Give customers a way to book a service, send details or check progress without ringing you.',
      ],
      [
        'Bespoke web platforms',
        'When an existing tool comes up short, we can build the part your customers or staff need.',
      ],
    ],
    related: 'online-visibility',
  },
  {
    id: 'business-systems',
    name: 'Stock, tills & business systems',
    icon: 'stock',
    title: 'Keep track of the day.',
    accent: 'systems',
    summary:
      'Bring your till, stockroom and customer records into the same picture.',
    intro:
      'A sale at the till should tell you something about what’s left on the shelf. We help connect the systems behind your counter and give your team a clearer way to see what needs doing.',
    question: '“Which stock figure can I trust?”',
    example:
      'A shop with two branches might want to see which one has an item before promising it to a customer. We can map how sales and deliveries update stock at each location.',
    includes: [
      [
        'Point of sale',
        'Choose and set up a till system, including hardware, staff access and the product catalogue. We work with options such as Square, Lightspeed and Shopify POS.',
      ],
      [
        'Stock & inventory',
        'Organise products and suppliers, set low-stock alerts and see what’s available across locations.',
      ],
      [
        'Customer records',
        'Set up a CRM so the next person who answers the phone can see the customer’s last conversation.',
      ],
      [
        'Management dashboards',
        'Bring sales, stock or open enquiries together in a view built for the decisions you make.',
      ],
    ],
    related: 'automation-ai',
  },
  {
    id: 'automation-ai',
    name: 'Automation & integrations',
    icon: 'connect',
    title: 'Do the data entry once.',
    accent: 'automation',
    summary:
      'Connect your tools so a new booking or sale can set the next job in motion.',
    intro:
      'If someone copies the same details between two systems every morning, that’s a good place to start. We trace one job through the business and work out which steps the software can take care of.',
    question: '“Why do we type this in twice?”',
    example:
      'A website enquiry could create a customer record and tell the right person to follow up. Your team can check exceptions without watching another inbox.',
    includes: [
      [
        'Workflow automation',
        'Set reminders, route new enquiries or prepare regular reports from information you already collect.',
      ],
      [
        'Software integrations',
        'Link your website, CRM and other tools where their APIs or supported connectors allow it.',
      ],
      [
        'Practical uses for AI',
        'Explore tasks such as sorting incoming questions or drafting replies, with a person checking the decisions that matter.',
      ],
      [
        'Testing & handover',
        'Agree what should happen when a step fails and show your team how to spot and resolve it.',
      ],
    ],
    related: 'business-systems',
  },
  {
    id: 'online-visibility',
    name: 'Search & local visibility',
    icon: 'search',
    title: 'Help people find you.',
    accent: 'visibility',
    summary:
      'Make it easier to find your business on Google and know what to do next.',
    intro:
      'When someone searches for your business, they should find the right address, opening hours and website. We look at that journey from the search result through to the first enquiry.',
    question: '“What do people see when they look us up?”',
    example:
      'If a customer finds an old phone number on Google, we can check your business listing, correct the website and make it easier to find the same details in both places.',
    includes: [
      [
        'Google Business Profile',
        'Set up or tidy your listing, business category, opening hours and contact information.',
      ],
      [
        'Technical SEO',
        'Check crawlability, page titles, search descriptions and the content that helps search engines understand your pages.',
      ],
      [
        'Brand & page design',
        'Give your website and customer-facing materials a consistent identity.',
      ],
      [
        'Measurement',
        'Agree which enquiries or sales matter to you and configure suitable reporting.',
      ],
    ],
    related: 'digital-infrastructure',
  },
  {
    id: 'support-optimisation',
    name: 'Hosting & ongoing support',
    icon: 'support',
    title: 'A hand after launch.',
    accent: 'support',
    summary:
      'Keep your website and business tools up to date, with someone to ask for help.',
    intro:
      'There’s always a first time you need to change a price, add a colleague or fix a page that’s stopped loading. We agree what you’ll manage yourself and where you’d like a hand.',
    question: '“Who do I call when something changes?”',
    example:
      'You might be happy adding products yourself but want someone else to handle backups and updates. We can split the work that way and explain exactly what’s covered.',
    includes: [
      [
        'Hosting & maintenance',
        'Agree where your site runs, who manages updates and how backups are handled.',
      ],
      [
        'Performance checks',
        'Look into slow pages, large files and issues customers encounter on phones.',
      ],
      [
        'Training & handover',
        'Walk through everyday tasks with the people who’ll actually use the system.',
      ],
      [
        'Ongoing technical support',
        'Set out how to get help and what the support arrangement covers before you commit.',
      ],
    ],
    related: 'digital-infrastructure',
  },
];

export const retailPath = '/retail-grocery-pos-stock-management-uk';
export const servicePath = (service) => '/services/' + service.id;

export const startingPoints = [
  {
    id: 'sales',
    label: 'Bring my business online',
    icon: 'browser',
    service: 'digital-infrastructure',
    text: 'Start with what your customers need to do online. That might be finding your opening hours, ordering for collection or booking a visit.',
  },
  {
    id: 'stock',
    label: 'Get a handle on stock',
    icon: 'stock',
    service: 'business-systems',
    text: 'Look at how a sale at the till changes the stock count. Connecting the two can show your staff what’s on the shelf before they promise it to a customer.',
  },
  {
    id: 'admin',
    label: 'Cut down on admin',
    icon: 'connect',
    service: 'automation-ai',
    text: 'Pick one piece of information you enter twice. We can trace where it goes and see whether your existing tools can pass it on for you.',
  },
  {
    id: 'search',
    label: 'Help customers find me',
    icon: 'search',
    service: 'online-visibility',
    text: 'Start with what people see when they search for you. Clear service pages and accurate details on Google make it easier to get in touch.',
  },
  {
    id: 'support',
    label: 'Get help with an existing setup',
    icon: 'support',
    service: 'support-optimisation',
    text: 'Tell us which parts you’re happy looking after and where you get stuck. That gives us a starting point for training, maintenance or hands-on support.',
  },
];
