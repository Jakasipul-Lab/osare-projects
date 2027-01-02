import { NextResponse } from 'next/server'
import { cachedQuery } from '@/lib/db'

export async function GET() {
  try {
    const result = await cachedQuery(
      'SELECT name, role, quote FROM testimonials WHERE approved = true ORDER BY created_at DESC LIMIT 6',
      [],
      1800
    )
    return NextResponse.json(result.rows)
  } catch (e) {
    return NextResponse.json([], { status: 200 })
  }
}
