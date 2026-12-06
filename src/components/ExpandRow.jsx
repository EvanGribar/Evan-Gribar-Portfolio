'use client'

import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Label, Plus } from './Rows.jsx'

// A Collapsible panel of paragraphs. Its height, soft bottom edge and the
// text's fade all animate in CSS (see .drop in globals.css).
export function Drop({ paragraphs }) {
  return (
    <CollapsiblePanel className="drop">
      <div className="drop-inner">
        {paragraphs.map((text, n) => <p key={n} style={{ '--n': n }}>{text}</p>)}
      </div>
    </CollapsiblePanel>
  )
}

// A row that opens to show item.detail.
export default function ExpandRow({ item }) {
  return (
    <Collapsible render={<li />}>
      <div className="line">
        <CollapsibleTrigger className="hit">
          <Label name={item.name} note={item.note} trailing={<Plus />} />
        </CollapsibleTrigger>
        {item.when && <span className="when">{item.when}</span>}
      </div>
      <Drop paragraphs={item.detail} />
    </Collapsible>
  )
}
