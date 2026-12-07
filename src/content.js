// All site copy lives here so the layout components stay presentational.

export const profile = {
  name: 'Evan Gribar',
  // The production address. evan-gribar-portfolio.vercel.app redirects here,
  // so the canonical link, social cards, sitemap and llms.txt name this one.
  url: 'https://evangribar.vercel.app/',
  // The search and link-preview description, and the summary in the page's
  // structured data. Third person, unlike the intro.
  summary: 'Evan Gribar is an MIS student interested in product management, technology consulting, and business strategy.',
  location: 'Pittsburgh, PA',
  timeZone: 'America/New_York',
  // Used for the weather in the header status. Latitude, longitude.
  coords: [40.4406, -79.9959],
  intro:
    "I'm an MIS student at The University of Alabama, interested in product management, technology consulting, and business strategy.",
  more: [
    "I study Management Information Systems with a minor in Business Cyber Security, and I'm pursuing opportunities in product management and technology consulting.",
    "Alongside coursework, I've supported instruction, evaluated technology solutions, improved digital operations, and advised customers on technology decisions. I'm interested in how organizations identify problems and turn business needs into practical solutions.",
  ],
}

// The top-right of the header cycles through these, one at a time.
// Reorder, edit or remove them freely. Keep each one short (about 24
// characters or less) so it fits on a phone. Kinds:
//   { kind: 'time' }             the place and local time, from profile
//   { kind: 'weather', label }   temperature and sky, e.g. "38°F, cloudy"
//   { kind: 'wind', label }      wind speed and direction, e.g. "9 mph NW"
//   { kind: 'sun' }              today's sunset, or tomorrow's sunrise once
//                                the sun is down; labels itself
//   { label, text }              any short line; label is optional
// Weather, wind and sun come from Open-Meteo (free, no key) at
// profile.coords, and each is left out if it can't load.
// hold is how long an item stays, in ms.
export const status = {
  hold: 3600,
  items: [
    { kind: 'time', hold: 6000 },
    { kind: 'weather', label: 'Outside' },
    { kind: 'wind', label: 'Wind' },
    { kind: 'sun' },
  ],
}

export const work = [
  {
    name: 'The University of Alabama',
    note: 'MIS 200 TA',
    when: 'Aug 2026 – Present',
    detail: [
      'Guide 100+ undergraduate students in management information systems, business processes, data analysis, and applied business technology.',
      'Collaborate with faculty and teaching staff to evaluate course materials, validate assignments and exams, and identify opportunities to improve the student learning experience. Translate technical and analytical concepts into practical business applications.',
    ],
  },
  {
    name: 'Mystical Dream Travel',
    note: 'Technology Intern',
    when: 'May 2026 – Present',
    detail: [
      'Evaluate business requirements, technology platforms, and digital improvement opportunities to enhance customer experience and operational efficiency.',
      'Contributed to a website platform migration that improved usability and scalability while reducing annual provider costs by approximately 40%. Translate business needs into practical technology solutions that support long-term business objectives.',
    ],
  },
  {
    name: 'Target',
    note: 'Tech Consultant',
    when: 'May 2024 – Apr 2026',
    detail: [
      'Identified customer needs, evaluated consumer technology solutions, and gave recommendations based on product capabilities, budget, and individual use cases.',
      'Communicated technical concepts and product trade-offs to customers with varying levels of experience, and collaborated across departments on inventory, fulfillment, and customer experience in a high-volume retail environment.',
    ],
  },
]

export const education = [
  {
    name: 'The University of Alabama',
    note: 'MIS',
    when: '2025 – Present',
    detail: [
      'Management Information Systems major with a minor in Business Cyber Security.',
      'Planning to transfer to Pitt Business in Fall 2027.',
    ],
  },
]

export const leadership = [
  {
    name: 'Million Dollar Band',
    note: 'Band Manager',
    when: '2025 – 2026',
    detail: ['Logistics support for a 400+ member organization.'],
  },
]

export const elsewhere = [
  { name: 'Email', note: 'evangribar@icloud.com', href: 'mailto:evangribar@icloud.com', copy: 'evangribar@icloud.com' },
  { name: 'LinkedIn', note: 'in/evangribar', href: 'https://www.linkedin.com/in/evangribar/' },
  { name: 'GitHub', note: '@EvanGribar', href: 'https://github.com/EvanGribar' },
  { name: 'X', note: '@evangribar', href: 'https://x.com/evangribar' },
]

// The not-found page (app/not-found.jsx).
export const notFound = {
  title: 'Not found',
  code: '404',
  label: 'Not found',
  home: { name: 'Back home', note: 'nothing lives at this address', href: '/' },
}
