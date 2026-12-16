'use client'
import { useState } from 'react'

const css = `
.sf{margin-top:28px;background:#fff;border:1px solid #e6dbe2;border-radius:18px;padding:24px}
.sf label{display:block;font-weight:600;font-size:15px;margin:14px 0 6px}
.sf input[type=text],.sf input[type=email],.sf select{width:100%;padding:14px;border:1px solid #cdbfc8;border-radius:12px;font-size:17px;background:#fff;color:#24121f}
.sf .chk{display:flex;gap:10px;align-items:flex-start;margin-top:18px;font-size:15px;color:#6a5565;font-weight:400}
.sf .chk input{margin-top:4px;width:20px;height:20px;flex:none}
.sf .chk a{color:#b3263e}
.sf button{margin-top:22px;width:100%;padding:16px;border:0;border-radius:999px;background:#b3263e;color:#fff;font-weight:600;font-size:18px;cursor:pointer}
.sf button:disabled{opacity:.6;cursor:default}
.sf .err{margin-top:14px;color:#b3263e;font-size:15px}
.sf .ok h3{font-size:24px;margin-bottom:10px}
.sf .ok p{margin:0;color:#6a5565}
.sf .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
`

export default function SignupForm() {
  const [form, setForm] = useState({ name: '', email: '', country: '', ageGroup: '', consent: false, website: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const set = (key) => (e) =>
    setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  async function submit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const res = await fetch('/api/dating-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setDone(true)
      } else {
        setError(data.error || 'Something went wrong. Please try again.')
      }
    } catch (err) {
      setError('Something went wrong. Please check your connection and try again.')
    }
    setBusy(false)
  }

  if (done) {
    return (
      <div className="sf">
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <div className="ok">
          <h3>You are registered</h3>
          <p>Thank you. We will email you as soon as Oyugis Dating opens.</p>
        </div>
      </div>
    )
  }

  return (
    <form className="sf" onSubmit={submit}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <label htmlFor="sf-name">Your name</label>
      <input id="sf-name" type="text" value={form.name} onChange={set('name')} autoComplete="name" required />

      <label htmlFor="sf-email">Email address</label>
      <input id="sf-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" required />

      <label htmlFor="sf-country">Country you live in</label>
      <input id="sf-country" type="text" value={form.country} onChange={set('country')} autoComplete="country-name" />

      <label htmlFor="sf-age">Age group</label>
      <select id="sf-age" value={form.ageGroup} onChange={set('ageGroup')}>
        <option value="">Choose</option>
        <option value="18-24">18 to 24</option>
        <option value="25-34">25 to 34</option>
        <option value="35-44">35 to 44</option>
        <option value="45+">45 and older</option>
      </select>

      <div className="hp" aria-hidden="true">
        <label htmlFor="sf-web">Website</label>
        <input id="sf-web" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
      </div>

      <label className="chk">
        <input type="checkbox" checked={form.consent} onChange={set('consent')} />
        <span>I am 18 or older and I accept the <a href="/privacy-policy">privacy policy</a>.</span>
      </label>

      <button type="submit" disabled={busy}>{busy ? 'Please wait...' : 'Register'}</button>
      {error ? <p className="err">{error}</p> : null}
    </form>
  )
}
