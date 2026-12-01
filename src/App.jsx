import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
const experience = [
  {
    company: 'The University of Alabama',
    title: 'Undergraduate Teaching Assistant - MIS 200',
    dates: 'Aug 2026 – Present',
    description: 'Guide 100+ undergraduate students in management information systems, business processes, data analysis, and applied business technology. Collaborate with faculty and teaching staff to evaluate course materials, validate assignments and exams, and identify opportunities to improve the student learning experience. Translate technical and analytical concepts into practical business applications.',
  },
  {
    company: 'Mystical Dream Travel',
    title: 'Technology Strategy & Operations Intern',
    dates: 'May 2026 – Present',
    description: 'Evaluate business requirements, technology platforms, and digital improvement opportunities to enhance customer experience and operational efficiency. Contribute to technology strategy and implementation initiatives, including a website platform migration that improved usability and scalability while reducing annual provider costs by approximately 40%. Translate business needs into practical technology solutions that support long-term business objectives.',
  },
  {
    company: 'Target',
    title: 'Tech Consultant / On-Demand Team Member',
    dates: 'May 2024 – Apr 2026',
    description: 'Identify customer needs, evaluate consumer technology solutions, and provide recommendations based on product capabilities, budget constraints, and individual use cases. Communicate complex technical concepts and product trade-offs to customers with varying levels of technical experience. Collaborate across departments to support inventory management, fulfillment, customer experience, and operational efficiency in a high-volume retail environment.',
  },
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

export default function App() {
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen)
    return () => document.body.classList.remove('menu-is-open')
  }, [menuOpen])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="hero" id="top">
        <nav className="nav frame" aria-label="Primary navigation">
          <a className="monogram" href="#top" aria-label="Evan Gribar, home">EG<span>.</span></a>
          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`} id="mobile-menu">
            <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a href="https://github.com/EvanGribar" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
          </div>
          <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)}>
            <span className="sr-only">Toggle navigation</span><span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </nav>

        <div className="hero-content frame">
          <motion.div className="hero-kicker" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <span>Product · Technology · Operations</span><span>Pittsburgh, PA</span>
          </motion.div>
          <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <span>Evan</span><span className="hero-name-shift">Gribar<span className="hero-period">.</span></span>
          </motion.h1>
          <div className="hero-bottom">
            <p>I'm an MIS student interested in product management, technology consulting, and business strategy.</p>
            <a className="round-link" href="#experience" aria-label="View professional experience"><Arrow /></a>
          </div>
        </div>
        <div className="hero-ticker" aria-hidden="true"><div>PRODUCT · TECHNOLOGY · STRATEGY · PRODUCT · TECHNOLOGY · STRATEGY ·</div></div>
      </header>

      <main id="main">
        <section className="work-section frame" id="experience">
          <div className="section-intro">
            <p className="section-label">Professional experience</p>
            <h2>Experience<br /><em>in practice.</em></h2>
            <p className="section-summary">Hands-on experience in business technology, operations, customer experience, and technology strategy.</p>
          </div>
          <div className="experience-list">
            {experience.map((role) => (
              <article className="experience-row" key={role.company}>
                <div className="experience-meta">
                  <p className="experience-date">{role.dates}</p>
                  <h3>{role.company}</h3>
                  <p className="experience-title">{role.title}</p>
                </div>
                <p className="experience-description">{role.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="frame about-grid">
            <div className="about-statement">
              <p className="section-label">About</p>
              <h2>Business and technology.<br /><em>In practice.</em></h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">I study Management Information Systems and Business Cyber Security at The University of Alabama. I'm pursuing opportunities in product management and technology consulting.</p>
              <p>Alongside coursework, I've supported instruction, evaluated technology solutions, improved digital operations, and advised customers on technology decisions. I'm interested in how organizations identify problems and turn business needs into practical solutions.</p>
              <div className="education-card"><span className="card-index">EDU / 01</span><div><strong>The University of Alabama</strong><span>Management Information Systems · Business Cyber Security minor</span><span>2025–present · Planning to transfer to Pitt Business in Fall 2027</span></div></div>
              <div className="education-card"><span className="card-index">LDR / 01</span><div><strong>Million Dollar Band</strong><span>Band Manager · 2025–2026</span><span>Logistics support for a 400+ member organization</span></div></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="frame contact-inner">
            <p className="section-label">Contact</p>
            <h2>Interested in working together?<br /><em>Get in touch.</em></h2>
            <div className="contact-links">
              <a href="mailto:ewgribar@crimson.ua.edu">Email me <Arrow diagonal /></a>
              <a href="https://www.linkedin.com/in/evangribar/" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
              <a href="https://github.com/EvanGribar" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer frame"><span>© {new Date().getFullYear()} Evan Gribar</span><a href="#top">Back to top ↑</a></footer>
    </div>
  )
}
