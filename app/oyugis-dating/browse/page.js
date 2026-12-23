'use client'
import { useEffect, useState } from 'react'

const css = `
.ob{position:fixed;inset:0;z-index:100;overflow:auto;background:#f7f3f6;color:#24121f;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:18px;line-height:1.6}
.ob *{box-sizing:border-box}
.ob .wrap{max-width:1000px;margin:0 auto;padding:28px 20px 60px}
.ob .top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:8px}
.ob h1{font-family:"Trebuchet MS",system-ui,sans-serif;font-size:34px;font-weight:800;line-height:1.1;margin:0}
.ob .nav a{display:inline-block;margin-left:10px;padding:9px 16px;border-radius:999px;border:1px solid #b3263e;color:#b3263e;text-decoration:none;font-weight:600;font-size:15px;background:#fff}
.ob .sub{color:#6a5565;margin:0 0 18px}
.ob .filters{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;background:#fff;border:1px solid #e6dbe2;border-radius:18px;padding:14px 16px;margin-bottom:20px}
.ob .f{display:flex;flex-direction:column;gap:2px;font-size:13px;color:#6a5565;font-weight:600}
.ob .f input,.ob .f select{font:inherit;font-size:16px;font-weight:400;color:#24121f;padding:9px 10px;border:1px solid #d9cdd5;border-radius:10px;background:#fff;min-width:0}
.ob .f.age input{width:80px}
.ob .f.wide input,.ob .f.wide select{width:170px}
.ob .fbtn{padding:11px 20px;border-radius:999px;border:0;background:#b3263e;color:#fff;font-weight:600;font-size:16px;cursor:pointer}
.ob .fbtn.alt{background:#fff;color:#b3263e;border:1px solid #b3263e}
.ob .grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}
.ob .card{background:#fff;border:1px solid #e6dbe2;border-radius:18px;overflow:hidden;display:flex;flex-direction:column}
.ob .pic{width:100%;aspect-ratio:1/1;object-fit:cover;background:#e6dbe2;display:block;cursor:pointer}
.ob .ph{width:100%;aspect-ratio:1/1;display:grid;place-items:center;background:linear-gradient(160deg,#b3263e,#e0952a);color:#fff;font-size:72px;font-weight:800;cursor:pointer}
.ob .body{padding:16px;display:flex;flex-direction:column;gap:6px;flex:1}
.ob .name{font-weight:800;font-size:20px;margin:0}
.ob .loc{color:#6a5565;font-size:15px;margin:0}
.ob .about{font-size:15px;margin:4px 0 0;color:#24121f;flex:1}
.ob .btn{display:block;text-align:center;margin-top:12px;padding:12px;border-radius:999px;background:#b3263e;color:#fff;font-weight:600;font-size:16px;text-decoration:none;border:0;cursor:pointer;width:100%;font-family:inherit}
.ob .btn.alt{background:#fff;color:#b3263e;border:1px solid #b3263e;margin-top:8px}
.ob .empty{background:#fff;border:1px solid #e6dbe2;border-radius:18px;padding:28px;color:#6a5565}
.ob .empty h2{margin:0 0 8px;color:#24121f;font-size:24px}
.ob .modal{position:fixed;inset:0;z-index:200;background:rgba(36,18,31,.6);display:grid;place-items:center;padding:16px;overflow:auto}
.ob .sheet{background:#fff;border-radius:22px;max-width:460px;width:100%;overflow:hidden}
.ob .sheet .pic{cursor:default;aspect-ratio:1/1}
.ob .sheet .ph{cursor:default}
.ob .sheet .body{padding:20px}
.ob .sheet .full{font-size:16px;margin:6px 0 0;white-space:pre-wrap}
`

function buildQuery(f) {
  const p = new URLSearchParams()
  if (f.minAge) p.set('minAge', f.minAge)
  if (f.maxAge) p.set('maxAge', f.maxAge)
  if (f.country) p.set('country', f.country)
  if (f.town.trim()) p.set('town', f.town.trim())
  const s = p.toString()
  return s ? '?' + s : ''
}

export default function BrowsePage() {
  const [state, setState] = useState('loading')
  const [people, setPeople] = useState([])
  const [countries, setCountries] = useState([])
  const [filters, setFilters] = useState({ minAge: '', maxAge: '', country: '', town: '' })
  const [open, setOpen] = useState(null)

  function load(f) {
    setState((s) => (s === 'ready' ? 'searching' : 'loading'))
    fetch('/api/dating/browse' + buildQuery(f))
      .then((r) => r.json())
      .then((d) => {
        if (d.success) {
          setPeople(d.people)
          setCountries(d.countries || [])
          setState('ready')
        } else {
          setState('login')
        }
      })
      .catch(() => setState('error'))
  }

  useEffect(() => {
    load(filters)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function set(key, value) {
    setFilters((f) => ({ ...f, [key]: value }))
  }

  function reset() {
    const empty = { minAge: '', maxAge: '', country: '', town: '' }
    setFilters(empty)
    load(empty)
  }

  const filtered = filters.minAge || filters.maxAge || filters.country || filters.town.trim()
  const shown = state === 'ready' || state === 'searching'

  return (
    <div className="ob">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="wrap">
        <div className="top">
          <h1>Meet your match</h1>
          <div className="nav">
            <a href="/oyugis-dating/messages">Messages</a>
            <a href="/oyugis-dating/member">My profile</a>
          </div>
        </div>
        <p className="sub">People who are looking for someone like you.</p>

        {shown ? (
          <form
            className="filters"
            onSubmit={(e) => {
              e.preventDefault()
              load(filters)
            }}
          >
            <label className="f age">
              Age from
              <input type="number" min="18" max="99" inputMode="numeric" value={filters.minAge} onChange={(e) => set('minAge', e.target.value)} placeholder="18" />
            </label>
            <label className="f age">
              Age to
              <input type="number" min="18" max="99" inputMode="numeric" value={filters.maxAge} onChange={(e) => set('maxAge', e.target.value)} placeholder="99" />
            </label>
            <label className="f wide">
              Country
              <select value={filters.country} onChange={(e) => set('country', e.target.value)}>
                <option value="">Any country</option>
                {countries.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="f wide">
              Town
              <input type="text" value={filters.town} onChange={(e) => set('town', e.target.value)} placeholder="Any town" />
            </label>
            <button className="fbtn" type="submit">Search</button>
            {filtered ? <button className="fbtn alt" type="button" onClick={reset}>Clear</button> : null}
          </form>
        ) : null}

        {state === 'loading' ? <p>Loading...</p> : null}

        {state === 'login' ? (
          <div className="empty">
            <h2>Log in to meet people</h2>
            <p>Create your free account or log in to see who is waiting for you.</p>
            <a className="btn" href="/oyugis-dating/member">Join free or log in</a>
          </div>
        ) : null}

        {state === 'error' ? <p>Something went wrong. Please try again.</p> : null}

        {shown && people.length === 0 && filtered ? (
          <div className="empty">
            <h2>No one found with these filters</h2>
            <p>Try a wider age range, or choose any country or town.</p>
            <button className="btn" type="button" onClick={reset}>Clear filters</button>
          </div>
        ) : null}

        {shown && people.length === 0 && !filtered ? (
          <div className="empty">
            <h2>You are early</h2>
            <p>No matching profiles yet. New members join every day, so come back soon. Make sure your profile has a photo and a few lines about you, so you are noticed first.</p>
            <a className="btn" href="/oyugis-dating/member">Complete my profile</a>
          </div>
        ) : null}

        {shown && people.length > 0 ? (
          <div className="grid" style={state === 'searching' ? { opacity: 0.5 } : undefined}>
            {people.map((p) => (
              <div className="card" key={p.id}>
                {p.photoUrl ? (
                  <img className="pic" src={p.photoUrl} alt={p.name} loading="lazy" onClick={() => setOpen(p)} />
                ) : (
                  <div className="ph" onClick={() => setOpen(p)}>{(p.name || '?').slice(0, 1).toUpperCase()}</div>
                )}
                <div className="body">
                  <p className="name">{p.name}{p.age ? ', ' + p.age : ''}</p>
                  <p className="loc">{[p.town, p.country].filter(Boolean).join(', ')}</p>
                  {p.about ? <p className="about">{p.about.length > 140 ? p.about.slice(0, 140) + '...' : p.about}</p> : <p className="about" />}
                  <a className="btn" href={'/oyugis-dating/messages?with=' + p.id}>Say hello</a>
                  <button className="btn alt" type="button" onClick={() => setOpen(p)}>View profile</button>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {open ? (
        <div className="modal" onClick={() => setOpen(null)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            {open.photoUrl ? (
              <img className="pic" src={open.photoUrl} alt={open.name} />
            ) : (
              <div className="ph">{(open.name || '?').slice(0, 1).toUpperCase()}</div>
            )}
            <div className="body">
              <p className="name">{open.name}{open.age ? ', ' + open.age : ''}</p>
              <p className="loc">{[open.town, open.country].filter(Boolean).join(', ')}</p>
              {open.about ? <p className="full">{open.about}</p> : <p className="full">This member has not written about themselves yet.</p>}
              <a className="btn" href={'/oyugis-dating/messages?with=' + open.id}>Say hello</a>
              <button className="btn alt" type="button" onClick={() => setOpen(null)}>Close</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
