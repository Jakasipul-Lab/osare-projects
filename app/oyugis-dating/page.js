import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Oyugis Dating: Meet Your Match',
  description:
    'Oyugis Dating brings Black East Africans together, at home and abroad, to find love and lasting partnerships. Create your profile today. You must be 18 or older.',
  path: '/oyugis-dating',
  noIndex: true,
})

const css = `
.od{position:fixed;inset:0;z-index:100;overflow:auto;background:#f7f3f6;color:#24121f;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:18px;line-height:1.6}
.od *{box-sizing:border-box}
.od .wrap{max-width:720px;margin:0 auto}
.od h1,.od h2,.od h3{font-family:"Trebuchet MS",system-ui,sans-serif;line-height:1.1;margin:0}
.od .hero{padding:56px 20px 40px}
.od .badge{display:block;width:100%;max-width:460px;height:auto;margin:0 0 26px}
.od .tag{display:inline-block;font-weight:600;font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:#b9741a;margin-bottom:18px}
.od .hero h1{font-size:clamp(40px,9vw,72px);font-weight:800}
.od .lead{margin:22px 0 0;color:#6a5565;max-width:52ch}
.od .cta{display:inline-flex;align-items:center;margin-top:30px;padding:16px 28px;border-radius:999px;background:#b3263e;color:#fff;font-weight:600;font-size:18px;text-decoration:none}
.od .cta:hover{filter:brightness(1.1)}
.od .note{margin-top:14px;font-size:15px;color:#6a5565}
.od .plan{padding:24px 20px}
.od h2{font-size:30px;font-weight:800;margin-bottom:20px}
.od .cards{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}
.od .card{background:#fff;border:1px solid #e6dbe2;border-radius:18px;padding:22px}
.od .card h3{font-size:20px;margin-bottom:8px}
.od .card p{margin:0;color:#6a5565;font-size:16px}
.od .steps{padding:24px 20px 32px}
.od ol{margin:0;padding:0;list-style:none;display:grid;gap:14px}
.od li{display:flex;gap:16px;align-items:flex-start}
.od .n{flex:none;width:36px;height:36px;border-radius:50%;background:#e0952a;color:#24121f;font-weight:800;display:grid;place-items:center}
.od li p{margin:4px 0 0}
.od footer{padding:28px 20px 60px;border-top:1px solid #e6dbe2}
.od footer p{margin:0;font-size:14px;color:#6a5565;max-width:70ch}
`

export default function OyugisDatingPage() {
  return (
    <div className="od">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="hero">
        <div className="wrap">
          <img className="badge" src="https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/oyugis-dating-badge-2026.png" alt="Oyugis Dating, Meet, Chat, Travel Together" width="460" height="443" loading="eager" />
          <span className="tag">Find your person</span>
          <h1>Oyugis Dating</h1>
          <p className="lead">
            Where Black East Africans meet, fall in love and build something real, at home and across the diaspora. Your person is out there. Be one of the first to be found.
          </p>
          <a className="cta" href="/oyugis-dating/member">Find my match</a>
          <p className="note">Takes two minutes. Early members get seen first. You must be 18 or older.</p>
        </div>
      </header>

      <section className="plan">
        <div className="wrap">
          <h2>Why Oyugis Dating</h2>
          <div className="cards">
            <div className="card"><h3>Real connections</h3><p>One to one, no crowds. Meet people who want what you want: love, partnership, marriage.</p></div>
            <div className="card"><h3>People who get you</h3><p>Kenya, Tanzania, Uganda and the diaspora. Same roots, same culture, same dreams.</p></div>
            <div className="card"><h3>Start for free</h3><p>Create your profile and be seen. Premium extras may come later, and you will always know before you pay.</p></div>
          </div>
        </div>
      </section>

      <section className="steps">
        <div className="wrap">
          <h2>Three steps to love</h2>
          <ol>
            <li><span className="n">1</span><p>Create your profile in two minutes.</p></li>
            <li><span className="n">2</span><p>Tell us who you are and who you want to meet.</p></li>
            <li><span className="n">3</span><p>Get introduced to people who are looking for someone like you.</p></li>
          </ol>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <p>Oyugis Dating is for adults aged 18 and over. We use your details only to contact you about the launch.</p>
        </div>
      </footer>
    </div>
  )
}
