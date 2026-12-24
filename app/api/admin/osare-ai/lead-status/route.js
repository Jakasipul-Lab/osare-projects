import { NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { isAdminRequest } from '@/lib/auth'

export const dynamic = 'force-dynamic'

// Lets the admin mark what happened to an enquiry.
// pending = new, replied = vendor answered, booked = became a booking,
// no_reply = nobody answered, test = your own test (not counted in the numbers).
const ALLOWED = ['pending', 'replied', 'booked', 'no_reply', 'test']

export async function POST(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ success: false, error: 'Admin login required' }, { status: 401 })
  }
  try {
    const body = await request.json()
    const code = String(body.code || '').trim()
    const status = String(body.status || '').trim()
    if (!code) {
      return NextResponse.json({ success: false, error: 'Code is required' }, { status: 400 })
    }
    if (!ALLOWED.includes(status)) {
      return NextResponse.json({ success: false, error: 'Unknown status' }, { status: 400 })
    }
    // A paid enquiry is never changed back by accident.
    const result = await query(
      "UPDATE leads SET commission_status = $1 WHERE code = $2 AND COALESCE(commission_status, '') <> 'paid' RETURNING code, commission_status",
      [status, code]
    )
    if (result.rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Enquiry not found, or already paid' }, { status: 404 })
    }
    return NextResponse.json({ success: true, lead: result.rows[0] })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Could not save the status' }, { status: 500 })
  }
}
