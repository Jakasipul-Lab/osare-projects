'use client'
import { useEffect, useState } from 'react'

const css = `
.ob{position:fixed;inset:0;z-index:100;overflow:auto;background:#f7f3f6;color:#24121f;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:18px;line-height:1.6}
.ob *{box-sizing:border-box}
.ob .wrap{max-width:1000px;margin:0 auto;padding:28px 20px 60px}
.ob .top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:8px}
.ob h1{font-family:"Trebuchet MS",system-ui,sans-serif;font-size:34px;font-weight:800;line-height:1.1;margin:0}
.ob .nav a{display:inline-block;margin-left:10px;padding:9px 16px;border-radius:999px;border:1px solid #b3263e;color:#b3263e;text-decoration:none;font-weight:600;font-size:15px;background:#fff}
.ob .sub{color:#6a5565;margin:0 0 22px}
.ob .grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}
.ob .card{background:#fff;border:1px solid #e6dbe2;border-radius:18px;overflow:hidden;display:flex;flex-direction:column}
.ob .pic{width:100%;aspect-ratio:1/1;object-fit:cover;background:#e6dbe2;display:block}
.ob .ph{width:100%;aspect-ratio:1/1;display:grid;place-items:center;background:linear-gradient(160deg,#b3263e,#e0952a);color:#fff;font-size:72px;font-weight:800}
.ob .body{padding:16px;display:flex;flex-direction:column;gap:6px;flex:1}
.ob .name{font-weight:800;font-size:20px;margin:0}
.ob .loc{color:#6a5565;font-size:15px;margin:0}
.ob .about{font-size:15px;margin:4px 0 0;color:#24121f;flex:1}
.ob .btn{display:block;text-align:center;margin-top:12px;padding:12px;border-radius:999px;background:#b3263e;color:#fff;font-weight:600;font-size:16px;text-decoration:none}
.ob .empty{background:#fff;border:1px solid #e6dbe2;border-radius:18px;padding:28px;color:#6a5565}
.ob .empty h2{margin:0 0 8px;color:#24121f;font-size:24px}
`

export default function BrowsePage() {
  const [state, setState] = useState('loading')
  const [people, setPeople] = useState([])

  useEffect(() => {
    fetch('/api/dating/browse')
      .then((r) => r.json())
      .then((d) => {
        if (d.success) {
          setPeople(d.people)
          setState('ready')
        } else {
          setState('login')
        }
      })
      .catch(() => setState('error'))
  }, [])

  return (
    <div className="ob">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="wrap">
        <div className="top">
          <h1>Meet your match</h1>
          <div className="nav">
            <a href="/oyugis-dating/member">My profile</a>
          </div>
        </div>
        <p className="sub">People who are looking for someone like you.</p>

        {state === 'loading' ? <p>Loading...</p> : null}

        {state === 'login' ? (
          <div className="empty">
            <h2>Log in to meet people</h2>
            <p>Create your free account or log in to see who is waiting for you.</p>
            <a className="btn" href="/oyugis-dating/member">Join free or log in</a>
          </div>
        ) : null}

        {state === 'error' ? <p>Something went wrong. Please try again.</p> : null}

        {state === 'ready' && people.length === 0 ? (
          <div className="empty">
            <h2>You are early</h2>
            <p>No matching profiles yet. New members join every day, so come back soon. Make sure your profile has a photo and a few lines about you, so you are noticed first.</p>
            <a className="btn" href="/oyugis-dating/member">Complete my profile</a>
          </div>
        ) : null}

        {state === 'ready' && people.length > 0 ? (
          <div className="grid">
            {people.map((p) => (
              <div className="card" key={p.id}>
                {p.photoUrl ? (
                  <img className="pic" src={p.photoUrl} alt={p.name} loading="lazy" />
                ) : (
                  <div className="ph">{(p.name || '?').slice(0, 1).toUpperCase()}</div>
                )}
                <div className="body">
                  <p className="name">{p.name}{p.age ? ', ' + p.age : ''}</p>
                  <p className="loc">{[p.town, p.country].filter(Boolean).join(', ')}</p>
                  {p.about ? <p className="about">{p.about.length > 140 ? p.about.slice(0, 140) + '...' : p.about}</p> : <p className="about" />}
                  <a className="btn" href={'/oyugis-dating/messages?with=' + p.id}>Say hello</a>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
