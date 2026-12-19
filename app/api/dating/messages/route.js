import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { query } from '@/lib/db'

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production'

const RISKY = [
  'western union', 'moneygram', 'gift card', 'giftcard', 'send me money', 'send money',
  'bitcoin', 'crypto', 'wire transfer', 'mpesa me', 'send me airtime', 'i need money',
]

function memberIdFrom(request) {
  const token = request.cookies.get('od_session')?.value
  if (!token) return null
  try {
    const p = jwt.verify(token, SECRET)
    return p && p.dm ? Number(p.dm) : null
  } catch {
    return null
  }
}

const fail = (message, status = 400) =>
  NextResponse.json({ success: false, error: message }, { status })

async function isBlocked(a, b) {
  const r = await query(
    `SELECT 1 FROM dating_blocks
     WHERE (blocker_id = $1 AND blocked_id = $2) OR (blocker_id = $2 AND blocked_id = $1)
     LIMIT 1`,
    [a, b]
  )
  return r.rows.length > 0
}

export async function GET(request) {
  try {
    const me = memberIdFrom(request)
    if (!me) return fail('Please log in.', 401)

    const withId = parseInt(new URL(request.url).searchParams.get('with'), 10)

    if (withId) {
      const u = await query(
        'SELECT id, display_name, photo_url FROM dating_members WHERE id = $1 AND is_active = true',
        [withId]
      )
      if (!u.rows[0]) return fail('This member is not available.', 404)
      if (await isBlocked(me, withId)) return fail('This conversation is not available.', 403)

      const msgs = await query(
        `SELECT id, from_id, body, created_at FROM dating_messages
         WHERE (from_id = $1 AND to_id = $2) OR (from_id = $2 AND to_id = $1)
         ORDER BY created_at ASC LIMIT 300`,
        [me, withId]
      )
      await query(
        'UPDATE dating_messages SET read_at = NOW() WHERE to_id = $1 AND from_id = $2 AND read_at IS NULL',
        [me, withId]
      )
      return NextResponse.json({
        success: true,
        me,
        other: { id: u.rows[0].id, name: u.rows[0].display_name, photoUrl: u.rows[0].photo_url },
        messages: msgs.rows.map((m) => ({ id: m.id, mine: Number(m.from_id) === me, body: m.body, at: m.created_at })),
      })
    }

    const list = await query(
      `SELECT DISTINCT ON (partner) partner, body, created_at, from_id
       FROM (
         SELECT CASE WHEN from_id = $1 THEN to_id ELSE from_id END AS partner, body, created_at, from_id
         FROM dating_messages WHERE from_id = $1 OR to_id = $1
       ) t
       ORDER BY partner, created_at DESC`,
      [me]
    )
    const ids = list.rows.map((r) => Number(r.partner))
    let names = {}
    let unread = {}
    if (ids.length) {
      const n = await query(
        `SELECT id, display_name, photo_url FROM dating_members
         WHERE id = ANY($1::bigint[]) AND is_active = true
           AND id NOT IN (SELECT blocked_id FROM dating_blocks WHERE blocker_id = $2
                          UNION SELECT blocker_id FROM dating_blocks WHERE blocked_id = $2)`,
        [ids, me]
      )
      n.rows.forEach((r) => { names[Number(r.id)] = r })
      const un = await query(
        `SELECT from_id, COUNT(*)::int AS c FROM dating_messages
         WHERE to_id = $1 AND read_at IS NULL GROUP BY from_id`,
        [me]
      )
      un.rows.forEach((r) => { unread[Number(r.from_id)] = r.c })
    }
    const conversations = list.rows
      .filter((r) => names[Number(r.partner)])
      .map((r) => ({
        id: Number(r.partner),
        name: names[Number(r.partner)].display_name,
        photoUrl: names[Number(r.partner)].photo_url,
        last: r.body.length > 80 ? r.body.slice(0, 80) + '...' : r.body,
        at: r.created_at,
        unread: unread[Number(r.partner)] || 0,
      }))
      .sort((a, b) => new Date(b.at) - new Date(a.at))
    return NextResponse.json({ success: true, conversations })
  } catch (error) {
    return fail('Something went wrong. Please try again.', 500)
  }
}

export async function POST(request) {
  try {
    const me = memberIdFrom(request)
    if (!me) return fail('Please log in.', 401)
    const body = await request.json()
    const action = String(body.action || 'send')
    const to = parseInt(body.to, 10)
    if (!to || to === me) return fail('This member is not available.')

    const target = await query('SELECT id FROM dating_members WHERE id = $1 AND is_active = true', [to])
    if (!target.rows[0]) return fail('This member is not available.', 404)

    if (action === 'block') {
      await query(
        'INSERT INTO dating_blocks (blocker_id, blocked_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [me, to]
      )
      return NextResponse.json({ success: true })
    }

    if (action === 'report') {
      const reason = String(body.reason || '').trim().slice(0, 300)
      await query('INSERT INTO dating_reports (reporter_id, reported_id, reason) VALUES ($1, $2, $3)', [me, to, reason || null])
      const c = await query('SELECT COUNT(DISTINCT reporter_id)::int AS n FROM dating_reports WHERE reported_id = $1', [to])
      const n = c.rows[0].n
      await query('UPDATE dating_members SET report_count = $2, is_active = CASE WHEN $2 >= 3 THEN false ELSE is_active END WHERE id = $1', [to, n])
      await query(
        'INSERT INTO dating_blocks (blocker_id, blocked_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [me, to]
      )
      return NextResponse.json({ success: true })
    }

    if (action !== 'send') return fail('Not found', 404)

    const text = String(body.body || '').trim().slice(0, 1000)
    if (!text) return fail('Please write a message.')
    const lower = text.toLowerCase()
    if (RISKY.some((w) => lower.includes(w))) {
      return fail('For your safety, messages asking for money or gifts are not allowed. Never send money to someone you met online.')
    }
    if (await isBlocked(me, to)) return fail('You cannot message this member.', 403)

    const rate = await query(
      "SELECT COUNT(*)::int AS n FROM dating_messages WHERE from_id = $1 AND created_at > NOW() - INTERVAL '1 hour'",
      [me]
    )
    if (rate.rows[0].n >= 30) return fail('You are sending messages very fast. Please wait a little.', 429)

    await query('INSERT INTO dating_messages (from_id, to_id, body) VALUES ($1, $2, $3)', [me, to, text])
    return NextResponse.json({ success: true })
  } catch (error) {
    return fail('Something went wrong. Please try again.', 500)
  }
}
