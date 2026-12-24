import Link from 'next/link'
import { buildMetadata, buildFAQSchema } from '@/lib/seo'
import { getAllVendors } from '@/lib/vendorData'
import GuideTripCta from '../../GuideTripCta'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Ngorongoro Crater Travel Guide: Best Time, Safari & Where to Stay | OSARE',
  description:
    'Plan a Ngorongoro Crater safari: when to go, how long to stay, rim lodges or Karatu, how to combine it with the Serengeti, and operators you can compare and contact free.',
  path: '/guides/tanzania/ngorongoro',
})

const FAQS = [
  {
    question: 'How big is the Ngorongoro Crater?',
    answer:
      'The crater floor covers about 260 square kilometres and is about 20 kilometres wide. The walls rise more than 600 metres above the floor. It is often described as the largest intact, unflooded volcanic caldera in the world.',
  },
  {
    question: 'Can you see the Big Five in Ngorongoro Crater?',
    answer:
      'Yes. Lion, leopard, elephant, buffalo and black rhino all live in the crater, and it is regarded as one of the best places in Tanzania to see the Big Five. Giraffes live in the wider conservation area but not on the crater floor.',
  },
  {
    question: 'How long do you need at Ngorongoro Crater?',
    answer:
      'Most visitors do one early-morning descent and spend about five to six hours on the crater floor. Time inside the crater is limited per vehicle, so an early start gives you the most.',
  },
  {
    question: 'When is the best time to visit Ngorongoro Crater?',
    answer:
      'The animals live in the crater all year, so there is no bad time. The dry months from June to October give the clearest roads and views. January and February are green and good for photography. March to May are the long rains, with fewer visitors and muddier tracks.',
  },
  {
    question: 'Is it better to stay on the crater rim or in Karatu?',
    answer:
      'Rim lodges give you the famous view and the earliest descent, usually at a higher price and in cooler weather. Lodges around Karatu, below the rim, are often better value and have gardens, and the drive up to the crater is short. Both work, and an early start matters more than the address.',
  },
  {
    question: 'How far is Ngorongoro Crater from Arusha?',
    answer:
      'It is roughly a four hour drive from Arusha, so most operators combine it with Lake Manyara, Tarangire or the Serengeti on a longer northern circuit safari.',
  },
  {
    question: 'Are there extra fees for the crater?',
    answer:
      'Yes. Besides conservation area entry, there is a separate crater service fee charged per vehicle for each descent. Operators either include it in the package price or list it separately, so ask what your quote covers. Fees change, so confirm the current amount with your operator.',
  },
]

function isNgorongoroItem(v) {
  if (v.type !== 'safari' || !v.slug) return false
  const dest = Array.isArray(v.destinations) ? v.destinations.join(' ') : ''
  return /ngorongoro/i.test(`${v.title || ''} ${v.location || ''} ${dest}`)
}

export default async function NgorongoroGuide() {
  let packages = []
  try {
    const all = await getAllVendors()
    packages = all.filter(isNgorongoroItem).slice(0, 6)
  } catch (e) {
    packages = []
  }

  return (
    <main className="min-h-screen bg-[#f6faf7] text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFAQSchema(FAQS)) }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#064e3b] via-[#0f766e] to-[#65a30d] text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-yellow-200/20 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />

        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="mb-6 flex flex-wrap gap-3 text-sm font-semibold">
            <span className="rounded-full bg-white/15 px-4 py-2 backdrop-blur">🇹🇿 TANZANIA</span>
            <span className="rounded-full bg-emerald-500 px-4 py-2 text-white">🦏 BIG FIVE</span>
            <span className="rounded-full bg-white/15 px-4 py-2 backdrop-blur">🌍 UNESCO SITE</span>
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-emerald-100">
            Tanzania's wildlife amphitheatre
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Ngorongoro Crater
            <span className="block text-yellow-200">Travel Guide</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-emerald-50 sm:text-xl">
            A volcanic caldera more than 600 metres deep, with a floor full
            of lions, rhinos, elephants and flamingos. One morning here can
            be the best game drive of your trip.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/safari" className="rounded-2xl bg-yellow-400 px-7 py-4 font-black text-[#064e3b] shadow-xl transition hover:bg-yellow-300">
              🔎 Browse Safaris on OSARE
            </Link>
            <Link href="/guides/tanzania" className="rounded-2xl border border-white/40 bg-white/10 px-7 py-4 font-bold backdrop-blur transition hover:bg-white/20">
              🇹🇿 Tanzania Guide
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK NAVIGATION */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3 px-6 py-5 lg:px-8">
          <Link href="/" className="rounded-full bg-slate-100 px-5 py-2 font-semibold transition hover:bg-slate-200">🏠 Home</Link>
          <Link href="/safari" className="rounded-full bg-emerald-50 px-5 py-2 font-semibold text-emerald-800 transition hover:bg-emerald-100">🦁 Search Safaris</Link>
          <Link href="/guides/tanzania" className="rounded-full bg-cyan-50 px-5 py-2 font-semibold text-cyan-800 transition hover:bg-cyan-100">🇹🇿 Tanzania</Link>
          <Link href="/guides/tanzania/serengeti" className="rounded-full bg-orange-50 px-5 py-2 font-semibold text-orange-800 transition hover:bg-orange-100">🐃 Serengeti</Link>
          <Link href="/guides/tanzania/kilimanjaro" className="rounded-full bg-yellow-50 px-5 py-2 font-semibold text-yellow-800 transition hover:bg-yellow-100">🏔️ Kilimanjaro</Link>
        </div>
      </section>

      {/* INTRO + FACTS */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr]">
            <div>
              <p className="font-bold uppercase tracking-widest text-emerald-700">Welcome to Ngorongoro</p>
              <h2 className="mt-3 text-4xl font-black text-[#064e3b]">A world inside a volcano</h2>
              <p className="mt-6 text-lg leading-8 text-slate-700">
                The Ngorongoro Crater lies in northern Tanzania, inside the
                Ngorongoro Conservation Area. It is a collapsed volcano, a
                caldera, and it is often described as the largest intact,
                unflooded caldera in the world.
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                The steep walls trap an almost self-contained ecosystem on
                the crater floor, with grassland, a soda lake, marshes and
                forest. Because the animals can see and be seen across open
                ground, sightings are often quick and close.
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Unlike a national park, the conservation area is shared with
                the Maasai, who graze their cattle in the highlands around
                the crater. The area has been a UNESCO World Heritage Site
                since 1979.
              </p>
            </div>

            <div className="rounded-3xl bg-[#064e3b] p-8 text-white shadow-xl">
              <h3 className="text-2xl font-black">Quick facts</h3>
              <ul className="mt-5 space-y-4 text-emerald-50">
                <li>📏 About 260 km² of crater floor, around 20 km wide</li>
                <li>⬇️ Walls more than 600 m above the floor</li>
                <li>⛰️ Rim at roughly 2,300 m, so mornings are cool</li>
                <li>🦏 Lion, leopard, elephant, buffalo and black rhino</li>
                <li>🐘 More than 25,000 large animals live on the floor</li>
                <li>🦒 No giraffes on the crater floor</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHY VISIT */}
      <section className="bg-[#ecfdf5]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-emerald-700">Why visit Ngorongoro?</p>
          <h2 className="mt-3 text-4xl font-black text-[#064e3b]">Big game in a single morning</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: '🦁', title: 'Dense predators', text: 'Lions, hyenas and other predators hunt on the open floor, often in clear view.', bg: 'bg-white' },
              { icon: '🦏', title: 'Black rhino', text: 'One of the few places in Tanzania where rhinos can still be seen with reasonable luck.', bg: 'bg-white' },
              { icon: '🦩', title: 'Lake Magadi', text: 'The soda lake on the floor attracts flamingos and many other birds.', bg: 'bg-white' },
              { icon: '🌄', title: 'Rim views', text: 'The view from the rim at sunrise is worth the early start on its own.', bg: 'bg-white' },
            ].map((item) => (
              <div key={item.title} className={`rounded-3xl ${item.bg} p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}>
                <div className="text-4xl">{item.icon}</div>
                <h3 className="mt-5 text-xl font-black text-[#064e3b]">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEST TIME */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-emerald-700">When to go</p>
          <h2 className="mt-3 text-4xl font-black text-[#064e3b]">Best time to visit the crater</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
            The animals stay in the crater all year, so the seasons change
            the light and the crowds more than the wildlife.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { title: 'June to October', tag: 'Dry season', text: 'The clearest roads and views, and the most visitors. Book early for July and August.', bg: 'bg-yellow-50' },
              { title: 'January and February', tag: 'Green and short dry', text: 'Fresh green grass and good photography. Popular because it is drier than the long rains.', bg: 'bg-emerald-50' },
              { title: 'March to May', tag: 'Long rains', text: 'Fewer visitors and lower prices, but muddier tracks and more cloud.', bg: 'bg-cyan-50' },
            ].map((s) => (
              <div key={s.title} className={`rounded-3xl ${s.bg} p-7`}>
                <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">{s.tag}</p>
                <h3 className="mt-2 text-2xl font-black text-[#064e3b]">{s.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANNING */}
      <section className="bg-[#f0fdf4]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-emerald-700">Planning your visit</p>
          <h2 className="mt-3 text-4xl font-black text-[#064e3b]">What to know before you go</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { icon: '🚗', title: 'Getting there', text: 'Most trips start in Arusha, roughly a four hour drive from the crater. Many travellers fly into Kilimanjaro Airport and drive from there.' },
              { icon: '🌅', title: 'How long to stay', text: 'Plan one early descent. Time on the floor is limited per vehicle, usually about five to six hours, so leave at dawn.' },
              { icon: '🛏️', title: 'Where to sleep', text: 'Rim lodges give the view and the earliest start. Lodges around Karatu cost less and have gardens. Both work well.' },
              { icon: '💵', title: 'Fees', text: 'On top of entry there is a crater service fee per vehicle for each descent. Ask whether your quote includes it, and confirm the current amount.' },
              { icon: '🧥', title: 'What to bring', text: 'Warm layers for the rim in the morning, sun protection for the floor, binoculars and a camera with a zoom lens.' },
              { icon: '🧭', title: 'Combine it', text: 'Ngorongoro usually sits between Lake Manyara or Tarangire and the Serengeti on the northern circuit.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-white p-7 shadow-sm">
                <div className="text-3xl">{item.icon}</div>
                <h3 className="mt-3 text-xl font-black text-[#064e3b]">{item.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OSARE PACKAGES (only shows when matching listings exist) */}
      {packages.length > 0 ? (
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <p className="font-bold uppercase tracking-widest text-emerald-700">On OSARE</p>
            <h2 className="mt-3 text-4xl font-black text-[#064e3b]">Safaris that include Ngorongoro</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
              Compare these packages, then send a free enquiry. The operator confirms the final price and dates.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {packages.map((p) => (
                <div key={p.id} className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  {p.image ? (
                    <img src={p.image} alt={p.title} loading="lazy" className="h-40 w-full rounded-xl object-cover" />
                  ) : null}
                  <p className="font-bold text-slate-900">{p.title}</p>
                  <p className="text-sm text-slate-500">{p.vendor}</p>
                  <Link
                    href={`/safari/${p.slug}`}
                    className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#f97316] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ea580c]"
                  >
                    View details and enquire
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      <section className="bg-[#ecfdf5]">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-emerald-700">Questions</p>
          <h2 className="mt-3 text-4xl font-black text-[#064e3b]">Ngorongoro Crater FAQ</h2>
          <div className="mt-8 space-y-4">
            {FAQS.map((f) => (
              <div key={f.question} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="text-lg font-black text-[#064e3b]">{f.question}</h3>
                <p className="mt-2 leading-7 text-slate-600">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TANZANIA NETWORK */}
      <section className="bg-gradient-to-br from-[#064e3b] to-[#047857] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-emerald-200">Explore Tanzania</p>
          <h2 className="mt-3 text-4xl font-black">Ngorongoro is one stop on the northern circuit</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-emerald-50">
            Pair the crater with the Serengeti's open plains, climb
            Kilimanjaro, or finish on the beaches of Zanzibar.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/guides/tanzania/serengeti" className="rounded-2xl bg-white px-6 py-4 font-black text-emerald-800 transition hover:bg-emerald-50">🐃 Serengeti Guide</Link>
            <Link href="/guides/tanzania/kilimanjaro" className="rounded-2xl bg-yellow-400 px-6 py-4 font-black text-[#064e3b] transition hover:bg-yellow-300">🏔️ Kilimanjaro</Link>
            <Link href="/guides/tanzania/zanzibar" className="rounded-2xl bg-orange-400 px-6 py-4 font-black text-white transition hover:bg-orange-500">🏝️ Zanzibar</Link>
            <Link href="/guides/tanzania" className="rounded-2xl border border-white/30 bg-white/10 px-6 py-4 font-black backdrop-blur transition hover:bg-white/20">🇹🇿 Tanzania Guide</Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-r from-[#f97316] via-[#fb923c] to-[#f59e0b] text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:px-8">
          <p className="font-bold uppercase tracking-[0.25em] text-orange-50">Ready to plan your Ngorongoro trip?</p>
          <h2 className="mt-4 text-4xl font-black sm:text-5xl">Compare operators and message them directly.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-orange-50">
            Browse safari operators and camps, then ask for a quote. It is free to ask.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/safari" className="rounded-2xl bg-[#064e3b] px-8 py-4 font-black text-white shadow-xl transition hover:bg-[#043b2c]">🦁 Browse Safaris on OSARE</Link>
            <Link href="/" className="rounded-2xl bg-white px-8 py-4 font-black text-orange-700 shadow-xl transition hover:bg-orange-50">🏠 Back to eaSafariRoutes</Link>
          </div>
        </div>
      </section>

      {/* FOOTER NOTE */}
      <section className="bg-[#064e3b] px-6 py-8 text-center text-sm text-emerald-100">
        <p>© {new Date().getFullYear()} eaSafariRoutes — East Africa Travel, Routes &amp; Discovery</p>
      </section>
      <GuideTripCta
        country="Tanzania"
        wide
        links={[
          { label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.go.tz' },
          { label: 'Tanzania e-Visa (Immigration)', href: 'https://visa.immigration.go.tz' },
        ]}
      />
    </main>
  )
}
