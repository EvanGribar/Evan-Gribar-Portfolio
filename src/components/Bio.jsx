'use client'

import { Collapsible, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { profile } from '../content.js'
import { Drop } from './ExpandRow.jsx'
import { Plus } from './Rows.jsx'

// The bio is an "About" group, so it shares the label column with the lists
// below. Like a job row, the whole intro is the button that opens the rest.
export default function Bio() {
  return (
    <Collapsible render={<section />} className="group bio" data-in style={{ '--i': 1 }} aria-labelledby="g-About">
      <h2 id="g-About">About</h2>
      <div className="bio-body">
        <p>
          <CollapsibleTrigger className="more">{profile.intro}<Plus /></CollapsibleTrigger>
        </p>
        <Drop paragraphs={profile.more} />
      </div>
    </Collapsible>
  )
}
