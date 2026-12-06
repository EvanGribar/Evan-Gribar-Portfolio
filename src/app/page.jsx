import Experience from './experience'

const email = 'ewgribar@crimson.ua.edu'
const contacts = [
  { label: 'Email', text: email, href: `mailto:${email}` },
  { label: 'LinkedIn', text: 'evangribar', href: 'https://www.linkedin.com/in/evangribar/', external: true },
  { label: 'GitHub', text: 'EvanGribar', href: 'https://github.com/EvanGribar', external: true },
]

export default function Portfolio() {
  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="identity">
        <h1>Evan Gribar</h1>
        <p className="location">Pittsburgh, PA</p>
        <span className="paper-plane" aria-hidden="true" />
        <span className="figure-stage" aria-hidden="true">
          <span className="margin-figure">
            <span className="figure-head" />
            <span className="figure-body" />
            <span className="figure-arm" />
            <span className="figure-leg far" />
            <span className="figure-leg near" />
          </span>
        </span>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="portfolio-section" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Work</h2>
          <Experience />
        </section>

        <section className="portfolio-section" id="education" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <ul role="list">
            <li className="education-entry">
              <div className="entry-copy">
                <h3>The University of Alabama</h3>{' '}
                <span className="entry-note">Management Information Systems</span>
              </div>
              <span className="entry-date">2025 – Present</span>
              <ul className="education-details" role="list">
                <li>Business Cyber Security minor</li>
                <li>Planning to transfer to Pitt Business in Fall 2027</li>
              </ul>
            </li>
            <li className="education-entry">
              <div className="entry-copy">
                <h3>Million Dollar Band</h3>{' '}
                <span className="entry-note">Band Manager</span>
              </div>
              <span className="entry-date">2025 – 2026</span>
              <ul className="education-details" role="list">
                <li>Logistics support for a 400+ member organization</li>
              </ul>
            </li>
          </ul>
        </section>

        <section className="portfolio-section" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <p className="bio">
            I’m an MIS student interested in product management, technology consulting, and business strategy.
          </p>
        </section>

        <section className="portfolio-section" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Elsewhere</h2>
          <ul role="list">
            {contacts.map(({ label, text, href, external }) => (
              <li key={label}>
                <a className="contact-link" href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                  <span>{label}</span>{' '}
                  <span className="entry-note">{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
