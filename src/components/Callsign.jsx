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
            <Demo name={hero.demo} data={callsign.demos[hero.demo]} caption={hero.caption} />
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

          <section aria-labelledby="s-links">
            <h2 id="s-links" data-reveal>Links</h2>
            <div className="list links" data-reveal>
              <ul>
                <li><div className="line"><a className="hit" href={callsign.repo} target="_blank" rel="noreferrer"><span className="name">Callsign on GitHub</span><span className="comma">, </span><span className="note">source and install steps</span></a></div></li>
                <li><div className="line"><Link className="hit" href="/"><span className="name">Back home</span><span className="comma">, </span><span className="note">{author.name}</span></Link></div></li>
              </ul>
            </div>
          </section>
        </article>
      </main>
      <Scroll title={callsign.title} />
    </div>
  )
}
