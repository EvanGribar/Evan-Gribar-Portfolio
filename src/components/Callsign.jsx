import Link from 'next/link'
import { profile } from '../content.js'
import { callsign } from '../callsign.js'
import '../app/callsign/callsign.css'
import Demo from './Demos.jsx'

// The plain-language Callsign page. A server component: the only script is

export default function Callsign() {
  return (
    <div className="frame">
      <a className="skip-link" href="#main">Skip to content</a>
      <main className="home" id="main">
        <header className="head" data-in style={{ '--i': 0 }}>
          <div className="rule" aria-hidden="true" />
          <h1>{callsign.title}</h1>
          <Link className="back" href="/">{profile.name}</Link>
        </header>

        <p className="bio intro" data-in style={{ '--i': 1 }}>{callsign.intro}</p>

        {callsign.sections.map((section, n) => (
          <section className="group story" key={section.label} aria-labelledby={`s-${n}`}>
            <h2 id={`s-${n}`}>{section.label}</h2>
            <div className="prose">
              {section.text.map((text, i) => <p key={i}>{text}</p>)}
              {section.demo && <Demo name={section.demo} data={callsign.demos[section.demo]} />}
            </div>
          </section>
        ))}

        <section className="group" data-in style={{ '--i': 9 }} aria-labelledby="g-links">
          <h2 id="g-links">Links</h2>
          <div className="list">
            <ul>
              <li><div className="line"><a className="hit" href={callsign.repo} target="_blank" rel="noreferrer"><span className="name">Callsign on GitHub</span><span className="comma">, </span><span className="note">source and install steps</span></a></div></li>
              <li><div className="line"><Link className="hit" href="/"><span className="name">Back home</span><span className="comma">, </span><span className="note">{profile.name}</span></Link></div></li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  )
}
