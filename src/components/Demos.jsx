import Reveal from './Reveal.jsx'

// Small faux product screens for the Callsign page, in the spirit of
// stageshow: a few real words on what the story is about, quiet placeholder
// lines for the rest, and every motion caused by the one before it. Plain CSS
// (see .demo in callsign.css), no libraries. Each plays once when it scrolls
// into view and again on Replay. data-step marks an animated part, and --d is
// its delay in ms.

const at = (d, extra = {}) => ({ 'data-step': '', style: { '--d': d, ...extra } })

function Lines({ widths }) {
  return widths.map((w, i) => <span key={i} className="bar" style={{ width: `${w}%` }} />)
}

// Text whose characters roll in one after another.
function Roll({ text, delay, gap = 45 }) {
  return (
    <span className="roll-text" aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} className="roll" data-step="" style={{ '--d': delay + i * gap }}>{ch === ' ' ? ' ' : ch}</span>
      ))}
    </span>
  )
}

function Pointer({ className = '', delay, ...style }) {
  return (
    <span className={`cur ${className}`} data-step="" style={{ '--d': delay, ...style }} aria-hidden="true">
      <svg viewBox="0 0 16 20" width="16" height="20"><path d="M1.5 1.2v14.2l3.6-3.3 2.3 5.3 2.4-1-2.3-5.2h4.9z" /></svg>
    </span>
  )
}

// The customer's screen: they press Pay, the payment fails, and the error
// now carries a code. The window is pinned to the corner and runs off the
// edges of its panel.
function CodeDemo({ d, caption, mark }) {
  return (
    <Reveal className="demo-code" crop caption={caption} mark={mark} end={4300} role="img" aria-label={`A checkout screen. After Pay now is pressed, the error reads: ${d.message} ${d.codeLabel}: ${d.code}.`}>
      <div className="win" aria-hidden="true">
        <div className="win-bar"><i /><i /><i /><span>{d.window}</span></div>
        <div className="win-body">
          <div className="bars"><Lines widths={[46, 70, 58]} /></div>
          <div className="pay-wrap">
            <span className="pay" data-step="" style={{ '--d': 1750 }}><span>{d.button}</span></span>
            <Pointer className="to-pay" delay={450} />
          </div>
          <div className="alert" data-step="" style={{ '--d': 2000 }}>
            <p>{d.message}</p>
            <p className="alert-code"><span>{d.codeLabel}</span><b><Roll text={d.code} delay={2750} /></b></p>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

// A ticket carrying the code, copied across to the one command that finds
// its place.
function LookupDemo({ d, caption }) {
  return (
    <Reveal className="demo-lookup" caption={caption} end={5200} role="img" aria-label={`A support ticket reads: ${d.said} ${d.code}. Running ${d.command} answers with ${d.rows.map((r) => r.join(' ')).join(', ')}.`}>
      <div className="stack" aria-hidden="true">
        <div className="card ticket">
          <span className="eyebrow">{d.ticket}</span>
          <p>{d.said}<b className="chip" data-step="" style={{ '--d': 1500 }}>{d.code}<Pointer className="to-chip" delay={400} /></b></p>
        </div>
        <span className="wire" data-step="" style={{ '--d': 1900 }} />
        <div className="card term">
          <p className="cmd"><span>$</span> <span className="typed" data-step="" style={{ '--d': 2700, '--n': d.command.length }}>{d.command}</span></p>
          {d.rows.map(([k, v], i) => (
            <p key={k} className={`out${i === 0 ? ' hot' : ''}`} {...at(3900 + i * 170)}><span>{k}</span><b>{v}</b></p>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

// The same code before and after a file move and a reworded message.
function StableDemo({ d, caption }) {
  return (
    <Reveal className="demo-stable" caption={caption} end={3000} role="img" aria-label={`The file ${d.before.file} is renamed to ${d.after.file} and its message reworded, but the code ${d.code} stays the same.`}>
      <div className="card" aria-hidden="true">
        <p className="line-swap">
          <span className="eyebrow">File</span>
          <span className="swap-cell">
            <b className="was" style={{ '--d': 700 }}>{d.before.file}</b>
            <b className="now" {...at(700)}>{d.after.file}</b>
          </span>
        </p>
        <p className="line-swap">
          <span className="eyebrow">Message</span>
          <span className="swap-cell">
            <b className="was" style={{ '--d': 1300 }}>{d.before.message}</b>
            <b className="now" {...at(1300)}>{d.after.message}</b>
          </span>
        </p>
        <p className="line-swap keep">
          <span className="eyebrow">Code</span>
          <b className="chip pop" data-step="" style={{ '--d': 2050 }}>{d.code}</b>
          <em data-step="" style={{ '--d': 2150 }}>{d.note}</em>
        </p>
      </div>
    </Reveal>
  )
}

const demos = { code: CodeDemo, lookup: LookupDemo, stable: StableDemo }

export default function Demo({ name, data, caption, mark }) {
  const Component = demos[name]
  return <Component d={data} caption={caption} mark={mark} />
}
