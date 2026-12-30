import { NextResponse } from 'next/server'
import { isAdminRequest } from '@/lib/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// OSARE AI post writer. Admin only. Writes nothing to the database.
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash'

const INSTRUCTIONS = `You write short social media posts for OSARE (easafariroutes.com), a directory that connects travellers with local East Africa operators. Write exactly 5 NEW posts: 3 in English (for Facebook followers in the US) and 2 in German (for X and Threads, use the polite form Sie only if you address the reader directly).
Use ONLY these facts, never anything else:
- Kilimanjaro via the Lemosho Route: 10 days, summit at 5,895 m.
- No price: do not mention any price. The current price is on the page behind the link.
- A locally owned team in Moshi, Tanzania.
- Included: 2 hotel nights in Moshi, airport and gate transfers, guides, porters and cook, park and rescue fees, tents, all meals and purified water on the mountain, emergency oxygen.
- Not included: flights, visa, insurance, tips.
- The drier months are January to March and June to October.
- Travellers can send a free request through the OSARE page; the operator confirms availability and the final price.
Rules: every post must be different in angle and opening from typical earlier posts (for example a question, a short tip, a what-is-included list, a month advice). Plain text only: no markdown, no asterisks, no emojis. Never invent prices, dates, reviews, numbers, guarantees or promises. Never mention AI. Put the word [link] exactly once in every post, usually at the end before any hashtags. German posts end with the hashtags #Kilimandscharo #Tansania. Keep each English post under 300 characters and each German post under 280 characters.
Output format, nothing else: each post starts with EN: or DE: followed by the text, and posts are separated by a line that contains only ---`

export async function POST(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Admin login required' }, { status: 401 })
  }
  const key = process.env.GEMINI_API_KEY
  if (!key) {
    return NextResponse.json({ error: 'The AI key is not set on the server.' }, { status: 503 })
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: INSTRUCTIONS }] },
          contents: [{ role: 'user', parts: [{ text: `Write the 5 posts now. Variation seed: ${Date.now()}` }] }],
          // The AI also uses this limit for thinking, so it must be far above the length of the posts.
          generationConfig: { maxOutputTokens: 8000, temperature: 0.9 },
        }),
      }
    )
    if (!res.ok) {
      console.error('Post writer AI status', res.status)
      return NextResponse.json({ error: 'The AI could not answer just now. Try again in a minute.' }, { status: 502 })
    }
    const out = await res.json()
    const raw = (out?.candidates?.[0]?.content?.parts || [])
      .map((p) => p.text || '')
      .join('')
      .trim()

    const posts = raw
      .split(/^\s*---\s*$/m)
      .map((chunk) => chunk.trim())
      .map((chunk) => {
        const m = chunk.match(/^(EN|DE)\s*:\s*([\s\S]+)$/i)
        return m ? { lang: m[1].toUpperCase(), text: m[2].trim() } : null
      })
      .filter(Boolean)

    if (!posts.length) {
      return NextResponse.json({ error: 'The AI returned no posts. Try again.' }, { status: 502 })
    }
    return NextResponse.json({ posts })
  } catch (error) {
    console.error('Post writer failed')
    return NextResponse.json({ error: 'The posts could not be created.' }, { status: 500 })
  }
}
