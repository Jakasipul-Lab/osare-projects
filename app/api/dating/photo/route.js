import { NextResponse } from 'next/server'
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { query } from '@/lib/db'

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production'
const MAX_BYTES = 2.5 * 1024 * 1024


const sha256hex = (data) => crypto.createHash('sha256').update(data).digest('hex')
const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest()

function signPut({ endpoint, bucket, key, body, contentType, accessKeyId, secretAccessKey, now = new Date() }) {
  const base = String(endpoint).replace(/\/+$/, '')
  const host = new URL(base).host
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '')
  const dateStamp = amzDate.slice(0, 8)
  const payloadHash = sha256hex(body)
  const path = `/${bucket}/${key}`

  const canonicalHeaders =
    `content-type:${contentType}\nhost:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`
  const signedHeaders = 'content-type;host;x-amz-content-sha256;x-amz-date'
  const canonicalRequest = ['PUT', path, '', canonicalHeaders, signedHeaders, payloadHash].join('\n')

  const scope = `${dateStamp}/auto/s3/aws4_request`
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256hex(canonicalRequest)].join('\n')

  const kDate = hmac('AWS4' + secretAccessKey, dateStamp)
  const kRegion = hmac(kDate, 'auto')
  const kService = hmac(kRegion, 's3')
  const kSigning = hmac(kService, 'aws4_request')
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex')

  return {
    url: base + path,
    headers: {
      'Content-Type': contentType,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      Authorization: `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
    },
  }
}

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

export async function POST(request) {
  try {
    const id = memberIdFrom(request)
    if (!id) return fail('Please log in.', 401)

    const endpoint = String(process.env.R2_ENDPOINT || '').trim()
    const bucket = String(process.env.R2_BUCKET || '').trim()
    const accessKeyId = String(process.env.R2_ACCESS_KEY_ID || '').trim()
    const secretAccessKey = String(process.env.R2_SECRET_ACCESS_KEY || '').trim()
    const publicUrl = String(process.env.R2_PUBLIC_URL || '').trim().replace(/\/+$/, '')
    if (!endpoint || !bucket || !accessKeyId || !secretAccessKey || !publicUrl) {
      return fail('Photo upload is not set up yet.', 500)
    }

    const body = Buffer.from(await request.arrayBuffer())
    if (!body.length) return fail('Please choose a photo.')
    if (body.length > MAX_BYTES) return fail('This photo is too large. Please choose a smaller one.')
    const isJpeg = body[0] === 0xff && body[1] === 0xd8 && body[2] === 0xff
    if (!isJpeg) return fail('Please choose a JPG photo.')

    const key = `members/${id}-${Date.now()}.jpg`
    const signed = signPut({ endpoint, bucket, key, body, contentType: 'image/jpeg', accessKeyId, secretAccessKey })
    const res = await fetch(signed.url, { method: 'PUT', headers: signed.headers, body })
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      const code = (text.match(/<Code>([^<]+)<\/Code>/) || [])[1] || ''
      return fail('The photo could not be saved (storage answered ' + res.status + (code ? ', ' + code : '') + ').', 502)
    }

    const photoUrl = `${publicUrl}/${key}`
    await query('UPDATE dating_members SET photo_url = $2 WHERE id = $1 AND is_active = true', [id, photoUrl])
    return NextResponse.json({ success: true, photoUrl })
  } catch (error) {
    return fail('Upload problem: ' + String(error && error.message ? error.message : error).slice(0, 160), 500)
  }
}
