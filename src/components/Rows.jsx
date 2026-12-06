import CopyButton from './CopyButton.jsx'

// The parts of a row that never change once rendered. They render on the
// server, so none of this ships as client JavaScript; ExpandRow.jsx and
// CopyButton.jsx are the interactive pieces.

// The + after a row's label, which turns into × while the row is open.
export function Plus() {
  return (
    <svg className="plus" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M5 1.5v7M1.5 5h7" />
    </svg>
  )
}

export function Label({ name, note, trailing = null }) {
  return (
    <>
      <span className="name">{name}</span>
      {note && <><span className="comma">, </span><span className="note">{note}{trailing}</span></>}
    </>
  )
}

export function Group({ label, index, children }) {
  return (
    <section className="group" data-in style={{ '--i': index }} aria-labelledby={`g-${label}`}>
      <h2 id={`g-${label}`}>{label}</h2>
      <div className="list">
        <ul>{children}</ul>
      </div>
    </section>
  )
}

// A row that links out, with an optional Copy button for item.copy.
export function LinkRow({ item }) {
  const external = item.href.startsWith('http')
  return (
    <li>
      <div className="line">
        <a className="hit" href={item.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          <Label name={item.name} note={item.note} />
        </a>
        {item.copy && <CopyButton value={item.copy} />}
      </div>
    </li>
  )
}
