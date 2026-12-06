// All site copy lives here so the layout components stay presentational.

export const profile = {
  name: 'Evan Gribar',
  location: 'Pittsburgh, PA',
  timeZone: 'America/New_York',
  intro:
    "I'm an MIS student at The University of Alabama, interested in product management, technology consulting, and business strategy.",
  more: [
    "I study Management Information Systems with a minor in Business Cyber Security, and I'm pursuing opportunities in product management and technology consulting.",
    "Alongside coursework, I've supported instruction, evaluated technology solutions, improved digital operations, and advised customers on technology decisions. I'm interested in how organizations identify problems and turn business needs into practical solutions.",
  ],
}

export const work = [
  {
    name: 'The University of Alabama',
    note: 'Teaching Assistant, MIS 200',
    when: 'Aug 2026 – Present',
    current: true,
    detail: [
      'Guide 100+ undergraduate students in management information systems, business processes, data analysis, and applied business technology.',
      'Collaborate with faculty and teaching staff to evaluate course materials, validate assignments and exams, and identify opportunities to improve the student learning experience. Translate technical and analytical concepts into practical business applications.',
    ],
  },
  {
    name: 'Mystical Dream Travel',
    note: 'Technology Strategy & Operations Intern',
    when: 'May 2026 – Present',
    current: true,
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
    note: 'Management Information Systems',
    when: '2025 – Present',
    children: [
      { name: 'Business Cyber Security', note: 'minor' },
      { name: 'Pitt Business', note: 'planned transfer', when: 'Fall 2027' },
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
  { name: 'Email', note: 'ewgribar@crimson.ua.edu', href: 'mailto:ewgribar@crimson.ua.edu', copy: 'ewgribar@crimson.ua.edu' },
  { name: 'LinkedIn', note: 'in/evangribar', href: 'https://www.linkedin.com/in/evangribar/' },
  { name: 'GitHub', note: '@EvanGribar', href: 'https://github.com/EvanGribar' },
]
