import Link from 'next/link'
import { buildMetadata, buildFAQSchema } from '@/lib/seo'
import { getAllVendors } from '@/lib/vendorData'
import GuideTripCta from '../../GuideTripCta'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Arusha Travel Guide: Gateway to Tanzania Safaris & Kilimanjaro | OSARE',
  description:
    'Arusha travel guide: how to get there from the airport, how many nights to stay, what to do, and how it connects to the Serengeti, Ngorongoro, Tarangire and Kilimanjaro.',
  path: '/guides/tanzania/arusha',
})

const FAQS = [
  {
    question: 'Why do most Tanzania safaris start in Arusha?',
    answer:
      'Arusha is the hub for the northern safari circuit. The Serengeti, Ngorongoro Crater, Tarangire and Lake Manyara are all reached from here by road or by a short flight, and Kilimanjaro lies about 80 kilometres to the east.',
  },
  {
    question: 'Which airport do I fly into for Arusha?',
    answer:
      'Most international visitors fly into Kilimanjaro International Airport (JRO), about 60 kilometres east of Arusha and roughly an hour by road. Arusha Airport (ARK), close to the city, handles domestic flights, for example from Zanzibar and Dar es Salaam, and light aircraft to the northern parks.',
  },
  {
    question: 'How many nights should I spend in Arusha?',
    answer:
      'One night is usually enough to connect smoothly with a safari. Two nights give you time for Arusha National Park, a coffee estate visit, or a slower start after a long flight. If you plan to climb Mount Meru, allow extra days for the trek.',
  },
  {
    question: 'Is Arusha National Park worth a visit?',
    answer:
      'Yes, as a short trip. It is a compact, green park on the slopes of Mount Meru, about 25 kilometres from the city, with forest, lakes and crater scenery. Expect giraffe, buffalo, colobus monkeys and flamingos rather than lions.',
  },
  {
    question: 'What is the weather like in Arusha?',
    answer:
      'Arusha sits at about 1,400 metres above sea level, so the climate is cooler and more temperate than the coast. Mornings and evenings can be fresh, and Mount Meru is usually clearest early in the day.',
  },
  {
    question: 'Can I get to Arusha from Nairobi or Dar es Salaam?',
    answer:
      'Yes. Besides flying, you can reach Arusha by bus or shuttle from Nairobi and from Dar es Salaam. Confirm the company, the departure point and the fare before you travel.',
  },
]

function isArushaItem(v) {
  if (v.type !== 'safari' || !v.slug) return false
  const dest = Array.isArray(v.destinations) ? v.destinations.join(' ') : ''
  return /arusha/i.test(`${v.title || ''} ${v.location || ''} ${v.vendorOffice || ''} ${dest}`)
}

export default async function ArushaGuide() {
  let packages = []
  try {
    const all = await getAllVendors()
    packages = all.filter(isArushaItem).slice(0, 6)
  } catch (e) {
    packages = []
  }

  return (
    <main className="min-h-screen bg-[#f7f9fc] text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFAQSchema(FAQS)) }}
      />

      {/* HERO */}
      <section className="relative isolate flex min-h-[85vh] items-end overflow-hidden bg-[#0f2a5c] text-white">
        <img
          src="https://images.unsplash.com/photo-1439792675105-701e6a4ab6f0?q=80&w=1600&auto=format&fit=crop"
          alt="Mount Meru silhouetted against the sky near Arusha, Tanzania"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f2a5c]/60 via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-8">
          <div className="mb-6 flex flex-wrap gap-3 text-sm font-semibold">
            <span className="rounded-full bg-white/15 px-4 py-2 backdrop-blur">🇹🇿 TANZANIA</span>
            <span className="rounded-full bg-emerald-500 px-4 py-2 text-white">🦁 SAFARI HUB</span>
            <span className="rounded-full bg-white/15 px-4 py-2 backdrop-blur">🏔️ MOUNT MERU</span>
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-sky-100">
            Where northern Tanzania begins
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-tight sm:text-7xl lg:text-8xl">
            Arusha
            <span className="block text-yellow-200">Travel Guide</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-sky-50 sm:text-xl">
            The gateway to the Serengeti, Ngorongoro, Tarangire and
            Kilimanjaro. Here is how to arrive, how long to stay, and what
            to do before or after your safari.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#trips-stays" className="rounded-2xl bg-amber-400 px-7 py-4 font-black text-[#1e3a8a] shadow-xl transition hover:bg-amber-300">
              See Trips & Stays
            </a>
            <Link href="/safari" className="rounded-2xl bg-yellow-400 px-7 py-4 font-black text-[#1e3a8a] shadow-xl transition hover:bg-yellow-300">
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
          <Link href="/guides/tanzania/ngorongoro" className="rounded-full bg-lime-50 px-5 py-2 font-semibold text-lime-800 transition hover:bg-lime-100">🦏 Ngorongoro</Link>
          <Link href="/guides/tanzania/kilimanjaro" className="rounded-full bg-yellow-50 px-5 py-2 font-semibold text-yellow-800 transition hover:bg-yellow-100">🏔️ Kilimanjaro</Link>
        </div>
      </section>

      {/* TRIPS AND STAYS (moved up) */}
      <div id="trips-stays" className="scroll-mt-6">
        <GuideTripCta
          country="Tanzania"
          wide
          links={[
            { label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.go.tz' },
            { label: 'Tanzania e-Visa (Immigration)', href: 'https://visa.immigration.go.tz' },
            { label: 'Tanzania National Parks (TANAPA)', href: 'https://www.tanzaniaparks.go.tz' },
          ]}
        />
      </div>

      {/* INTRO + FACTS */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr]">
            <div>
              <p className="font-bold uppercase tracking-widest text-emerald-700">Welcome to Arusha</p>
              <h2 className="mt-3 text-4xl font-black text-[#1e3a8a]">The safari capital of Tanzania</h2>
              <p className="mt-6 text-lg leading-8 text-slate-700">
                Arusha is a busy highland city at the foot of Mount Meru, in
                northern Tanzania. For most visitors it is not the
                destination but the starting point: nearly every northern
                circuit safari begins or ends here. Kilimanjaro climbs start
                from Moshi, about 80 km to the east.
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                The city is worth a night or two. It has markets, coffee
                estates on its edges, a cooler climate than the coast, and on
                a clear morning views of Mount Meru and sometimes Kilimanjaro.
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Many safari companies have their offices here, which makes it
                an easy place to meet your operator and sort out last
                details before you leave.
              </p>
            </div>

            <div className="rounded-3xl bg-[#1e3a8a] p-8 text-white shadow-xl">
              <h3 className="text-2xl font-black">Quick facts</h3>
              <ul className="mt-5 space-y-4 text-sky-50">
                <li>⛰️ About 1,400 m above sea level, cooler than the coast</li>
                <li>✈️ Kilimanjaro Airport (JRO) is about 60 km away</li>
                <li>🛩️ Arusha Airport (ARK) handles domestic flights</li>
                <li>🏔️ Mount Meru, 4,566 m, rises beside the city</li>
                <li>🦏 Ngorongoro is roughly a four hour drive</li>
                <li>🌋 Kilimanjaro is about 80 km to the east</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              { src: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/20-trekking-line.jpg', alt: 'A line of trekkers on the Kilimanjaro trail', cap: 'Kilimanjaro climbs start from Moshi' },
              { src: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/15-tents-sunrise.jpg', alt: 'Tents at sunrise above the clouds on Kilimanjaro', cap: 'Sunrise above the clouds' },
              { src: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/16-summit-sign-couple.jpg', alt: 'Climbers at the Uhuru Peak sign on Kilimanjaro', cap: 'Summit day at Uhuru Peak' },
            ].map((p) => (
              <figure key={p.src} className="overflow-hidden rounded-2xl bg-white shadow-md">
                <Link href="/kilimanjaro" aria-label="See Kilimanjaro climbs on OSARE">
                  <img src={p.src} alt={p.alt} loading="lazy" className="h-64 w-full object-cover" />
                </Link>
                <figcaption className="px-4 pt-3 text-sm font-semibold text-slate-700">{p.cap}</figcaption>
                <div className="flex flex-col gap-2 px-4 pb-4 pt-3">
                  <Link href="/kilimanjaro" className="text-sm font-bold text-[#c2410c] hover:underline">
                    See Kilimanjaro climbs →
                  </Link>
                  <a
                    href={`https://wa.me/254758378729?text=${encodeURIComponent('Hello OSARE, I would like to enquire about a Kilimanjaro climb (starting from Moshi). I saw it on the Arusha guide.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25d366] py-3 text-sm font-bold text-white hover:bg-[#1ebe5b]"
                  >
                    <span aria-hidden="true">💬</span> Enquire on WhatsApp
                  </a>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ARUSHA */}
      <section className="bg-[#eff6ff]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-emerald-700">Why Arusha?</p>
          <h2 className="mt-3 text-4xl font-black text-[#1e3a8a]">Everything in the north starts here</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: '🦁', title: 'Northern circuit', text: 'The Serengeti, Ngorongoro, Tarangire and Lake Manyara are all reached from Arusha.' },
              { icon: '🏔️', title: 'Kilimanjaro and Meru', text: 'Climb operators are based here, and Mount Meru is on the edge of the city.' },
              { icon: '☕', title: 'Coffee estates', text: 'Lodges on coffee farms offer green gardens and views of Mount Meru.' },
              { icon: '🛩️', title: 'Fly-in safaris', text: 'Light aircraft link Arusha with airstrips in the northern parks.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="text-4xl">{item.icon}</div>
                <h3 className="mt-5 text-xl font-black text-[#1e3a8a]">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CinemaBand
        src="https://images.unsplash.com/photo-1703934169695-9c91c8bc69c3?q=80&w=1600&auto=format&fit=crop"
        alt="A giraffe running through a field next to trees in Tanzania"
        kicker="Northern Tanzania"
        title="Wildlife is closer than you think"
      />

      {/* THINGS TO DO */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-emerald-700">Things to do</p>
          <h2 className="mt-3 text-4xl font-black text-[#1e3a8a]">What to do in and around Arusha</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { icon: '🦒', title: 'Arusha National Park', text: 'A compact, green park about 25 km from the city, on the slopes of Mount Meru. Expect giraffe, buffalo, colobus monkeys and flamingos on the Momella lakes. A canoe safari or a forest walk fits into one day.' },
              { icon: '🥾', title: 'Climb Mount Meru', text: 'Tanzania\'s second-highest mountain is a quieter alternative to Kilimanjaro, and many trekkers use it as a warm-up. Allow several days for the climb.' },
              { icon: '☕', title: 'Visit a coffee estate', text: 'Many lodges sit on working coffee farms on the edge of town. A tour or a long lunch is an easy first or last day.' },
              { icon: '🛍️', title: 'Markets and town', text: 'Walk the markets and the town centre for crafts, food and a first taste of Tanzanian city life before heading into the parks.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-[#f7f9fc] p-7 shadow-sm">
                <div className="text-3xl">{item.icon}</div>
                <h3 className="mt-3 text-xl font-black text-[#1e3a8a]">{item.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CinemaBand
        src="https://images.unsplash.com/photo-1664270734194-256bbb732959?q=80&w=1600&auto=format&fit=crop"
        alt="Elephants in Tarangire National Park, Tanzania"
        kicker="Next stop: Tarangire"
        title="Elephants and baobabs, a short drive away"
      />

      {/* PLANNING */}
      <section className="bg-[#f0fdf4]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-emerald-700">Planning your visit</p>
          <h2 className="mt-3 text-4xl font-black text-[#1e3a8a]">What to know before you go</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { icon: '✈️', title: 'Getting there by air', text: 'Most international visitors land at Kilimanjaro International Airport, about an hour from Arusha. Arusha Airport, closer to the city, takes domestic flights and light aircraft.' },
              { icon: '🚌', title: 'Getting there by road', text: 'Buses and shuttles run to Arusha from Nairobi and from Dar es Salaam. Confirm the company, departure point and fare before you travel.' },
              { icon: '🛏️', title: 'How long to stay', text: 'One night is enough to connect with a safari. Two nights give you time for Arusha National Park or a coffee estate.' },
              { icon: '🏨', title: 'Where to stay', text: 'Choose a coffee estate lodge for gardens and views, or a hotel in town for easy access to restaurants and your operator\'s office.' },
              { icon: '🌤️', title: 'Weather', text: 'At about 1,400 m the climate is temperate. Pack a light jacket for mornings and evenings. Mount Meru is clearest early in the day.' },
              { icon: '🧭', title: 'Next stops', text: 'From Arusha, continue to Tarangire and Lake Manyara, then Ngorongoro Crater and the Serengeti on the northern circuit.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-white p-7 shadow-sm">
                <div className="text-3xl">{item.icon}</div>
                <h3 className="mt-3 text-xl font-black text-[#1e3a8a]">{item.title}</h3>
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
            <h2 className="mt-3 text-4xl font-black text-[#1e3a8a]">Safaris and climbs from Arusha</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
              Compare these offers, then send a free enquiry. The operator confirms the final price and dates.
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
      <section className="bg-[#eff6ff]">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-emerald-700">Questions</p>
          <h2 className="mt-3 text-4xl font-black text-[#1e3a8a]">Arusha travel FAQ</h2>
          <div className="mt-8 space-y-4">
            {FAQS.map((f) => (
              <div key={f.question} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="text-lg font-black text-[#1e3a8a]">{f.question}</h3>
                <p className="mt-2 leading-7 text-slate-600">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TANZANIA NETWORK */}
      <section className="bg-gradient-to-br from-[#1e3a8a] to-[#0f766e] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="font-bold uppercase tracking-widest text-sky-200">Explore Tanzania</p>
          <h2 className="mt-3 text-4xl font-black">From Arusha, the whole north opens up</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-sky-50">
            Continue to the crater, the plains or the mountain, or finish on
            the beaches of Zanzibar.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/guides/tanzania/ngorongoro" className="rounded-2xl bg-white px-6 py-4 font-black text-[#1e3a8a] transition hover:bg-sky-50">🦏 Ngorongoro</Link>
            <Link href="/guides/tanzania/serengeti" className="rounded-2xl bg-yellow-400 px-6 py-4 font-black text-[#1e3a8a] transition hover:bg-yellow-300">🐃 Serengeti</Link>
            <Link href="/guides/tanzania/kilimanjaro" className="rounded-2xl bg-orange-400 px-6 py-4 font-black text-white transition hover:bg-orange-500">🏔️ Kilimanjaro</Link>
            <Link href="/guides/tanzania" className="rounded-2xl border border-white/30 bg-white/10 px-6 py-4 font-black backdrop-blur transition hover:bg-white/20">🇹🇿 Tanzania Guide</Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-r from-[#f97316] via-[#fb923c] to-[#f59e0b] text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:px-8">
          <p className="font-bold uppercase tracking-[0.25em] text-orange-50">Ready to plan your Tanzania trip?</p>
          <h2 className="mt-4 text-4xl font-black sm:text-5xl">Compare operators and message them directly.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-orange-50">
            Browse safari and climbing operators, then ask for a quote. It is free to ask.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/safari" className="rounded-2xl bg-[#1e3a8a] px-8 py-4 font-black text-white shadow-xl transition hover:bg-[#172a69]">🦁 Browse Safaris on OSARE</Link>
            <Link href="/" className="rounded-2xl bg-white px-8 py-4 font-black text-orange-700 shadow-xl transition hover:bg-orange-50">🏠 Back to eaSafariRoutes</Link>
          </div>
        </div>
      </section>

      {/* FOOTER NOTE */}
      <section className="bg-[#1e3a8a] px-6 py-8 text-center text-sm text-sky-100">
        <p>© {new Date().getFullYear()} eaSafariRoutes — East Africa Travel, Routes &amp; Discovery</p>
      </section>
    </main>
  )
}

function CinemaBand({ src, alt, kicker, title }) {
  return (
    <section className="relative isolate flex h-[55vh] min-h-[360px] items-end overflow-hidden bg-[#0f2a5c]">
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-12 text-white lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
          {kicker}
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-5xl">
          {title}
        </h2>
      </div>
    </section>
  )
}
