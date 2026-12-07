import { llmsTxt } from '../../lib/about.js'

// /llms.txt: the whole page as Markdown for language models and agents, built
// at deploy time from content.js. See https://llmstxt.org.
export const dynamic = 'force-static'

export function GET() {
  return new Response(llmsTxt(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
