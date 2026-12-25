import { NextResponse } from 'next/server'
import { notifyOwner } from '@/lib/notify'

const clip = (v, n) => String(v == null ? '' : v).trim().slice(0, n)

export async function POST(request) {
  try {
    const data = await request.json()
    const name = clip(data.name, 200)
    const email = clip(data.email, 200)
    const phone = clip(data.phone, 100)
    const message = clip(data.message, 3000)

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: 'Missing fields' }, { status: 400 })
    }

    // Always keep a copy in the server log as a backup.
    console.log('Contact:', { name, email, phone, message })

    const isListing = message.startsWith('LIST MY COMPANY REQUEST')
    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'not given'}`,
      '',
      ...message.split('\n'),
    ]

    try {
      await notifyOwner(isListing ? 'New company listing request' : 'New contact message', lines)
    } catch (e) {
      console.error('Contact alert failed:', e && e.message)
    }

    return NextResponse.json({ success: true, message: 'Message received' })
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Something went wrong' }, { status: 500 })
  }
}
