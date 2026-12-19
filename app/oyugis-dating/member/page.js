'use client'
import { useEffect, useState } from 'react'

const css = `
.om{position:fixed;inset:0;z-index:100;overflow:auto;background:#f7f3f6;color:#24121f;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:18px;line-height:1.6}
.om *{box-sizing:border-box}
.om .wrap{max-width:560px;margin:0 auto;padding:32px 20px 60px}
.om h1{font-family:"Trebuchet MS",system-ui,sans-serif;font-size:34px;font-weight:800;line-height:1.1;margin:0 0 8px}
.om .sub{color:#6a5565;margin:0 0 22px}
.om a{color:#b3263e}
.om .tabs{display:flex;gap:8px;margin-bottom:18px}
.om .tab{flex:1;padding:12px;border-radius:999px;border:1px solid #cdbfc8;background:#fff;font-size:16px;font-weight:600;cursor:pointer;color:#24121f}
.om .tab.on{background:#b3263e;border-color:#b3263e;color:#fff}
.om .card{background:#fff;border:1px solid #e6dbe2;border-radius:18px;padding:22px}
.om label{display:block;font-weight:600;font-size:15px;margin:14px 0 6px}
.om input[type=text],.om input[type=email],.om input[type=password],.om input[type=number],.om select,.om textarea{width:100%;padding:13px;border:1px solid #cdbfc8;border-radius:12px;font-size:17px;background:#fff;color:#24121f;font-family:inherit}
.om textarea{min-height:100px}
.om .row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.om .chk{display:flex;gap:10px;align-items:flex-start;margin-top:18px;font-size:15px;color:#6a5565;font-weight:400}
.om .chk input{margin-top:4px;width:20px;height:20px;flex:none}
.om .btn{margin-top:22px;width:100%;padding:15px;border:0;border-radius:999px;background:#b3263e;color:#fff;font-weight:600;font-size:18px;cursor:pointer}
.om .btn:disabled{opacity:.6;cursor:default}
.om .btn.alt{background:#fff;color:#b3263e;border:1px solid #b3263e;margin-top:12px}
.om .err{margin-top:14px;color:#b3263e;font-size:15px}
.om .ok{margin-top:14px;color:#1d7a3e;font-size:15px}
.om .hint{font-size:13px;color:#6a5565;margin-top:4px}
.om .quick{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 16px}
.om .quick a{display:inline-block;padding:11px 20px;border-radius:999px;background:#b3263e;color:#fff;text-decoration:none;font-weight:600;font-size:16px}
.om .quick a.alt{background:#fff;color:#b3263e;border:1px solid #b3263e}
.om .photo{display:block;width:120px;height:120px;border-radius:50%;object-fit:cover;margin:0 0 14px;background:#e6dbe2}
`

const EMPTY = {
  email: '', password: '', displayName: '', gender: '', lookingFor: '',
  birthYear: '', country: '', town: '', about: '', photoUrl: '', consent: false,
}

async function call(path, method, body) {
  const res = await fetch(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  let data = {}
  try { data = await res.json() } catch {}
  return data
}

export default function MemberPage() {
  const [mode, setMode] = useState('register')
  const [member, setMember] = useState(null)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(EMPTY)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')

  useEffect(() => {
    call('/api/dating/me', 'GET').then((d) => {
      if (d.success) {
        setMember(d.member)
        setForm({ ...EMPTY, ...fromMember(d.member) })
      }
      setLoading(false)
    })
  }, [])

  function fromMember(m) {
    return {
      displayName: m.displayName || '', gender: m.gender || '', lookingFor: m.lookingFor || '',
      birthYear: m.birthYear ? String(m.birthYear) : '', country: m.country || '', town: m.town || '',
      about: m.about || '', photoUrl: m.photoUrl || '',
    }
  }

  const set = (key) => (e) =>
    setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  async function submit(e) {
    e.preventDefault()
    setError('')
    setSaved(false)
    setBusy(true)
    const path = member ? '/api/dating/profile' : mode === 'login' ? '/api/dating/login' : '/api/dating/register'
    const d = await call(path, 'POST', form)
    setBusy(false)
    if (d.success) {
      setMember(d.member)
      setForm({ ...EMPTY, ...fromMember(d.member) })
      setSaved(true)
    } else {
      setError(d.error || 'Something went wrong. Please try again.')
    }
  }

  function resizeToJpeg(file) {
    return new Promise((resolve, reject) => {
      const img = new Image()
      const url = URL.createObjectURL(file)
      img.onload = () => {
        const max = 1000
        const scale = Math.min(1, max / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
        URL.revokeObjectURL(url)
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('resize'))), 'image/jpeg', 0.85)
      }
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('load')) }
      img.src = url
    })
  }

  async function uploadPhoto(e) {
    const file = e.target.files && e.target.files[0]
    e.target.value = ''
    if (!file) return
    setUploadError('')
    setUploading(true)
    try {
      const blob = await resizeToJpeg(file)
      const res = await fetch('/api/dating/photo', {
        method: 'POST',
        headers: { 'Content-Type': 'image/jpeg' },
        body: blob,
      })
      const d = await res.json()
      if (d.success) {
        setForm((f) => ({ ...f, photoUrl: d.photoUrl }))
        setMember((m) => ({ ...m, photoUrl: d.photoUrl }))
      } else {
        setUploadError(d.error || 'The photo could not be saved.')
      }
    } catch {
      setUploadError('Please choose a photo from your phone or computer.')
    }
    setUploading(false)
  }

  async function logout() {
    await call('/api/dating/logout', 'POST', {})
    setMember(null)
    setForm(EMPTY)
    setMode('login')
    setSaved(false)
  }

  const profileFields = (
    <>
      <label htmlFor="m-name">Your name</label>
      <input id="m-name" type="text" value={form.displayName} onChange={set('displayName')} required />

      <div className="row">
        <div>
          <label htmlFor="m-gender">I am a</label>
          <select id="m-gender" value={form.gender} onChange={set('gender')} required>
            <option value="">Choose</option>
            <option value="man">Man</option>
            <option value="woman">Woman</option>
          </select>
        </div>
        <div>
          <label htmlFor="m-look">I want to meet</label>
          <select id="m-look" value={form.lookingFor} onChange={set('lookingFor')} required>
            <option value="">Choose</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
          </select>
        </div>
      </div>

      <label htmlFor="m-year">Year of birth</label>
      <input id="m-year" type="number" inputMode="numeric" placeholder="e.g. 1992" value={form.birthYear} onChange={set('birthYear')} required />

      <div className="row">
        <div>
          <label htmlFor="m-country">Country</label>
          <input id="m-country" type="text" value={form.country} onChange={set('country')} />
        </div>
        <div>
          <label htmlFor="m-town">Town</label>
          <input id="m-town" type="text" value={form.town} onChange={set('town')} />
        </div>
      </div>

      <label htmlFor="m-about">About you</label>
      <textarea id="m-about" maxLength={600} placeholder="A few lines about you and who you hope to meet" value={form.about} onChange={set('about')} />

      {member ? (
        <>
          <label htmlFor="m-photo">Your photo</label>
          <input id="m-photo" type="file" accept="image/*" onChange={uploadPhoto} disabled={uploading} />
          <p className="hint">{uploading ? 'Uploading your photo...' : 'Choose a clear photo of your face. It saves right away.'}</p>
          {uploadError ? <p className="err">{uploadError}</p> : null}
        </>
      ) : (
        <p className="hint">You can add your photo right after you join.</p>
      )}
    </>
  )

  if (loading) {
    return (
      <div className="om">
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <div className="wrap"><p>Loading...</p></div>
      </div>
    )
  }

  if (member) {
    return (
      <div className="om">
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <div className="wrap">
          <h1>My profile</h1>
          <p className="sub">Hello {member.displayName}. Keep your profile up to date.</p>
          <div className="quick">
            <a href="/oyugis-dating/browse">Meet people</a>
            <a className="alt" href="/oyugis-dating/messages">Messages</a>
          </div>
          <form className="card" onSubmit={submit}>
            {member.photoUrl ? <img className="photo" src={member.photoUrl} alt="Your photo" /> : null}
            <p className="hint">Logged in as {member.email}</p>
            {profileFields}
            <button className="btn" type="submit" disabled={busy}>{busy ? 'Please wait...' : 'Save profile'}</button>
            {saved ? <p className="ok">Saved.</p> : null}
            {error ? <p className="err">{error}</p> : null}
            <button className="btn alt" type="button" onClick={logout}>Log out</button>
          </form>
          <p className="hint" style={{ marginTop: 18 }}><a href="/oyugis-dating">Back to Oyugis Dating</a></p>
        </div>
      </div>
    )
  }

  return (
    <div className="om">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="wrap">
        <h1>Oyugis Dating</h1>
        <p className="sub">Create your free account, or log in.</p>
        <div className="tabs">
          <button type="button" className={mode === 'register' ? 'tab on' : 'tab'} onClick={() => { setMode('register'); setError('') }}>Join free</button>
          <button type="button" className={mode === 'login' ? 'tab on' : 'tab'} onClick={() => { setMode('login'); setError('') }}>Log in</button>
        </div>
        <form className="card" onSubmit={submit}>
          <label htmlFor="m-email">Email address</label>
          <input id="m-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} required />

          <label htmlFor="m-pass">Password</label>
          <input id="m-pass" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={form.password} onChange={set('password')} required />
          {mode === 'register' ? <p className="hint">At least 8 characters.</p> : null}

          {mode === 'register' ? profileFields : null}

          {mode === 'register' ? (
            <label className="chk">
              <input type="checkbox" checked={form.consent} onChange={set('consent')} />
              <span>I am 18 or older and I accept the <a href="/privacy-policy">privacy policy</a>.</span>
            </label>
          ) : null}

          <button className="btn" type="submit" disabled={busy}>
            {busy ? 'Please wait...' : mode === 'login' ? 'Log in' : 'Create my account'}
          </button>
          {error ? <p className="err">{error}</p> : null}
        </form>
        <p className="hint" style={{ marginTop: 18 }}><a href="/oyugis-dating">Back to Oyugis Dating</a></p>
      </div>
    </div>
  )
}
