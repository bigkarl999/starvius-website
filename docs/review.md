# Starvius redesign review

## Screenshots

[Desktop homepage](previews/home-desktop.jpg) · [Mobile homepage](previews/home-mobile.jpg) · [Full homepage](previews/home-full.jpg) · [Selected work](previews/work-desktop.jpg) · [Mobile enquiry form](previews/contact-mobile.jpg) · [Tablet till demonstration](previews/retail-tablet.jpg)

![Starvius homepage with the supplied wordmark and an interlocking turquoise and ivory ribbon](previews/home-desktop.jpg)

## From the live site to this branch

The original GitHub repository had no commits, application source, deployment configuration or test suite. The owner approved a README-only base on `main`. The redesign takes its service offering, contact destination, founder details and project scope from the published Hostinger site.

| What the audit found | What changed |
| --- | --- |
| The same initial HTML served all 16 old sitemap routes. Each page depended on client-side rendering for its content. | Each of the 16 new canonical pages has its own HTML, title, description, structured data and sharing metadata. |
| Some of the service names assumed the reader already knew which system they needed. | Visitors can start with something familiar, such as checking stock or cutting down on admin, then follow a link to the relevant service. |
| The free consultation led to an enquiry form. Phone was required, and the confirmation disappeared after a few seconds. | The original Formspree action, email, telephone and socials are retained. Phone is optional. A visitor can carry a service into the form, and delivery feedback stays visible. |
| Two clients were named. A legacy project route also displayed sample projects and metrics. | The portfolio uses the two named projects and screenshots from their public homepages. The retail till is explicitly labelled as a demonstration. |
| Four city pages repeated much of the same offer. The sitemap and social tags preferred the apex domain. | The four URLs redirect to a South Yorkshire page. The five service URLs, retail page, Hebron case, contact and legal routes keep their addresses. |

## Creative direction

The supplied cyan wordmark appears on a dark petrol background. Warm ivory carries the longer reading sections, with a local copy of DM Sans for body text and Instrument Serif for the italic headings. The original fluted ribbon gives the homepage an identifiable image. It moves gently with the pointer on desktop. Reduced-motion preferences turn off entrances and pointer motion.

Linear’s product examples and Stripe’s interactive explanations informed the choice to let a visitor try a till transaction. The work section draws on the project-first approach used by independent studios. The portfolio images show what Starvius worked on. The founder page uses verified information about Jaan Nelson and links to his own profile.

Design references include [Linear](https://linear.app/), [Stripe](https://stripe.com/gb), [Apple UK](https://www.apple.com/uk/), [Clearleft](https://clearleft.com/), [Siteinspire](https://www.siteinspire.com/websites) and [Awwwards](https://www.awwwards.com/websites/design-agencies/).

## Content and materials

- The original site supplied the commercial terms, project descriptions and public contact details. The privacy page identifies Formspree and describes the tracking behaviour of this build. [Starvius](https://starvius.co.uk/)
- The church case covers the website, search setup, live streaming, audio and volunteer training. [Hebron Pentecostal Assembly](https://hebronpentecostalassembly.org/)
- MedDocCall’s public website is live. The former Starvius card marked the wider project as under development. The case study describes the published scope and makes no completion or performance claim about the wider project. [MedDocCall](https://meddoccall.co.uk/)
- The supplied wordmark and original artwork are bundled locally. The project images are browser screenshots of the named sites. Both font families include their SIL Open Font Licences.

## Verification

| Check | Result |
| --- | --- |
| Clean production build, ESLint and JavaScript type checking | Passed |
| Node regression suite | 7 passed |
| Chromium browser suite | 6 passed, including enquiry failure, retry, rate limit, success and the JavaScript-disabled journey |
| Responsive layout and browser console | All 16 pages passed at 320, 390, 768, 1024, 1440 and 2560 CSS pixels |
| Firefox 159 and WebKit 27.2 | All 16 pages rendered at mobile width. The mobile menu, retail service link and till sale worked in both engines. |
| Accessibility | No axe WCAG A/AA violations detected on the 16 pages at 390px and 1440px. Keyboard navigation, native disclosure controls and reduced motion were also exercised. |
| Apache 2.4 | Served all 16 clean URLs and static assets. Verified trailing-slash handling, legacy redirects, query strings, the apex-domain redirect and an actual HTTP 404. |

Lighthouse 13.6.0 measured the locally served production build with the standard simulated mobile and desktop profiles.

| Page and profile | Performance | Accessibility | Best practices | SEO | Largest contentful paint | Layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, mobile | 99 | 100 | 100 | 100 | 2.0 s | 0 |
| Homepage, desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 |
| Contact, mobile | 100 | 100 | 100 | 100 | 0.8 s | 0.001 |

## Release checks for the owner

The original Horizons source, private settings and Formspree inbox were outside the repository. Before an approved launch, confirm the destination web root in hPanel and have a real staging enquiry acknowledged by the intended recipient. The automated form tests use intercepted requests and simulated responses. Field performance data will become available after launch.

Hostinger documents custom HTML hosting and server rules separately from its builder. The output to stage is the contents of `dist/`, including its dotfile. [Hostinger File Manager](https://www.hostinger.com/support/4548688-basic-actions-in-the-file-manager-in-hostinger/) · [Hostinger .htaccess support](https://www.hostinger.com/support/1583307-how-to-create-an-htaccess-file-at-hostinger/)
