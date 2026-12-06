import { Separator } from '@ui-sdk/react/separator'
import { profile, work, education, leadership, elsewhere } from '../content.js'
import Bio from './Bio.jsx'
import ExpandRow from './ExpandRow.jsx'
import Seen from './Seen.jsx'
import Status from './Status.jsx'
import { Group, LinkRow } from './Rows.jsx'

// A server component: the page's text and structure render to HTML once, and
// only the interactive parts (Status, Bio, ExpandRow, CopyButton, Separator,
// Seen) hydrate in the browser. conditions is the weather the page was built
// with, if it loaded (see app/page.jsx).
export default function Home({ conditions = null }) {
  return (
    <div className="frame">
      <Seen />
      <a className="skip-link" href="#main">Skip to content</a>
      <main className="home" id="main">
        <header className="head" data-in style={{ '--i': 0 }}>
          <Separator decorative className="rule" />
          <h1>{profile.name}</h1>
          <Status initial={conditions} />
        </header>

        <Bio />

        <Group label="Work" index={3}>
          {work.map((item) => <ExpandRow key={item.name} item={item} />)}
        </Group>

        <Group label="Education" index={5}>
          {education.map((item) => <ExpandRow key={item.name} item={item} />)}
        </Group>

        <Group label="Leadership" index={7}>
          {leadership.map((item) => <ExpandRow key={item.name} item={item} />)}
        </Group>

        <Group label="Elsewhere" index={9}>
          {elsewhere.map((item) => <LinkRow key={item.name} item={item} />)}
        </Group>
      </main>
    </div>
  )
}
