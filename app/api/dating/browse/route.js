import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { query } from '@/lib/db'

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production'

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

function ageParam(value) {
  const n = parseInt(value, 10)
  if (!Number.isFinite(n)) return null
  return Math.min(99, Math.max(18, n))
}

function textParam(value) {
  return String(value || '').trim().slice(0, 80)
}

function likePattern(term) {
  return `%${term.replace(/[\\%_]/g, '\\$&')}%`
}

export async function GET(request) {
  try {
    const id = memberIdFrom(request)
    if (!id) {
      return NextResponse.json({ success: false, error: 'Please log in.' }, { status: 401 })
    }
    const me = await query('SELECT gender, looking_for FROM dating_members WHERE id = $1 AND is_active = true', [id])
    const m = me.rows[0]
    if (!m) {
      return NextResponse.json({ success: false, error: 'Please log in.' }, { status: 401 })
    }

    const wantGender = m.looking_for === 'men' ? 'man' : 'woman'
    const theirLooking = m.gender === 'man' ? 'men' : 'women'

    const { searchParams } = new URL(request.url)
    const minAge = ageParam(searchParams.get('minAge'))
    const maxAge = ageParam(searchParams.get('maxAge'))
    const country = textParam(searchParams.get('country'))
    const town = textParam(searchParams.get('town'))

    const year = new Date().getFullYear()
    const base = 'is_active = true AND id <> $1 AND gender = $2 AND looking_for = $3'
    const baseParams = [id, wantGender, theirLooking]

    const conditions = [base]
    const params = [...baseParams]
    // Age is stored as a birth year: older means a smaller birth year.
    if (minAge !== null) {
      params.push(year - minAge)
      conditions.push(`birth_year <= $${params.length}`)
    }
    if (maxAge !== null) {
      params.push(year - maxAge)
      conditions.push(`birth_year >= $${params.length}`)
    }
    if (country) {
      params.push(country)
      conditions.push(`LOWER(country) = LOWER($${params.length})`)
    }
    if (town) {
      params.push(likePattern(town))
      conditions.push(`town ILIKE $${params.length}`)
    }

    const r = await query(
      `SELECT id, display_name, birth_year, country, town, about, photo_url
       FROM dating_members
       WHERE ${conditions.join(' AND ')}
       ORDER BY (photo_url IS NOT NULL) DESC, created_at DESC
       LIMIT 60`,
      params
    )

    // Countries that have matching members, so the country list only offers real choices.
    const c = await query(
      `SELECT DISTINCT country FROM dating_members
       WHERE ${base} AND country IS NOT NULL AND country <> ''
       ORDER BY country`,
      baseParams
    )

    const people = r.rows.map((p) => ({
      id: p.id,
      name: p.display_name,
      age: p.birth_year ? year - p.birth_year : null,
      country: p.country,
      town: p.town,
      about: p.about,
      photoUrl: p.photo_url,
    }))
    return NextResponse.json({ success: true, people, countries: c.rows.map((x) => x.country) })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
