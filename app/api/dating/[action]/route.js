import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { query } from '@/lib/db'

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production'
const COOKIE = 'od_session'
const MAX_AGE = 60 * 60 * 24 * 30

const clean = (v, max) => String(v == null ? '' : v).trim().slice(0, max)

function publicMember(row) {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    gender: row.gender,
    lookingFor: row.looking_for,
    birthYear: row.birth_year,
    country: row.country,
    town: row.town,
    about: row.about,
    photoUrl: row.photo_url,
  }
}

function setSession(res, id) {
  const token = jwt.sign({ dm: id }, SECRET, { expiresIn: MAX_AGE })
  res.cookies.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  })
  return res
}

function memberIdFrom(request) {
  const token = request.cookies.get(COOKIE)?.value
  if (!token) return null
  try {
    const p = jwt.verify(token, SECRET)
    return p && p.dm ? Number(p.dm) : null
  } catch {
    return null
  }
}

function fail(message, status = 400) {
  return NextResponse.json({ success: false, error: message }, { status })
}

function readProfile(body) {
  const displayName = clean(body.displayName, 60)
  const gender = clean(body.gender, 10)
  const lookingFor = clean(body.lookingFor, 10)
  const birthYear = parseInt(body.birthYear, 10)
  const country = clean(body.country, 80)
  const town = clean(body.town, 80)
  const about = clean(body.about, 600)
  let photoUrl = clean(body.photoUrl, 500)

  if (!displayName) return { error: 'Please enter your name.' }
  if (!['man', 'woman'].includes(gender)) return { error: 'Please choose man or woman.' }
  if (!['men', 'women'].includes(lookingFor)) return { error: 'Please choose who you want to meet.' }
  const thisYear = new Date().getFullYear()
  if (!birthYear || birthYear > thisYear - 18 || birthYear < thisYear - 100) {
    return { error: 'You must be 18 or older to join.' }
  }
  if (photoUrl && !/^https:\/\//i.test(photoUrl)) photoUrl = ''

  return { value: { displayName, gender, lookingFor, birthYear, country, town, about, photoUrl } }
}

export async function GET(request, { params }) {
  const { action } = await params
  if (action !== 'me') return fail('Not found', 404)
  const id = memberIdFrom(request)
  if (!id) return fail('Please log in.', 401)
  const r = await query('SELECT * FROM dating_members WHERE id = $1 AND is_active = true', [id])
  if (!r.rows[0]) return fail('Please log in.', 401)
  return NextResponse.json({ success: true, member: publicMember(r.rows[0]) })
}

export async function POST(request, { params }) {
  const { action } = await params
  try {
    if (action === 'logout') {
      const res = NextResponse.json({ success: true })
      res.cookies.set(COOKIE, '', { path: '/', maxAge: 0 })
      return res
    }

    const body = await request.json()

    if (action === 'register') {
      const email = clean(body.email, 200).toLowerCase()
      const password = String(body.password || '')
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter a valid email address.')
      if (password.length < 8) return fail('Your password must have at least 8 characters.')
      if (body.consent !== true) {
        return fail('Please confirm that you are 18 or older and accept the privacy policy.')
      }
      const p = readProfile(body)
      if (p.error) return fail(p.error)
      const v = p.value

      const hash = await bcrypt.hash(password, 10)
      const ins = await query(
        `INSERT INTO dating_members (email, password_hash, display_name, gender, looking_for, birth_year, country, town, about, photo_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         ON CONFLICT DO NOTHING
         RETURNING *`,
        [email, hash, v.displayName, v.gender, v.lookingFor, v.birthYear, v.country || null, v.town || null, v.about || null, v.photoUrl || null]
      )
      if (!ins.rows[0]) return fail('This email is already registered. Please log in.', 409)
      return setSession(NextResponse.json({ success: true, member: publicMember(ins.rows[0]) }), ins.rows[0].id)
    }

    if (action === 'login') {
      const email = clean(body.email, 200).toLowerCase()
      const password = String(body.password || '')
      const r = await query('SELECT * FROM dating_members WHERE LOWER(email) = $1', [email])
      const row = r.rows[0]
      const ok = row && row.is_active && (await bcrypt.compare(password, row.password_hash))
      if (!ok) return fail('Email or password is not correct.', 401)
      return setSession(NextResponse.json({ success: true, member: publicMember(row) }), row.id)
    }

    if (action === 'profile') {
      const id = memberIdFrom(request)
      if (!id) return fail('Please log in.', 401)
      const p = readProfile(body)
      if (p.error) return fail(p.error)
      const v = p.value
      const r = await query(
        `UPDATE dating_members
         SET display_name = $2, gender = $3, looking_for = $4, birth_year = $5, country = $6, town = $7, about = $8, photo_url = $9
         WHERE id = $1 AND is_active = true
         RETURNING *`,
        [id, v.displayName, v.gender, v.lookingFor, v.birthYear, v.country || null, v.town || null, v.about || null, v.photoUrl || null]
      )
      if (!r.rows[0]) return fail('Please log in.', 401)
      return NextResponse.json({ success: true, member: publicMember(r.rows[0]) })
    }

    return fail('Not found', 404)
  } catch (error) {
    return fail('Something went wrong. Please try again.', 500)
  }
}
