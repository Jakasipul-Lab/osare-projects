import { NextResponse } from 'next/server'
import { isAdminRequest } from '@/lib/auth'
import { readKey, keyProblem, searchAnalytics, dateRange, findOpportunities } from '@/lib/searchConsole'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// OSARE AI: Search Console opportunities. Admin only. Reads numbers, writes nothing.
const SITE = String(process.env.GOOGLE_SC_SITE || 'https://www.easafariroutes.com/').trim()

export async function GET(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Admin login required' }, { status: 401 })
  }
  if (!readKey()) {
    return NextResponse.json({ error: keyProblem() || 'The Search Console key is not set on the server yet.' }, { status: 503 })
  }
  try {
    const range = dateRange(28, 3)
    const [totalRows, queryRows] = await Promise.all([
      searchAnalytics(SITE, { ...range }),
      searchAnalytics(SITE, { ...range, dimensions: ['query', 'page'], rowLimit: 500 }),
    ])
    const t = totalRows[0] || { clicks: 0, impressions: 0, ctr: 0, position: 0 }
    return NextResponse.json({
      site: SITE,
      range,
      totals: { clicks: t.clicks || 0, impressions: t.impressions || 0, ctr: t.ctr || 0, position: t.position || 0 },
      rowsRead: queryRows.length,
      ...findOpportunities(queryRows),
    })
  } catch (error) {
    const status = error && error.status
    let message = 'Search Console could not be read.'
    if (status === 403) message = 'Search Console says this robot account has no access to the property yet. Check the user list in Search Console.'
    else if (status === 404) message = 'Search Console cannot find this property. The site address in GOOGLE_SC_SITE must match exactly.'
    else if (error && error.message) message = error.message
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
