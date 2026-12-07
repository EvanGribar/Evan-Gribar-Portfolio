import Lost from '../components/Lost.jsx'
import { notFound, profile } from '../content.js'

export const metadata = {
  title: `${notFound.title} | ${profile.name}`,
}

export default function NotFound() {
  return <Lost />
}
