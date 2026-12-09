import Link from 'next/link'
import '../app/callsign/callsign.css'
import { callsign } from '../callsign.js'
import Demo from './Demos.jsx'
import Scroll from './Scroll.jsx'

// The plain-language Callsign page: one narrow column like an essay, with a
// small header, section labels that run into a hairline, and each demo in a
// tinted panel with a caption. A server component: the only script is the
// tiny Reveal around each demo, so the page costs next to nothing.
export default function Callsign() {
  const { author, date, hero } = callsign
  return (
    <div className="frame">
      <a className="skip-link" href="#main">Skip to content</a>
      <main className="home essay" id="main">
        <header className="head essay-head" data-in style={{ '--i': 0 }}>
          <div className="rule" aria-hidden="true" />
          <Link className="back" href={author.href}>{author.name}</Link>
          <h1>{callsign.title}</h1>
          <time className="date" dateTime={date.iso}>{date.text}</time>
        </header>

        <article>
          <p className="lede" data-in style={{ '--i': 1 }}>{callsign.intro}</p>
          <div data-in style={{ '--i': 2 }}>
            <Demo name={hero.demo} data={callsign.demos[hero.demo]} caption={hero.caption} mark={hero.mark} />
          </div>

          {callsign.sections.map((section, n) => (
            <section key={section.label} aria-labelledby={`s-${n}`}>
              <h2 id={`s-${n}`} data-reveal>{section.label}</h2>
              {section.text.map((text, i) => <p key={i} data-reveal>{text}</p>)}
              {section.demo && <div data-reveal><Demo name={section.demo} data={callsign.demos[section.demo]} caption={section.caption} /></div>}
              {section.code && (
                <figure className="term-block" data-reveal>
                  <div className="term-bar">{section.code.label}</div>
                  <pre><code>{section.code.lines.join('\n')}</code></pre>
                </figure>
              )}
              {section.after?.map((text, i) => <p key={i} data-reveal>{text}</p>)}
            </section>
          ))}

          <p className="closing" data-reveal>{callsign.closing.text}</p>

          <div className="actions" data-reveal>
            <a className="btn primary" href={callsign.repo} target="_blank" rel="noreferrer">
              {callsign.closing.github}
              <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M2.5 7.5l5-5M3 2.5h4.5V7" /></svg>
            </a>
            <Link className="btn" href={author.href}>
              <svg className="back-arrow" viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M7.5 5h-5M5 2.5L2.5 5 5 7.5" /></svg>
              {callsign.closing.home}
            </Link>
          </div>

          <aside className="footnote" id={`fn-${callsign.footnote.mark}`} data-reveal aria-label="Footnote">
            <span className="foot-label">Footnote</span>
            <p>
              <a className="fn-line" href={`#fnref-${callsign.footnote.mark}`} aria-label={`${callsign.footnote.text} Back to where this is mentioned.`}>
                <sup>{callsign.footnote.mark}</sup>
                <span>{callsign.footnote.text}</span>
                <span className="fn-return" aria-hidden="true">↩</span>
              </a>
            </p>
          </aside>
        </article>
      </main>
      <Scroll title={callsign.title} />
    </div>
  )
}
