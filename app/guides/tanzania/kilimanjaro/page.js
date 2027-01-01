import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import GuideTripCta from '../../GuideTripCta'

export const metadata = buildMetadata({
  title: 'Mount Kilimanjaro Climbing Guide — Routes, Best Time, What to Expect | OSARE',
  description:
    'Plan a Kilimanjaro climb: Marangu, Machame, Lemosho, Rongai and Northern Circuit routes, best months to climb, altitude, park rules, what is included, and Mount Meru.',
  path: '/guides/tanzania/kilimanjaro',
})

const ROUTES = [
  { name: 'Marangu', days: '5–6 days', edge: 'border-t-green-500', badge: 'bg-green-50 text-green-800', text: "The only route with hut accommodation instead of tents. Often the lowest-priced option, but its short schedule gives less time to acclimatise." },
  { name: 'Machame', days: '6–7 days', edge: 'border-t-orange-500', badge: 'bg-orange-50 text-orange-800', text: "A popular scenic route through rainforest, moorland and the Barranco Wall. Camping throughout." },
  { name: 'Lemosho', days: '7–8 days', edge: 'border-t-blue-500', badge: 'bg-blue-50 text-blue-800', text: "Starts on the western side, quieter at first, with a longer schedule that helps acclimatisation." },
  { name: 'Rongai', days: '6–7 days', edge: 'border-t-teal-500', badge: 'bg-teal-50 text-teal-800', text: "Approaches from the north near the Kenyan border. Drier and less crowded." },
  { name: 'Northern Circuit', days: '8–9 days', edge: 'border-t-purple-500', badge: 'bg-purple-50 text-purple-800', text: "The longest route, circling the northern slopes. Strong acclimatisation and few other climbers." },
  { name: 'Umbwe', days: '5–6 days', edge: 'border-t-red-500', badge: 'bg-red-50 text-red-800', text: "Short and steep. Suited only to experienced, fit trekkers." },
]

const OFFERS = [
  { days: '8 days', name: 'Marangu Route', image: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/16-summit-sign-couple.jpg', note: 'Sleeping huts instead of tents, with an acclimatisation day at Horombo Camp. 6 days on the mountain plus 2 hotel nights in Moshi.', priv: '2,600', group: '2,450' },
  { days: '8 days', name: 'Rongai Route', image: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/14-hiker-red-backpack.jpg', note: 'Approaches from the north. Drier and less crowded. 6 days on the mountain plus 2 hotel nights in Moshi. Camping.', priv: '2,700', group: '2,550' },
  { days: '10 days', name: 'Lemosho Route', image: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/20-trekking-line.jpg', note: 'A quiet start in the west across the Shira Plateau, with Lava Tower and Barranco Camp. 8 days on the mountain plus 2 hotel nights in Moshi. Camping.', priv: '2,800', group: '2,650' },
  { days: '10 days', name: 'Northern Circuit', image: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/18-hiker-woman-kili.jpg', note: 'The longest route, circling the northern slopes with few other climbers. Includes 2 hotel nights in Moshi. Camping.', priv: '2,900', group: '2,750' },
  { days: '8 days', name: 'Mountain Biking', image: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/08-bikes-lifted-kili.jpg', note: '6 days of cycling plus 2 hotel nights in Moshi. Bike hire and a support vehicle are included.', priv: '3,200', group: '3,000' },
]

export default function KilimanjaroGuidePage() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* HERO */}
      <header className="relative isolate flex min-h-[85vh] items-end overflow-hidden bg-indigo-950 text-white">
        <img
          src="https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/15-tents-sunrise.jpg"
          alt="Tents at sunrise above the clouds on Kilimanjaro"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-950/60 via-transparent to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-32">
          <div className="mb-6 flex flex-wrap gap-3 text-sm font-semibold">
            <span className="rounded-full bg-white/15 px-4 py-2 backdrop-blur">
              🇹🇿 TANZANIA
            </span>
            <span className="rounded-full bg-amber-400 px-4 py-2 text-slate-900">
              🏔️ 5,895 m
            </span>
            <span className="rounded-full bg-white/15 px-4 py-2 backdrop-blur">
              Africa's highest mountain
            </span>
          </div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            Tanzania · Climbing Guide
          </p>

          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            Mount Kilimanjaro Climbing Guide
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-100">
            Africa's highest mountain at 5,895 m. Uhuru Peak can be reached
            without technical climbing skills, but altitude makes it a serious
            trek. Choosing the right route and number of days matters most.
          </p>

          <p className="mt-4 inline-flex rounded-full bg-amber-400 px-5 py-2 text-base font-extrabold text-slate-900">
            Climbs from USD 2,450 per person, joining a group
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#trips-stays"
              className="rounded-full bg-amber-400 px-6 py-3 font-bold text-slate-900 transition hover:bg-amber-300"
            >
              See Trips & Stays
            </a>
            <Link
              href="/request-a-trip?destination=Kilimanjaro"
              className="rounded-full border border-white/40 bg-white/10 px-6 py-3 font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              Request a Kilimanjaro climb
            </Link>
            <Link
              href="/"
              className="rounded-full border border-white/40 px-6 py-3 font-bold text-white transition hover:bg-white/10"
            >
              See climbing listings
            </Link>
                            <Link
              href="/de/kilimandscharo"
              hrefLang="de"
              className="rounded-full border border-white/40 px-6 py-3 font-bold text-white transition hover:bg-white/10"
            >
              Auf Deutsch lesen
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* QUICK FACTS */}
        <section className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Fact title="Summit" value="Uhuru Peak, 5,895 m" />
          <Fact title="Park" value="Kilimanjaro National Park (TANAPA)" />
          <Fact title="Gateway towns" value="Moshi and Arusha" />
          <Fact title="Nearest airport" value="Kilimanjaro International (JRO)" />
        </section>

         {/* HOLIDAY OFFERS */}
        <section className="mb-16">
          <Heading
            eyebrow="Black Friday, Christmas and New Year"
            title="Holiday Offers: November 2026 to January 2027"
            text="Holiday climbs and a mountain biking package from Click Expedition in Moshi, for departures from November 2026 to January 2027, subject to availability. Prices are stated by the operator, in USD per person. Joining a group saves USD 150 per person on the climbs and USD 200 on the biking package."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {OFFERS.map((o) => (
              <article key={o.name} className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-100 p-6 shadow-sm">
                <img
                  src={o.image}
                  alt={`${o.name}, ${o.days} in total, with Click Expedition`}
                  loading="lazy"
                  className="mb-4 h-48 w-full rounded-xl object-cover"
                />
                <p className="text-sm font-bold text-amber-800">{o.days} in total</p>
                <h3 className="mt-1 text-xl font-bold text-gray-900">{o.name}</h3>
                <p className="mt-2 leading-7 text-gray-700">{o.note}</p>
                <p className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-500 px-4 py-2 text-xl font-extrabold text-white">USD {o.priv}</span>
                  <span className="text-sm font-semibold text-gray-600">per person, private</span>
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-100 px-4 py-2 text-xl font-extrabold text-amber-900">USD {o.group}</span>
                  <span className="text-sm font-semibold text-gray-600">per person, joining a group</span>
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href="/request-a-trip?destination=Kilimanjaro"
                    className="inline-flex rounded-full bg-green-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
                  >
                    Enquire about this offer
                  </Link>
                  <a
                    href={`https://wa.me/254758378729?text=${encodeURIComponent(`Hello, I am interested in the ${o.name} (${o.days}, holiday offer). (From easafariroutes.com)`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
                    style={{ backgroundColor: '#25d366' }}
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Included in the climbs, according to the operator</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
                <li>Kilimanjaro National Park fees and permits</li>
                <li>Camping or mountain hut fees, depending on the route</li>
                <li>English-speaking guides, assistant guides, porters and cook</li>
                <li>All meals and purified drinking water on the climb</li>
                <li>Mountain tents and sleeping mattresses (camping routes)</li>
                <li>Two hotel nights in Moshi, airport transfers and transfers to the park</li>
                <li>Rescue fees, oxygen and emergency first-aid equipment</li>
                <li>Summit certificates</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Not included</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
                <li>International and domestic flights</li>
                <li>Tanzania visa fees</li>
                <li>Travel and medical insurance</li>
                <li>Personal trekking equipment and gear rental</li>
                <li>Tips for guides, porters and cook</li>
                <li>Personal expenses, drinks at the hotel and extra hotel nights</li>
              </ul>
              <p className="mt-3 text-sm text-gray-500">
                For the mountain biking package, ask the operator about the guide, park fees and meals before you book.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Offer prices as of November 2026, confirmed by the operator. Dates and booking are confirmed by Click Expedition.
            OSARE is a directory and passes your enquiry on to the operator.
          </p>
        </section>

        {/* TRIPS AND STAYS (moved up) */}
        <div id="trips-stays" className="mb-16 scroll-mt-6">
          <GuideTripCta
            country="Tanzania"
            links={[
              { label: 'Tanzania National Parks (TANAPA)', href: 'https://www.tanzaniaparks.go.tz' },
              { label: 'Tanzania e-Visa (Immigration)', href: 'https://visa.immigration.go.tz' },
              { label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.go.tz' },
            ]}
          />
        </div>

        {/* ROUTES */}
        <section id="routes" className="mb-16 scroll-mt-24">
          <Heading
            eyebrow="Choose a Route"
            title="Kilimanjaro Routes"
            text="Longer routes give your body more time to adjust to altitude, which improves the chance of reaching the summit."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2">
                        {ROUTES.map((r) => (
              <article key={r.name} className={`rounded-2xl border border-gray-200 border-t-4 bg-white p-6 shadow-sm ${r.edge}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-bold text-gray-900">{r.name}</h3>
                  <span className={`rounded-full px-3 py-1 text-sm font-semibold ${r.badge}`}>
                    {r.days}
                  </span>
                </div>
                <p className="mt-3 leading-7 text-gray-600">{r.text}</p>
              </article>
            ))}
          </div>

          <Nudge text="Not sure which route suits you? Tell us your fitness, dates and group size." />
        </section>

{/* FEATURED CLIMBS */}
        <section className="mb-16">
          <Heading
            eyebrow="Priced climbs"
            title="Climbs You Can Book"
            text="Offered by Click Expedition from Moshi. Hotel nights, transfers, park fees, crew and meals included."
          />

             <div className="mt-8 grid gap-5 md:grid-cols-2">
                               {[
              { name: 'Marangu Route — 8 days', note: 'Sleeping huts, acclimatisation day at Horombo', href: '/guides/tanzania/kilimanjaro/marangu', image: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/12-horombo-hut-bikes.jpg', price: 'USD 2,600', per: 'per person, private' },
              { name: 'Machame Route — 9 days', note: 'Camping, the most popular scenic route', href: '/guides/tanzania/kilimanjaro/machame', image: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/15-tents-sunrise.jpg', price: 'USD 2,550', per: 'per person' },
              { name: 'Lemosho Route — 10 days', note: 'Camping, quiet western start and the best acclimatisation', href: '/guides/tanzania/kilimanjaro/lemosho', image: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/20-trekking-line.jpg', price: 'USD 2,800', per: 'per person, private' },
            ].map((c) => (
              <Link
                key={c.name}
                href={c.href}
                className="group rounded-2xl border-2 border-green-300 bg-gradient-to-br from-green-50 to-emerald-100 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={c.image}
                  alt={`${c.name} with Click Expedition`}
                  loading="lazy"
                  className="mb-4 h-40 w-full rounded-xl object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700">{c.name}</h3>
                <p className="mt-2 leading-7 text-gray-700">{c.note}</p>
                <p className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-green-600 px-4 py-2 text-xl font-extrabold text-white">{c.price}</span>
                  <span className="text-sm font-semibold text-gray-600">{c.per}</span>
                </p>
                <p className="mt-3 text-sm font-bold text-green-700">See itinerary →</p>
              </Link>
            ))}
          </div>
        </section>

               {/* ALTEZZA CLIMBS */}
        <section className="mb-16">
          <Heading
            eyebrow="More climbs"
            title="More Kilimanjaro Routes with Altezza Travel"
            text="A licensed operator based in Moshi. Open a route to see the price and what is included, then send your enquiry."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'Machame Route', days: '6 to 7 days', note: 'Rainforest, moorland and the Barranco Wall. Camping.', price: 'See price', href: '/safari/altezza-travel-kilimanjaro-machame-route-6-to-7-days-trek-e261bbc6' },
              { name: 'Lemosho Route', days: '6 to 8 days', note: 'Quiet western start and a longer schedule for acclimatisation.', price: 'See price', href: '/safari/altezza-travel-kilimanjaro-lemosho-route-6-to-8-days-trek-5964c24d' },
              { name: 'Northern Circuit', days: '8 days', note: 'The longest route, circling the mountain with few other climbers.', price: 'From USD 3,123', href: '/safari/altezza-travel-kilimanjaro-northern-circuit-route-8-days-trek-ce215cb1' },
              { name: 'Marangu Route', days: '5 to 6 days', note: 'The only route with hut accommodation instead of tents.', price: 'See price', href: '/safari/altezza-travel-kilimanjaro-marangu-route-5-to-6-days-trek-f9574fd9' },
              { name: 'Rongai Route', days: '6 to 7 days', note: 'Approaches from the north. Drier and less crowded.', price: 'See price', href: '/safari/altezza-travel-kilimanjaro-rongai-route-6-to-7-days-trek-c99c2147' },
              { name: 'Umbwe Route', days: '6 to 7 days', note: 'Short and steep. For experienced, fit trekkers.', price: 'See price', href: '/safari/altezza-travel-kilimanjaro-umbwe-route-6-to-7-days-trek-68e2fbc6' },
            ].map((c) => (
              <Link
                key={c.name}
                href={c.href}
                className="group rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-violet-100 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-sm font-bold text-indigo-700">{c.days}</p>
                <h3 className="mt-1 text-xl font-bold text-gray-900 group-hover:text-indigo-700">{c.name}</h3>
                <p className="mt-2 leading-7 text-gray-700">{c.note}</p>
                <p className="mt-4">
                  <span className="rounded-full bg-indigo-600 px-4 py-2 text-base font-extrabold text-white">{c.price}</span>
                </p>
                <p className="mt-3 text-sm font-bold text-indigo-700">View route →</p>
              </Link>
            ))}
          </div>
        </section>

      </div>

      <CinemaBand
        src="https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/16-summit-sign-couple.jpg"
        alt="Climbers at the Uhuru Peak sign on Kilimanjaro"
        kicker="Uhuru Peak, 5,895 m"
        title="The roof of Africa"
      />

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* WHEN */}
        <section className="mb-16">
          <Heading
            eyebrow="Seasonal Planning"
            title="Best Time to Climb"
            text="Kilimanjaro can be climbed all year, but the dry months are the most popular."
          />

                    <div className="mt-8 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
            {[
              { m: 'Jan', c: 'bg-amber-200 text-amber-900' },
              { m: 'Feb', c: 'bg-amber-200 text-amber-900' },
              { m: 'Mar', c: 'bg-amber-100 text-amber-800' },
              { m: 'Apr', c: 'bg-blue-200 text-blue-900' },
              { m: 'May', c: 'bg-blue-200 text-blue-900' },
              { m: 'Jun', c: 'bg-amber-400 text-amber-950' },
              { m: 'Jul', c: 'bg-amber-400 text-amber-950' },
              { m: 'Aug', c: 'bg-amber-400 text-amber-950' },
              { m: 'Sep', c: 'bg-amber-400 text-amber-950' },
              { m: 'Oct', c: 'bg-amber-400 text-amber-950' },
              { m: 'Nov', c: 'bg-sky-200 text-sky-900' },
              { m: 'Dec', c: 'bg-gray-100 text-gray-500' },
            ].map((x) => (
              <div key={x.m} className={`rounded-lg py-2 text-center text-sm font-bold ${x.c}`}>
                {x.m}
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              { title: 'Main dry season: June to October', text: 'Clear skies and the busiest period on the mountain. Nights near the summit are very cold.', box: 'border-amber-300 bg-amber-50', head: 'text-amber-900' },
              { title: 'Short dry season: January to early March', text: 'Usually good weather and fewer climbers than mid-year. A popular time for summit views.', box: 'border-yellow-300 bg-yellow-50', head: 'text-yellow-900' },
              { title: 'Long rains: April and May', text: 'Wet trails and fewer climbers. Some operators run reduced schedules.', box: 'border-blue-300 bg-blue-50', head: 'text-blue-900' },
              { title: 'Short rains: November', text: 'Afternoon showers are common. Climbs still run.', box: 'border-sky-300 bg-sky-50', head: 'text-sky-900' },
            ].map((c) => (
              <article key={c.title} className={`rounded-2xl border p-6 shadow-sm ${c.box}`}>
                <h3 className={`text-lg font-bold ${c.head}`}>{c.title}</h3>
                <p className="mt-2 leading-7 text-gray-700">{c.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* WHAT'S INCLUDED */}
        <section className="mb-16 rounded-3xl bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-3xl font-extrabold text-gray-900">What a climb package usually includes</h2>
          <p className="mt-4 max-w-3xl leading-7 text-gray-600">
            Climbing Kilimanjaro requires a licensed guide. Prices vary by route,
            number of days and group size, so always confirm exactly what is
            included before booking.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              'Park fees, camping or hut fees and rescue fees',
              'Licensed mountain guide, assistant guides and porters',
              'Cook and meals on the mountain',
              'Tents and camping equipment (except on Marangu)',
              'Airport and hotel transfers',
              'Hotel nights in Moshi or Arusha before and after',
            ].map((t) => (
              <li key={t} className="rounded-xl bg-stone-50 px-4 py-3 text-gray-700">✓ {t}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-gray-500">
            Usually not included: international flights, Tanzania visa, travel
            insurance, personal gear and tips for the mountain crew.
          </p>
        </section>

        {/* ALTITUDE */}
        <section className="mb-16 rounded-3xl border border-amber-200 bg-amber-50 p-8">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-700">Health & Safety</p>
          <h2 className="mt-2 text-2xl font-extrabold text-amber-950">Altitude sickness</h2>
          <p className="mt-4 leading-7 text-amber-900">
            Altitude sickness can affect anyone, regardless of fitness. Walk
            slowly, drink plenty of water, and choose a route with enough days
            to acclimatise. Tell your guide at once about headache, nausea or
            dizziness. Descending is the main treatment.
          </p>
          <p className="mt-4 text-sm font-semibold text-amber-800">
            Check with a doctor before climbing and take out travel insurance
            that covers high-altitude trekking.
          </p>
        </section>

      </div>

      <CinemaBand
        src="https://images.unsplash.com/photo-1439792675105-701e6a4ab6f0?q=80&w=1600&auto=format&fit=crop"
        alt="Mount Meru silhouetted against the sky near Arusha"
        kicker="Also near Arusha"
        title="Mount Meru, a quieter warm-up climb"
      />

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* MERU */}
        <section id="mount-meru" className="mb-16 scroll-mt-24 rounded-3xl bg-gradient-to-br from-emerald-900 to-green-800 p-8 text-white sm:p-10">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">Also near Arusha</p>
          <h2 className="mt-2 text-3xl font-extrabold">Mount Meru</h2>
          <p className="mt-4 max-w-3xl leading-7 text-green-50">
            Tanzania's second-highest mountain at 4,566 m, inside Arusha
            National Park. Usually climbed in 3–4 days, often as an
            acclimatisation trek before Kilimanjaro. Walkers are accompanied
            by an armed ranger because of wildlife on the lower slopes.
          </p>
          <Link
            href="/request-a-trip?destination=Mount%20Meru"
            className="mt-6 inline-flex rounded-full bg-amber-400 px-6 py-3 font-bold text-green-950 transition hover:bg-amber-300"
          >
            Request a Mount Meru climb
          </Link>
        </section>

        {/* NAVIGATION */}
        <section className="flex flex-wrap gap-5 border-t pt-8">
          <Link href="/guides/tanzania" className="font-bold text-green-700 hover:underline">
            ← Tanzania Travel Guide
          </Link>
          <Link href="/guides" className="font-bold text-green-700 hover:underline">
            All Travel Guides
          </Link>
        </section>
      </div>
    </main>
  )
}

function Heading({ eyebrow, title, text }) {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-widest text-green-700">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-gray-600">{text}</p>
    </div>
  )
}

function Fact({ title, value }) {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
      <h3 className="text-sm font-bold uppercase tracking-wide text-emerald-700">{title}</h3>
      <p className="mt-2 font-semibold text-gray-900">{value}</p>
    </div>
  )
}

function Card({ title, text }) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-2 leading-7 text-gray-600">{text}</p>
    </article>
  )
}

function Nudge({ text }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-200 bg-white p-5">
      <p className="font-semibold text-gray-900">{text}</p>
      <Link
        href="/request-a-trip?destination=Kilimanjaro"
        className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-green-950 transition hover:bg-amber-300"
      >
        Plan my climb
      </Link>
    </div>
  )
}

function CinemaBand({ src, alt, kicker, title }) {
  return (
    <section className="relative isolate my-4 flex h-[55vh] min-h-[360px] items-end overflow-hidden bg-indigo-950">
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 text-white">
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
