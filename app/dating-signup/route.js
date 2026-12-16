import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function POST(request) {
  try {
    const body = await request.json()

    // Hidden field: real people leave it empty, bots fill it in.
    if (body.website) {
      return NextResponse.json({ success: true })
    }

    const name = String(body.name || '').trim().slice(0, 100)
    const email = String(body.email || '').trim().toLowerCase().slice(0, 200)
    const country = String(body.country || '').trim().slice(0, 80)
    const ageGroup = String(body.ageGroup || '').trim().slice(0, 30)
    const consent = body.consent === true

    if (!name) {
      return NextResponse.json({ success: false, error: 'Please enter your name.' }, { status: 400 })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 })
    }
    if (!consent) {
      return NextResponse.json(
        { success: false, error: 'Please confirm that you are 18 or older and accept the privacy policy.' },
        { status: 400 }
      )
    }

    await query(
      'INSERT INTO dating_signups (name, email, country, age_group, consent) VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING',
      [name, email, country || null, ageGroup || null, true]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
