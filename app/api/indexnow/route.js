import sitemap from '@/app/sitemap'

// Tells Bing (and the other search engines that use IndexNow) about new and changed pages.
// Open /api/indexnow after a deploy: sends the pages changed in the last 7 days, taken from the sitemap dates.
// Open /api/indexnow?all=1 once at the start: sends every page.
// The key is public on purpose. It must match the file public/<key>.txt.

export const dynamic = 'force-dynamic'

const HOST = 'www.easafariroutes.com'
const KEY = '211a7e36ba4c48a49e570f47df472764'
const DAYS = 7
const WAIT_MINUTES = 10

let lastSent = 0

const answer = (text, status = 200) =>
  new Response(text, {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' },
  })

export async function GET(request) {
  if (Date.now() - lastSent < WAIT_MINUTES * 60 * 1000) {
    return answer(`Already sent. You can send again ${WAIT_MINUTES} minutes after the last time.`)
  }

  const all = new URL(request.url).searchParams.get('all') === '1'
  const since = Date.now() - DAYS * 24 * 60 * 60 * 1000

  const pages = await sitemap()
  const urlList = [
    ...new Set(pages.filter((p) => all || new Date(p.lastModified).getTime() >= since).map((p) => p.url)),
  ].slice(0, 10000)

  if (!urlList.length) return answer(`Nothing to send: no page changed in the last ${DAYS} days.`)

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(15000),
    })

    if (res.status === 200 || res.status === 202) {
      lastSent = Date.now()
      return answer(`Done. ${urlList.length} pages sent to Bing.\n\n${urlList.join('\n')}`)
    }
    return answer(`Bing did not accept it (code ${res.status}). Please send this message to your developer.`, 502)
  } catch (e) {
    console.error('IndexNow failed:', e)
    return answer('Bing could not be reached. Please try again in a few minutes.', 502)
  }
}
