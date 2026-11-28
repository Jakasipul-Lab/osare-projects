'use client'

import { useState } from 'react'

const DEFAULT_LINK = 'https://www.easafariroutes.com/guides/tanzania/kilimanjaro'
const DE_LINK = 'https://www.easafariroutes.com/de/kilimandscharo'

export default function PostWriter() {
  const [posts, setPosts] = useState([])
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [copied, setCopied] = useState(-1)
  const [batch, setBatch] = useState('')

  async function run() {
    setBusy(true)
    setMsg('')
    try {
      const r = await fetch('/api/admin/osare-ai/posts', { method: 'POST', cache: 'no-store' })
      const j = await r.json()
      if (!r.ok) throw new Error(j.error || 'Could not write the posts')
      setBatch(String(Date.now()).slice(-6))
      setPosts(Array.isArray(j.posts) ? j.posts : [])
    } catch (e) {
      setMsg(e.message)
    } finally {
      setBusy(false)
    }
  }

  function finalText(p, i) {
    const german = p.lang === 'DE'
    const base = german ? DE_LINK : DEFAULT_LINK
    let link = base
    try {
      const u = new URL(base)
      u.searchParams.set('utm_source', german ? 'x-threads' : 'facebook')
      u.searchParams.set('utm_campaign', `ai-${batch}-${i + 1}`)
      link = u.toString()
    } catch (e) {}
    return p.text.includes('[link]') ? p.text.split('[link]').join(link) : `${p.text} ${link}`
  }

  async function copy(p, i) {
    const text = finalText(p, i)
    try {
      await navigator.clipboard.writeText(text)
    } catch (e) {
      try {
        const ta = document.createElement('textarea')
        ta.value = text
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        ta.remove()
      } catch (e2) {}
    }
    setCopied(i)
    setTimeout(() => setCopied(-1), 1500)
  }

  return (
    <section className="rounded-xl border border-slate-200 border-l-8 border-orange-500 bg-white p-5 shadow-md">
      <h2 className="text-lg font-bold text-blue-900">Write new posts</h2>
      <p className="mt-1 text-sm text-slate-500">The AI writes 3 English and 2 German posts for the Kilimanjaro offer. Read them, press Copy, and post. The tracked link is added for you.</p>
      <button
        type="button"
        onClick={run}
        disabled={busy}
        className="mt-3 rounded-md bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
      >
        {busy ? 'Writing...' : posts.length ? 'Write new ones' : 'Write new posts'}
      </button>
      {msg ? <p className="mt-3 text-sm text-red-700">{msg}</p> : null}
      <div className="mt-4 space-y-3">
        {posts.map((p, i) => (
          <div key={i} className="rounded-lg border border-slate-200 p-3">
            <span className="rounded bg-blue-900 px-2 py-0.5 text-xs font-semibold text-white">{p.lang === 'DE' ? 'German post (X / Threads)' : 'English post (US followers)'}</span>
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-800">{finalText(p, i)}</p>
            <button
              type="button"
              onClick={() => copy(p, i)}
              className="mt-3 rounded-md bg-orange-500 px-4 py-1.5 text-sm font-semibold text-white hover:bg-orange-600"
            >
              {copied === i ? 'Copied' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
