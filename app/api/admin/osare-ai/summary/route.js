import { NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { isAdminRequest } from '@/lib/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// OSARE AI weekly summary. Admin only. Reads numbers, writes nothing.
// No traveller names or phone numbers are sent to the AI, only codes and counts.
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash'

const INSTRUCTIONS = `You are the business assistant of OSARE (easafariroutes.com), a small East Africa safari directory run by one person, the CEO. Write a short weekly summary for him in plain English, about 150 words, plain text only: no markdown, no asterisks, no bullet symbols. Use exactly these four short parts, each starting with its label on its own line:
What changed
Possible tests
Follow-ups
Top 3 actions
Rules: use only the data given. Never invent numbers, names or reasons. An enquiry whose "same_number" is 2 or more may be a test or a repeat, so say "possible test". Real demand means different numbers. If there is little data, say so plainly. The goal of every action is a paid booking, so keep the actions practical and small.`

export async function POST(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Admin login required' }, { status: 401 })
  }
  const key = process.env.GEMINI_API_KEY
  if (!key) {
    return NextResponse.json({ error: 'The AI key is not set on the server.' }, { status: 503 })
  }

  try {
    // Enquiries marked as Test under "Latest enquiries" are left out everywhere.
    const [totals, recent, visits] = await Promise.all([
      query(`SELECT
               COUNT(*)::int AS total,
               COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS last7,
               COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '30 days')::int AS last30
             FROM leads
             WHERE COALESCE(commission_status, '') <> 'test'`),
      query(`SELECT code, listing_title, vendor, commission_status, created_at,
                    CASE WHEN traveler_phone IS NULL THEN 1
                         ELSE COUNT(*) OVER (PARTITION BY traveler_phone) END::int AS same_number
             FROM leads
             WHERE created_at >= NOW() - INTERVAL '30 days'
               AND COALESCE(commission_status, '') <> 'test'
             ORDER BY created_at DESC LIMIT 30`),
      query(`SELECT COUNT(*)::int AS n
             FROM page_visits
             WHERE created_at >= NOW() - INTERVAL '7 days' AND event = 'view'
               AND COALESCE(source, '') <> 'test'`)
        .catch(() => ({ rows: [{ n: null }] })),
    ])

    const t = totals.rows[0] || {}
    const lines = recent.rows.map((r) =>
      `${r.code} | ${String(r.created_at).slice(0, 10)} | ${r.vendor || 'unknown'} | ${r.listing_title || ''} | status ${r.commission_status || 'unknown'} | same_number ${r.same_number}`
    )

    const data = [
      `Today: ${new Date().toISOString().slice(0, 10)}`,
      `Enquiries in total: ${t.total || 0}`,
      `Enquiries last 7 days: ${t.last7 || 0}`,
      `Enquiries last 30 days: ${t.last30 || 0}`,
      `Page views last 7 days: ${visits.rows[0] && visits.rows[0].n != null ? visits.rows[0].n : 'unknown'}`,
      `Latest enquiries (code | date | vendor | listing | status | same_number):`,
      lines.length ? lines.join('\n') : 'none in the last 30 days',
    ].join('\n')

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: INSTRUCTIONS }] },
          contents: [{ role: 'user', parts: [{ text: data }] }],
          // The AI also uses this limit for thinking, so it must be far above the length of the report.
          generationConfig: { maxOutputTokens: 8000, temperature: 0.3 },
        }),
      }
    )
    if (!res.ok) {
      console.error('Summary AI status', res.status)
      return NextResponse.json({ error: 'The AI could not answer just now. Try again in a minute.' }, { status: 502 })
    }
    const out = await res.json()
    const candidate = out?.candidates?.[0]
    const summary = (candidate?.content?.parts || [])
      .filter((p) => !p.thought)
      .map((p) => p.text || '')
      .join('')
      .trim()
    if (candidate?.finishReason === 'MAX_TOKENS') {
      return NextResponse.json({ error: 'The report was cut off. Please press the button again.' }, { status: 502 })
    }
    if (!summary) {
      return NextResponse.json({ error: 'The AI returned no text. Try again.' }, { status: 502 })
    }
    return NextResponse.json({ summary, generatedAt: new Date().toISOString() })
  } catch (error) {
    console.error('Summary failed')
    return NextResponse.json({ error: 'The summary could not be created.' }, { status: 500 })
  }
}
