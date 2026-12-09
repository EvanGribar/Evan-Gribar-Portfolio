// All site copy lives here so the layout components stay presentational.

export const profile = {
  name: 'Evan Gribar',
  // The production address. evan-gribar-portfolio.vercel.app redirects here,
  // so the canonical link, social cards, sitemap and llms.txt name this one.
  url: 'https://evangribar.vercel.app/',
  // The search and link-preview description, and the summary in the page's
  // structured data. Third person, unlike the intro.
  summary: 'Evan Gribar is a business information systems student headed to Pitt Business, interested in product management, technology consulting, and business strategy.',
  location: 'Pittsburgh, PA',
  timeZone: 'America/New_York',
  // Used for the weather in the header status. Latitude, longitude.
  coords: [40.4406, -79.9959],
  intro:
    "I'm a business information systems student headed to Pitt Business, interested in product management, technology consulting, and business strategy.",
  more: [
    "I'm transferring to the University of Pittsburgh's School of Business in Fall 2027 to study Business Information Systems and Finance, after starting in MIS at The University of Alabama.",
    "So far I've led a website modernization, helped teach a 120-student business analytics course, and advised customers on technology decisions. I'm interested in how organizations identify problems and turn business needs into practical solutions.",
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
    when: 'Aug 2026 – Dec 2026',
    detail: [
      'Supported about 120 undergraduate business students in an introductory management information systems course.',
      'Evaluated Excel-based business analytics assignments and case studies, and helped with course administration, grading, and quality assurance.',
    ],
  },
  {
    name: 'Mystical Dream Travel',
    note: 'Tech Strategy Intern',
    when: 'Summer 2026',
    detail: [
      'Led website modernization and digital transformation work, improving the mobile experience, search visibility, digital infrastructure, and business processes.',
      'Evaluated technology providers and implemented solutions that reduced annual provider costs by about 40%, keeping technology spending aligned with business objectives.',
    ],
  },
  {
    name: 'Target',
    note: 'Tech Consultant',
    when: 'May 2024 – Present',
    detail: [
      'Advise customers on consumer technology, recommending products based on capabilities, budget, and individual use cases.',
      'Support retail operations, merchandising, customer experience, and sales in a high-volume store.',
    ],
  },
]

export const education = [
  {
    name: 'University of Pittsburgh',
    note: 'BIS & Finance',
    when: '2027 – 2029',
    detail: [
      'Admitted transfer to the School of Business, starting Fall 2027.',
      'Planning a dual major in Business Information Systems and Finance, expected to graduate in May 2029.',
    ],
  },
  {
    name: 'The University of Alabama',
    note: 'MIS',
    when: '2025 – 2026',
    detail: [
      "Management Information Systems major, on the Dean's List in Spring 2026.",
      'Served on the MIS student staff as a teaching assistant for MIS 200, was a manager in the Million Dollar Band, and worked as a production assistant with Crimson Tide Productions on live collegiate sports broadcasts.',
    ],
  },
]

export const leadership = [
  {
    name: 'Million Dollar Band',
    note: 'Manager',
    when: '2025 – 2026',
    detail: [
      "Managed logistics for The University of Alabama's 400+ member marching band, helping rehearsals, game days and performances run on schedule.",
      'Coordinated with directors and fellow staff on equipment, setup and timing in a fast-paced, time-sensitive environment.',
    ],
  },
]

// Open-source projects. Rows link to the repo. The date slot shows the star
// count once it reaches starsFrom (fetched on the server, see lib/github.js),
// and until then the release in `when`, so a young repo never reads "0".
export const projects = {
  starsFrom: 10,
  items: [
    {
      name: 'Callsign',
      note: 'an open source tool for stable error codes',
      when: 'v0.3.1',
      repo: 'EvanGribar/Callsign',
      href: 'https://github.com/EvanGribar/Callsign',
      summary: 'Gives errors stable codes, with a CLI and agent skills.',
    },
  ],
}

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
