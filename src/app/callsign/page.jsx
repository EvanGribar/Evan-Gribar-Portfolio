import Callsign from '../../components/Callsign.jsx'
import { profile } from '../../content.js'
import { callsign } from '../../callsign.js'

export const metadata = {
  title: `${callsign.title} | ${profile.name}`,
  description: callsign.description,
  alternates: { canonical: callsign.path },
  openGraph: { title: `${callsign.title} | ${profile.name}`, description: callsign.description, type: 'article', url: callsign.path },
}

export default function Page() {
  return (
    <>
      {/* Without script the demos would wait on their first frame forever. */}
      <noscript><style>{'.demo [data-step],.demo .was,.demo .replay{animation:none!important}.demo .cur{display:none}'}</style></noscript>
      <Callsign />
    </>
  )
}
