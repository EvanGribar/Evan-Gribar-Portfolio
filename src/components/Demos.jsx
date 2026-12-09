import Reveal from './Reveal.jsx'

// Small faux product screens for the Callsign page, in the spirit of
// stageshow: a few real words on what the story is about, quiet placeholder
// lines for the rest, and one thing happening. Plain CSS (see .demo in
// globals.css), no libraries. Each plays once, when it scrolls into view.
// --d is the delay of a step, in ms.

const step = (d) => ({ 'data-step': '', style: { '--d': d } })

function Lines({ widths }) {
  return widths.map((w, i) => <span key={i} className="bar" style={{ width: `${w}%` }} />)
}

// The customer's screen: a failed payment whose error now carries a code.
function CodeDemo({ d, caption }) {
  return (
    <Reveal className="demo-code" crop caption={caption} role="img" aria-label={`A checkout screen. The error reads: ${d.message} ${d.codeLabel}: ${d.code}.`}>
      <div className="win" aria-hidden="true">
        <div className="win-bar"><i /><i /><i /><span>{d.window}</span></div>
        <div className="win-body">
          <div className="bars"><Lines widths={[46, 70, 58]} /></div>
          <div className="pay"><span>{d.button}</span></div>
          <div className="alert">
            <p>{d.message}</p>
            <p className="alert-code" {...step(900)}><span>{d.codeLabel}</span><b>{d.code}</b></p>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

// A ticket carrying the code, and the one command that finds its place.
function LookupDemo({ d, caption }) {
  return (
    <Reveal className="demo-lookup" caption={caption} role="img" aria-label={`A support ticket reads: ${d.said} ${d.code}. Running ${d.command} answers with ${d.rows.map((r) => r.join(' ')).join(', ')}.`}>
      <div className="stack" aria-hidden="true">
        <div className="card ticket">
          <span className="eyebrow">{d.ticket}</span>
          <p>{d.said}<b className="chip">{d.code}</b></p>
        </div>
        <span className="wire" {...step(700)} />
        <div className="card term">
          <p className="cmd" {...step(1100)}><span>$</span> {d.command}</p>
          {d.rows.map(([k, v], i) => (
            <p key={k} className={`out${i === 0 ? ' hot' : ''}`} {...step(1700 + i * 260)}><span>{k}</span><b>{v}</b></p>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

// The same code before and after a file move and a reworded message.
function StableDemo({ d, caption }) {
  return (
    <Reveal className="demo-stable" caption={caption} role="img" aria-label={`The file ${d.before.file} is renamed to ${d.after.file} and its message reworded, but the code ${d.code} stays the same.`}>
      <div className="card" aria-hidden="true">
        <p className="line-swap">
          <span className="eyebrow">File</span>
          <span className="swap-cell">
            <b className="was">{d.before.file}</b>
            <b className="now" {...step(1500)}>{d.after.file}</b>
          </span>
        </p>
        <p className="line-swap">
          <span className="eyebrow">Message</span>
          <span className="swap-cell">
            <b className="was">{d.before.message}</b>
            <b className="now" {...step(1900)}>{d.after.message}</b>
          </span>
        </p>
        <p className="line-swap keep">
          <span className="eyebrow">Code</span>
          <b className="chip">{d.code}</b>
          <em>{d.note}</em>
        </p>
      </div>
    </Reveal>
  )
}

const demos = { code: CodeDemo, lookup: LookupDemo, stable: StableDemo }

export default function Demo({ name, data, caption }) {
  const Component = demos[name]
  return <Component d={data} caption={caption} />
}
