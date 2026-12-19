'use client'
import { useEffect, useRef, useState } from 'react'

const css = `
.om{position:fixed;inset:0;z-index:100;overflow:auto;background:#f7f3f6;color:#24121f;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:18px;line-height:1.5}
.om *{box-sizing:border-box}
.om .wrap{max-width:640px;margin:0 auto;padding:24px 16px 40px}
.om .top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.om h1{font-family:"Trebuchet MS",system-ui,sans-serif;font-size:30px;font-weight:800;line-height:1.1;margin:0}
.om .nav a,.om .nav button{display:inline-block;margin-left:8px;padding:8px 14px;border-radius:999px;border:1px solid #b3263e;color:#b3263e;text-decoration:none;font-weight:600;font-size:14px;background:#fff;cursor:pointer;font-family:inherit}
.om .nav button.danger{border-color:#9a8a95;color:#6a5565}
.om .list a{display:flex;gap:12px;align-items:center;padding:12px;background:#fff;border:1px solid #e6dbe2;border-radius:16px;margin-bottom:10px;text-decoration:none;color:inherit}
.om .av{width:48px;height:48px;border-radius:50%;object-fit:cover;flex:none;background:linear-gradient(160deg,#b3263e,#e0952a);color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px}
.om .meta{flex:1;min-width:0}
.om .meta b{display:block}
.om .meta span{display:block;color:#6a5565;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.om .badge{background:#b3263e;color:#fff;border-radius:999px;padding:2px 9px;font-size:13px;font-weight:700}
.om .empty{background:#fff;border:1px solid #e6dbe2;border-radius:18px;padding:24px;color:#6a5565}
.om .thread{background:#fff;border:1px solid #e6dbe2;border-radius:18px;padding:14px;min-height:300px;max-height:55vh;overflow:auto;display:flex;flex-direction:column;gap:8px}
.om .msg{max-width:80%;padding:9px 13px;border-radius:16px;font-size:16px;word-wrap:break-word;white-space:pre-wrap}
.om .msg.mine{align-self:flex-end;background:#b3263e;color:#fff;border-bottom-right-radius:4px}
.om .msg.theirs{align-self:flex-start;background:#efe7ec;border-bottom-left-radius:4px}
.om .send{display:flex;gap:8px;margin-top:12px}
.om .send textarea{flex:1;padding:12px;border:1px solid #cdbfc8;border-radius:14px;font-size:16px;font-family:inherit;min-height:48px;max-height:120px;resize:none}
.om .send button{padding:0 22px;border:0;border-radius:14px;background:#b3263e;color:#fff;font-weight:600;font-size:16px;cursor:pointer}
.om .send button:disabled{opacity:.6}
.om .err{margin-top:10px;color:#b3263e;font-size:15px}
.om .tip{margin-top:10px;font-size:13px;color:#6a5565}
`

export default function MessagesPage() {
  const [withId, setWithId] = useState(null)
  const [ready, setReady] = useState(false)
  const [state, setState] = useState('loading')
  const [convos, setConvos] = useState([])
  const [data, setData] = useState(null)
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    const w = parseInt(new URLSearchParams(window.location.search).get('with'), 10)
    setWithId(w || null)
    setReady(true)
  }, [])

  async function load() {
    const url = withId ? '/api/dating/messages?with=' + withId : '/api/dating/messages'
    try {
      const res = await fetch(url)
      const d = await res.json()
      if (res.status === 401) { setState('login'); return }
      if (!d.success) { setError(d.error || 'Something went wrong.'); setState('error'); return }
      if (withId) setData(d)
      else setConvos(d.conversations)
      setState('ready')
    } catch {
      setState('error')
    }
  }

  useEffect(() => {
    if (!ready) return
    load()
    const t = setInterval(load, 8000)
    return () => clearInterval(t)
  }, [ready, withId])

  useEffect(() => {
    if (endRef.current) endRef.current.scrollIntoView({ block: 'end' })
  }, [data && data.messages ? data.messages.length : 0])

  async function post(payload) {
    const res = await fetch('/api/dating/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return res.json()
  }

  async function send(e) {
    e.preventDefault()
    if (!text.trim()) return
    setBusy(true)
    setError('')
    const d = await post({ action: 'send', to: withId, body: text })
    setBusy(false)
    if (d.success) { setText(''); load() } else setError(d.error || 'Could not send.')
  }

  async function block() {
    if (!window.confirm('Block this member? You will not see each other any more.')) return
    const d = await post({ action: 'block', to: withId })
    if (d.success) window.location.href = '/oyugis-dating/messages'
  }

  async function report() {
    const reason = window.prompt('Why do you report this member? (optional)')
    if (reason === null) return
    const d = await post({ action: 'report', to: withId, reason })
    if (d.success) {
      window.alert('Thank you. The member is reported and blocked.')
      window.location.href = '/oyugis-dating/messages'
    }
  }

  const nav = (
    <div className="nav">
      <a href="/oyugis-dating/browse">Meet people</a>
      <a href="/oyugis-dating/member">My profile</a>
    </div>
  )

  if (state === 'login') {
    return (
      <div className="om">
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <div className="wrap">
          <h1>Messages</h1>
          <div className="empty" style={{ marginTop: 16 }}>
            <p>Please log in to read and send messages.</p>
            <div className="nav"><a href="/oyugis-dating/member" style={{ marginLeft: 0 }}>Join free or log in</a></div>
          </div>
        </div>
      </div>
    )
  }

  if (withId) {
    return (
      <div className="om">
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <div className="wrap">
          <div className="top">
            <h1>{data ? data.other.name : 'Messages'}</h1>
            <div className="nav">
              <a href="/oyugis-dating/messages">All messages</a>
              <button type="button" className="danger" onClick={block}>Block</button>
              <button type="button" className="danger" onClick={report}>Report</button>
            </div>
          </div>
          <div className="thread">
            {state === 'loading' ? <p>Loading...</p> : null}
            {data && data.messages.length === 0 ? <p style={{ color: '#6a5565' }}>Say hello and start the conversation.</p> : null}
            {data ? data.messages.map((m) => (
              <div key={m.id} className={m.mine ? 'msg mine' : 'msg theirs'}>{m.body}</div>
            )) : null}
            <div ref={endRef} />
          </div>
          <form className="send" onSubmit={send}>
            <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message..." maxLength={1000} />
            <button type="submit" disabled={busy}>{busy ? '...' : 'Send'}</button>
          </form>
          {error ? <p className="err">{error}</p> : null}
          <p className="tip">Stay safe: never send money to someone you met online.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="om">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="wrap">
        <div className="top">
          <h1>Messages</h1>
          {nav}
        </div>
        {state === 'loading' ? <p>Loading...</p> : null}
        {state === 'error' ? <p className="err">{error || 'Something went wrong. Please try again.'}</p> : null}
        {state === 'ready' && convos.length === 0 ? (
          <div className="empty">
            <p>No messages yet. Meet people and say hello.</p>
            <div className="nav"><a href="/oyugis-dating/browse" style={{ marginLeft: 0 }}>Meet people</a></div>
          </div>
        ) : null}
        <div className="list">
          {convos.map((c) => (
            <a key={c.id} href={'/oyugis-dating/messages?with=' + c.id}>
              {c.photoUrl ? <img className="av" src={c.photoUrl} alt="" /> : <div className="av">{(c.name || '?').slice(0, 1).toUpperCase()}</div>}
              <div className="meta"><b>{c.name}</b><span>{c.last}</span></div>
              {c.unread ? <span className="badge">{c.unread}</span> : null}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
