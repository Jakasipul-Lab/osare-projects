import Link from 'next/link'
import { buildMetadata, buildFAQSchema } from '@/lib/seo'
import { getAllVendors } from '@/lib/vendorData'
import GuideTripCta from '../../../GuideTripCta'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Kilimanjaro Lemosho Route: Itinerary, Days, Prices & Operators | OSARE',
  description:
    'Lemosho Route on Kilimanjaro: a quiet western start, the Shira Plateau and a longer schedule that helps acclimatisation. Typical day by day plan, what is included and operators to compare.',
  path: '/guides/tanzania/kilimanjaro/lemosho',
})

const DAYS = [
  { d: 'Day 1', t: 'Arrival in Moshi', x: 'Airport transfer, a hotel night in Moshi and a briefing with your guide.' },
  { d: 'Day 2', t: 'Londorossi Gate to the forest camp', x: 'Drive to the western side, register at the gate and walk through rainforest to the first camp.' },
  { d: 'Day 3', t: 'Forest camp to Shira 1 Camp', x: 'Leave the forest and climb onto the open moorland of the Shira Plateau.' },
  { d: 'Day 4', t: 'Shira 1 to Shira 2 Camp', x: 'A short, gentle day across the plateau, which gives your body time to adjust.' },
  { d: 'Day 5', t: 'Shira 2 to Lava Tower, then Barranco Camp', x: 'Climb high to Lava Tower, then drop to Barranco to sleep lower. This helps you acclimatise.' },
  { d: 'Day 6', t: 'Barranco Wall to Karanga Camp', x: 'Scramble up the Barranco Wall, then continue to Karanga.' },
  { d: 'Day 7', t: 'Karanga Camp to Barafu Camp', x: 'A short walk to the base camp for the summit. Rest early.' },
  { d: 'Day 8', t: 'Summit night: Uhuru Peak, then down to Mweka Camp', x: 'Start around midnight. Reach Uhuru Peak (5,895 m) at sunrise, then descend to Mweka Camp.' },
  { d: 'Day 9', t: 'Mweka Camp to Mweka Gate, then Moshi', x: 'Walk down, receive your summit certificate and return to the hotel in Moshi.' },
  { d: 'Day 10', t: 'Departure', x: 'Transfer to the airport.' },
]

const FAQS = [
  {
    question: 'How many days does the Lemosho Route take?',
    answer:
      'Lemosho is usually climbed in 7 to 8 days on the mountain. Packages that include hotel nights in Moshi and airport transfers are often sold as 9 or 10 days in total.',
  },
  {
    question: 'Why is Lemosho good for acclimatisation?',
    answer:
      'The schedule is longer and gentler than shorter routes, and it includes the climb to Lava Tower followed by a night lower at Barranco. More days at altitude give your body more time to adjust, which improves your chance of reaching the summit.',
  },
  {
    question: 'What is the difference between Lemosho and Machame?',
    answer:
      'Both are camping routes that join near Lava Tower and Barranco. Lemosho starts on the quieter western side and spends more days on the Shira Plateau, so it takes longer and is usually more expensive. Machame is shorter and busier.',
  },
  {
    question: 'Is Lemosho a good route for beginners?',
    answer:
      'Many operators recommend the longer versions of Lemosho for first-time climbers because of the extra time to adjust to altitude. It is still a demanding climb with a long summit night, so check with a doctor first.',
  },
  {
    question: 'When is the best time to climb Lemosho?',
    answer:
      'Operators advertise late December to early March and mid June to late October as the best months to climb Kilimanjaro. Lemosho follows the same seasons.',
  },
  {
    question: 'Is the price all inclusive?',
    answer:
      'Packages usually include park fees, camping, guides, porters, meals and transfers, and usually exclude flights, visas, insurance, gear hire and tips. Ask the operator to confirm exactly what is included before you book.',
  },
]

function priceNumber(item) {
  const raw = String(item.priceLabel || '').replace(/,/g, '')
  const fromLabel = /[a-z]/i.test(raw) ? 0 : Number(raw)
  const n = fromLabel || Number(item.priceValue) || 0
  return n > 1 ? n : 0
}

function priceText(item) {
  const raw = String(item.priceLabel || '').trim()
  if (/[a-z]/i.test(raw)) return raw
  const n = priceNumber(item)
  if (n > 0) return `${item.currency || 'USD'} ${n.toLocaleString('en-US')} per person`
  return 'Request a quote'
}

function isLemoshoItem(v) {
  if (v.type !== 'safari' || !v.slug) return false
  return /lemosho/i.test(String(v.title || ''))
}

export default async function LemoshoPage() {
  let offers = []
  try {
    const all = await getAllVendors()
    offers = all
      .filter(isLemoshoItem)
      .sort((a, b) => {
        const pa = priceNumber(a)
        const pb = priceNumber(b)
        if (pa && pb) return pa - pb
        if (pa) return -1
        if (pb) return 1
        return 0
      })
  } catch (e) {
    offers = []
  }

  return (
    <main className="min-h-screen bg-stone-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFAQSchema(FAQS)) }}
      />

      <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-800 px-6 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            Tanzania · Kilimanjaro · Route guide
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Kilimanjaro Lemosho Route
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-100">
            A quiet start on the western side, a crossing of the Shira Plateau and a longer schedule
            that gives your body more time to adjust to the altitude. Lemosho is one of the best
            routes for reaching the summit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/request-a-trip?destination=Kilimanjaro"
              className="rounded-full bg-amber-400 px-6 py-3 font-bold text-slate-900 transition hover:bg-amber-300"
            >
              Enquire about a Lemosho climb
            </Link>
            <Link
              href="/kilimanjaro"
              className="rounded-full border border-white/40 px-6 py-3 font-bold text-white transition hover:bg-white/10"
            >
              Compare all routes
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="mb-16 grid gap-6 md:grid-cols-2">
          <img
            src="https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/20-trekking-line.jpg"
            alt="Climbers walking in a line on the Lemosho Route, Kilimanjaro"
            loading="lazy"
            className="h-80 w-full rounded-2xl object-cover"
          />
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-800">Route at a glance</p>
            <ul className="mt-4 space-y-3 text-gray-700">
              <li><strong>Days on the mountain:</strong> usually 7 to 8</li>
              <li><strong>Start:</strong> western side, Londorossi Gate</li>
              <li><strong>Highlights:</strong> rainforest, the Shira Plateau, Lava Tower, Barranco Wall</li>
              <li><strong>Summit:</strong> Uhuru Peak, 5,895 m</li>
              <li><strong>Sleeping:</strong> tents</li>
              <li><strong>Best for:</strong> climbers who want more time to acclimatise and fewer crowds at the start</li>
            </ul>
          </div>
        </section>

        <section className="mb-16">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { src: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/15-tents-sunrise.jpg', alt: 'Tents at sunrise above the clouds on Kilimanjaro', cap: 'Camp above the clouds' },
              { src: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/16-summit-sign-couple.jpg', alt: 'Climbers at the Uhuru Peak sign on Kilimanjaro', cap: 'Summit day at Uhuru Peak' },
              { src: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/18-hiker-woman-kili.jpg', alt: 'A hiker on the trail with Kilimanjaro behind', cap: 'On the trail' },
            ].map((p) => (
              <figure key={p.src} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img src={p.src} alt={p.alt} loading="lazy" className="h-64 w-full object-cover" />
                <figcaption className="px-4 py-3 text-sm font-semibold text-gray-700">{p.cap}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900">Typical day by day plan</h2>
          <p className="mt-3 max-w-3xl leading-7 text-gray-600">
            This is the usual Lemosho schedule for a 10 day package with hotel nights in Moshi. The
            operator confirms the exact plan, timings and camps when you enquire.
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {DAYS.map((x) => (
              <li key={x.d} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-bold text-blue-700">{x.d}</p>
                <h3 className="mt-1 text-lg font-bold text-gray-900">{x.t}</h3>
                <p className="mt-2 leading-7 text-gray-600">{x.x}</p>
              </li>
            ))}
          </ol>
        </section>

        {offers.length > 0 ? (
          <section className="mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900">Lemosho climbs on OSARE</h2>
            <p className="mt-3 max-w-3xl leading-7 text-gray-600">
              Compare the operators below, then open one and send a free enquiry. Prices are the lowest
              the operator advertises, in USD per person, and the operator confirms the final price and
              dates. Holiday departures have special prices on the{' '}
              <Link href="/kilimanjaro" className="font-semibold text-blue-800 underline">
                Kilimanjaro comparison page
              </Link>
              .
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {offers.map((o) => (
                <div key={o.id} className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  {o.image ? (
                    <img src={o.image} alt={`${o.vendor} Lemosho Route`} loading="lazy" className="h-40 w-full rounded-lg object-cover" />
                  ) : null}
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-slate-900">{o.vendor}</p>
                    {o.isVerified ? (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                        OSARE Verified
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm text-slate-500">{o.title}</p>
                  <p className="text-lg font-bold text-[#1e3a8a]">{priceText(o)}</p>
                  <Link
                    href={`/safari/${o.slug}`}
                    className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#f97316] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ea580c]"
                  >
                    View details and enquire
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mb-16 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Usually included in the package</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
              <li>Kilimanjaro National Park fees and permits</li>
              <li>Camping fees, tents and sleeping mattresses</li>
              <li>Guides, assistant guides, porters and cook</li>
              <li>Meals and purified drinking water on the climb</li>
              <li>Hotel nights in Moshi, airport transfers and transfers to the park</li>
              <li>Rescue fees and emergency first-aid equipment</li>
            </ul>
            <p className="mt-3 text-sm text-gray-500">
              Please ask the operator to confirm exactly what is included before you book.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Usually not included</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
              <li>International and domestic flights</li>
              <li>Tanzania visa fees</li>
              <li>Travel and medical insurance</li>
              <li>Personal trekking equipment and gear rental</li>
              <li>Tips for guides, porters and cook</li>
              <li>Personal expenses and extra hotel nights</li>
            </ul>
          </div>
        </section>

        <section className="mb-16 grid gap-8 rounded-3xl bg-white p-8 shadow-sm sm:p-10 md:grid-cols-[0.8fr_1.2fr]">
          <img
            src="https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/14-hiker-red-backpack.jpg"
            alt="A hiker with a red backpack on Kilimanjaro"
            loading="lazy"
            className="h-72 w-full rounded-2xl object-cover md:h-full"
          />
          <div>
          <h2 className="text-2xl font-extrabold text-gray-900">Is Lemosho right for you?</h2>
          <p className="mt-4 max-w-3xl leading-7 text-gray-600">
            Lemosho suits climbers who want the best chance of reaching the summit and prefer a quieter
            start. The longer schedule costs more than shorter routes and means more nights in a tent.
            Altitude sickness can affect anyone, so walk slowly, drink plenty of water and tell your
            guide at once about headache, nausea or dizziness. Check with a doctor before you climb and
            take out travel insurance that covers high-altitude trekking.
          </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900">Lemosho route FAQ</h2>
          <div className="mt-6 space-y-4">
            {FAQS.map((f) => (
              <div key={f.question} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">{f.question}</h3>
                <p className="mt-2 leading-7 text-gray-600">{f.answer}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/guides/tanzania/kilimanjaro" className="font-bold text-blue-800 hover:underline">
              ← Kilimanjaro climbing guide
            </Link>
            <Link href="/guides/tanzania/kilimanjaro/machame" className="font-bold text-blue-800 hover:underline">
              Machame Route →
            </Link>
            <Link href="/guides/tanzania/kilimanjaro/marangu" className="font-bold text-blue-800 hover:underline">
              Marangu Route →
            </Link>
            <Link href="/kilimanjaro-climbing-companies" className="font-bold text-blue-800 hover:underline">
              Kilimanjaro climbing companies →
            </Link>
          </div>
        </section>
      </div>

      <GuideTripCta
        country="Tanzania"
        wide
        links={[
          { label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.go.tz' },
          { label: 'Tanzania e-Visa (Immigration)', href: 'https://visa.immigration.go.tz' },
          { label: 'Tanzania National Parks (TANAPA)', href: 'https://www.tanzaniaparks.go.tz' },
        ]}
      />
    </main>
  )
}
