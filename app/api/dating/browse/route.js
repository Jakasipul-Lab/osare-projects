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

    const r = await query(
      `SELECT id, display_name, birth_year, country, town, about, photo_url
       FROM dating_members
       WHERE is_active = true AND id <> $1 AND gender = $2 AND looking_for = $3
       ORDER BY created_at DESC
       LIMIT 60`,
      [id, wantGender, theirLooking]
    )

    const year = new Date().getFullYear()
    const people = r.rows.map((p) => ({
      id: p.id,
      name: p.display_name,
      age: p.birth_year ? year - p.birth_year : null,
      country: p.country,
      town: p.town,
      about: p.about,
      photoUrl: p.photo_url,
    }))
    return NextResponse.json({ success: true, people })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
