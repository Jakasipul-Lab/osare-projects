import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Oyugis Dating: Join the Waitlist',
  description:
    'Oyugis Dating is a planned dating community for Black East Africans, in East Africa and abroad. Join the waitlist on WhatsApp. You must be 18 or older.',
  path: '/oyugis-dating',
  noIndex: true,
})

const JOIN =
  'https://wa.me/254758378729?text=Hello%2C%20I%20am%2018%20or%20older%20and%20I%20want%20to%20join%20the%20Oyugis%20Dating%20waitlist.%0A%0AName%3A%0ACountry%3A%0AAge%20group%3A'

const css = `
.od{position:fixed;inset:0;z-index:100;overflow:auto;background:#f7f3f6;color:#24121f;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:18px;line-height:1.6}
.od *{box-sizing:border-box}
.od .wrap{max-width:720px;margin:0 auto}
.od h1,.od h2,.od h3{font-family:"Trebuchet MS",system-ui,sans-serif;line-height:1.1;margin:0}
.od .hero{padding:56px 20px 40px}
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
          <span className="tag">Waitlist open</span>
          <h1>Oyugis Dating</h1>
          <p className="lead">
            A dating community for Black East Africans, in East Africa and abroad. We are building it now. Join the waitlist and we invite you when it opens.
          </p>
          <a className="cta" href={JOIN}>Join the waitlist on WhatsApp</a>
          <p className="note">Free to join. You must be 18 or older.</p>
          <p className="note">Button not opening? Send the word JOIN, with your name, country and age group, on WhatsApp to +254 758 378 729. If you are inside Facebook, tap the three dots and choose Open in browser.</p>
        </div>
      </header>

      <section className="plan">
        <div className="wrap">
          <h2>What we are building</h2>
          <div className="cards">
            <div className="card"><h3>Real people</h3><p>Profiles are checked, and fake accounts and scammers are removed.</p></div>
            <div className="card"><h3>Your community</h3><p>Meet Black East Africans in Kenya, Tanzania, Uganda and across the diaspora.</p></div>
            <div className="card"><h3>Free to start</h3><p>Joining is free. Paid extras may come later, and we will say so before you pay anything.</p></div>
          </div>
        </div>
      </section>

      <section className="steps">
        <div className="wrap">
          <h2>How to join</h2>
          <ol>
            <li><span className="n">1</span><p>Tap the button. WhatsApp opens with a message already written.</p></li>
            <li><span className="n">2</span><p>Add your name, your country and your age group, then send it.</p></li>
            <li><span className="n">3</span><p>We invite you when the community opens.</p></li>
          </ol>
          <a className="cta" href={JOIN}>Join the waitlist on WhatsApp</a>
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
