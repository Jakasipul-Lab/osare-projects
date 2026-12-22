import crypto from 'crypto'

// Reads Search Console numbers with a read-only service account.
// Server only. The key lives in the GOOGLE_SC_KEY environment variable.

const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly'
const TOKEN_URL = 'https://oauth2.googleapis.com/token'

export function readKey() {
  const raw = String(process.env.GOOGLE_SC_KEY || '').trim()
  if (!raw) return null
  let text = raw
  if (!raw.startsWith('{')) {
    try { text = Buffer.from(raw, 'base64').toString('utf8') } catch { return null }
  }
  try {
    const key = JSON.parse(text)
    if (!key.client_email || !key.private_key) return null
    return key
  } catch {
    return null
  }
}

// Says in plain words why the key cannot be used. Never shows the key itself.
export function keyProblem() {
  const value = process.env.GOOGLE_SC_KEY
  if (value === undefined) return 'GOOGLE_SC_KEY does not exist on the running server. Either the deploy is not finished yet or the name is different.'
  const raw = String(value).trim()
  if (!raw) return 'GOOGLE_SC_KEY exists but is empty.'
  let text = raw
  if (!raw.startsWith('{')) {
    try { text = Buffer.from(raw, 'base64').toString('utf8') } catch { return 'GOOGLE_SC_KEY could not be decoded.' }
  }
  let key
  try { key = JSON.parse(text) } catch {
    return 'GOOGLE_SC_KEY is there (' + raw.length + ' characters, first character "' + raw[0] + '") but it is not a readable key. It was probably cut off or changed when pasted.'
  }
  if (!key.client_email) return 'The key is readable but has no client_email.'
  if (!key.private_key) return 'The key is readable but has no private_key.'
  return ''
}

function b64url(input) {
  return Buffer.from(input).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
}

export function signJwt(key, nowSeconds) {
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = b64url(JSON.stringify({
    iss: key.client_email,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: nowSeconds,
    exp: nowSeconds + 3600,
  }))
  const unsigned = `${header}.${claims}`
  const signature = crypto.createSign('RSA-SHA256').update(unsigned).sign(key.private_key)
  return `${unsigned}.${b64url(signature)}`
}

async function accessToken(key) {
  const assertion = signJwt(key, Math.floor(Date.now() / 1000))
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }),
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.access_token) {
    throw new Error('Google sign-in failed: ' + (data.error_description || data.error || res.status))
  }
  return data.access_token
}

function isoDay(d) {
  return d.toISOString().slice(0, 10)
}

export function dateRange(days = 28, lagDays = 3, now = new Date()) {
  const end = new Date(now.getTime() - lagDays * 86400000)
  const start = new Date(end.getTime() - (days - 1) * 86400000)
  return { startDate: isoDay(start), endDate: isoDay(end) }
}

export async function searchAnalytics(site, body) {
  const key = readKey()
  if (!key) throw new Error('NOT_CONFIGURED')
  const token = await accessToken(key)
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = (data.error && data.error.message) || String(res.status)
    const err = new Error(msg)
    err.status = res.status
    throw err
  }
  return data.rows || []
}

// Turns raw rows into short, rule-based opportunities. No guessing, only the numbers.
export function findOpportunities(rows) {
  const items = rows.map((r) => ({
    query: r.keys[0],
    page: r.keys[1] || '',
    clicks: r.clicks || 0,
    impressions: r.impressions || 0,
    ctr: r.ctr || 0,
    position: r.position || 0,
  }))

  const near = items
    .filter((r) => r.position > 3.5 && r.position <= 20 && r.impressions >= 10)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15)
    .map((r) => ({
      ...r,
      advice: r.position <= 10
        ? 'On page one but low down. Add the exact words of this search to the page title and first paragraph.'
        : 'On page two. Strengthen this page: more detail, clearer title, and a link to it from your homepage or guides.',
    }))

  const unseen = items
    .filter((r) => r.clicks === 0 && r.impressions >= 20 && r.position <= 12)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15)
    .map((r) => ({
      ...r,
      advice: 'People see this result but nobody clicks. Rewrite the page title and description so they answer this search directly.',
    }))

  const winners = items
    .filter((r) => r.clicks > 0)
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 10)

  return { near, unseen, winners }
}
