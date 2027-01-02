import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import GuidePhotos from '../../GuidePhotos'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Murchison Falls National Park Guide: Nile Cruise, Game Drives & Best Time | OSARE',
  description:
    'Plan a trip to Murchison Falls National Park in Uganda: the Nile boat cruise, the falls, game drives, shoebill birdwatching, Budongo Forest chimpanzees, best time, costs and how to get there.',
  path: '/guides/uganda/murchison-falls',
})

const U = (id, w) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`
const C = (f, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${f}?width=${w}`
const FALLS = 'photo-1663498798455-8ce6d44d4505'
const GIRAFFE = 'photo-1665081661649-8656335a6cbb'
const RAINBOW1 = 'A_wider_elevated_view_of_Murchison_falls_with_a_rainbow_reflection.jpg'
const RAINBOW2 = 'An_elevated_wide_view_of_Murchison_falls_with_a_rainbow_reflection.jpg'
const WATERS = 'Waters_of_the_Victoria_Nile_in_the_Murchison_Falls_National_Park.jpg'
const FISH = 'White_Nile_Fishermen_(18156464842).jpg'
const LION = 'Murchison_falls_lion_male.jpg'

const d = {
  name: 'Murchison Falls National Park',
  shortName: 'Murchison Falls',
  intro: 'Murchison Falls is where the Nile squeezes through a narrow gap and drops more than 40 metres. The park combines the falls, river cruises and savannah game drives in one trip.',
  facts: [
    { icon: '📍', title: 'Location', value: 'North-western Uganda' },
    { icon: '🚗', title: 'From Kampala', value: 'About 4 to 6 hours by road' },
    { icon: '🌊', title: 'Main sight', value: 'Murchison Falls on the Nile' },
    { icon: '🦒', title: 'Wildlife', value: 'Giraffes, elephants, lions, hippos, crocodiles' },
  ],
  why: [
    'Murchison Falls National Park is Uganda’s largest national park, lying in the north west of the country where the Nile flows from Lake Victoria towards Lake Albert. The river is the heart of the park, and almost every activity is built around it.',
    'The famous falls are where the Nile is forced through a very narrow rocky gap, then drops in a thundering cascade. You can see them from the bottom on a boat cruise, or walk to the top and feel the spray and the power of the water.',
    'North of the river the land opens into savannah, with palm trees, grassland and woodland. It is a good park for classic game drives, and it is quieter than many of the more famous parks in East Africa.',
  ],
  activitiesIntro: 'Most visitors combine a river cruise, a game drive and a visit to the falls.',
  activities: [
    { icon: '🚤', title: 'Nile boat cruise', text: 'Boat trips run to the base of the falls along a stretch of the Nile alive with hippos, crocodiles and birds. The downstream cruise passes the Nile delta, a good area for birdwatching where shoebill storks can be seen.', color: 'blue' },
    { icon: '🚙', title: 'Game drives', text: 'Game drives take place mainly on the northern bank of the Nile and offer chances to see lions, giraffes, elephants, buffalo and antelopes. Early morning and late afternoon are the best times.', color: 'green' },
    { icon: '🥾', title: 'Hike to the top of the falls', text: 'From the viewpoints near the falls you can feel the force of the Nile. Many itineraries include a visit to the top of the falls.', color: 'amber' },
    { icon: '🐒', title: 'Chimpanzees and birds', text: 'Chimpanzee tracking is possible in Budongo Forest nearby, and the park is one of the best places to look for the rare shoebill.', color: 'purple' },
  ],
  highlightsTitle: 'The Best of Murchison Falls',
  highlightsIntro: 'Three reasons this park is on so many Uganda itineraries.',
  highlights: [
    { icon: '🌊', title: 'The falls', text: 'One of the most powerful waterfalls in Africa, seen from the river below or from a viewpoint at the top.' },
    { icon: '🚤', title: 'Nile boat cruise', text: 'A relaxed cruise with hippos, crocodiles, elephants and a huge range of birds along the banks.' },
    { icon: '🦒', title: 'Giraffes and big game', text: 'Giraffes, elephants, buffalo and lions on open savannah north of the river.' },
  ],
  seasonsIntro: 'The park can be visited all year. For the best wildlife viewing, plan your visit in the dry months.',
  seasons: [
    { months: 'December to February and June to September', title: 'Dry months', text: 'The best months for wildlife viewing and game drives.' },
    { months: 'March to May, October and November', title: 'Heaviest rain', text: 'Rain is heaviest in roughly these months, when some roads are slow.' },
  ],
  gettingIntro: 'Most visitors travel with a guided tour that includes transport.',
  getting: [
    { icon: '🚗', title: 'By road from Kampala', text: 'The park is roughly 4 to 6 hours from Kampala, depending on the route and traffic.' },
    { icon: '⛴️', title: 'Ferry at Paraa', text: 'Crossing the Nile to the northern game drive area is by ferry at Paraa.' },
  ],
  itineraries: [
    {
      title: 'A Sample 3 Day Murchison Falls Trip',
      sub: '3 days. A simple plan from Kampala. Many operators also add a stop at the Ziwa rhino sanctuary on the way.',
      days: [
        'Day 1: Drive to the park. Travel from Kampala, optionally stopping to track rhinos at Ziwa, and arrive in time for an afternoon at your lodge near the Nile.',
        'Day 2: Game drive and Nile cruise. An early game drive north of the river, then an afternoon boat cruise up to the base of the falls.',
        'Day 3: Top of the falls and return. Walk to the top of the falls in the morning, then drive back to Kampala or on towards the west.',
      ],
    },
  ],
  stayIntro: 'Lodges and camps sit on both sides of the Nile, with views over the river.',
  stay: [
    { icon: '🦁', title: 'North bank', text: 'Choose a lodge on the north bank if game drives are your priority.' },
    { icon: '🏞️', title: 'South bank', text: 'Choose the south bank for an easier drive in and a closer start to the falls.' },
  ],
  prep: [
    'Park entry is charged per person per day, and the boat cruise, game drives and activities are priced separately. Prices change, so ask your operator for a current quote.',
    'Two to four days is an ideal length for a visit.',
    'The park is a long drive from Kampala and from Uganda’s other main parks, so many itineraries break the journey with stops.',
    'Bring binoculars for the boat cruise. The birdlife is excellent.',
    'Park fees and activity prices change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'How high is Murchison Falls?', a: 'The Nile drops more than 40 metres at the falls after being squeezed through a very narrow gap in the rock.' },
    { q: 'When is the best time to visit Murchison Falls?', a: 'The dry months, December to February and June to September, are the best for game viewing. The park is open all year.' },
    { q: 'Can I see the shoebill at Murchison Falls?', a: 'It is possible. The Nile delta area is one of the better places in Uganda to look for it, but sightings are never guaranteed.' },
    { q: 'How many days do I need?', a: 'Two to three days is enough for the boat cruise, a game drive and the falls. Add more if you want to track chimpanzees in Budongo.' },
    { q: 'How far is Murchison Falls from Kampala?', a: 'Roughly 4 to 6 hours by road depending on the route and traffic.' },
  ],
  related: [
    { href: '/guides/uganda/queen-elizabeth', label: 'Queen Elizabeth National Park', text: 'Savannah, lions and boat safaris.' },
    { href: '/guides/uganda/kibale', label: 'Kibale Forest (chimpanzees)', text: 'Chimpanzee tracking.' },
    { href: '/guides/uganda/jinja', label: 'Jinja (source of the Nile)', text: 'Where the Nile begins.' },
    { href: '/guides/uganda/kampala', label: 'Kampala', text: 'The capital and starting point.' },
    { href: '/guides/uganda', label: 'Uganda Travel Guide', text: 'All destinations in Uganda.' },
  ],
  links: [
    { label: 'Uganda Wildlife Authority', href: 'https://ugandawildlife.org' },
    { label: 'Uganda Tourism Board', href: 'https://www.visituganda.com' },
    { label: 'Uganda e-Visa (Immigration)', href: 'https://visas.immigration.go.ug' },
  ],
  vendors: [
    {
      name: 'KRB Safaris',
      text: '5 day Murchison Falls, rhino and chimpanzee safari.',
      href: '/safari/krb-safaris-ltd-5-day-murchison-falls-rhino-and-chimpanzee-safari-in-uganda-a4d2a3ce',
    },
  ],
  wildlife: [
    'Giraffe', 'Elephant', 'Buffalo', 'Lion', 'Leopard', 'Hippo', 'Nile crocodile', 'Uganda kob',
    'Oribi', 'Hartebeest', 'Waterbuck', 'Warthog', 'Chimpanzee (Budongo)', 'Shoebill', 'Fish eagle', 'Bee-eaters',
  ],
  slides: [
    { src: U(FALLS, 1600), alt: 'The Nile at Murchison Falls in northern Uganda', caption: 'Murchison Falls on the Nile' },
    { src: C(RAINBOW1, 1600), alt: 'Murchison Falls seen from above with a rainbow', caption: 'Murchison Falls with a rainbow. Photo: Wikimedia Commons' },
    { src: U(GIRAFFE, 1600), alt: 'Giraffes crossing a road in Murchison Falls National Park', caption: 'Giraffes in the park' },
    { src: C(WATERS, 1600), alt: 'The Victoria Nile seen from a boat in Murchison Falls National Park', caption: 'The Victoria Nile. Photo: Ivan Odongo, Wikimedia Commons' },
  ],
  bands: [
    { src: U(GIRAFFE, 1600), alt: 'Giraffes on the savannah of Murchison Falls National Park', kicker: 'Game drives', title: 'Giraffes and big game north of the Nile' },
    { src: C(RAINBOW2, 1600), alt: 'The Nile squeezing through the gap at Murchison Falls', kicker: 'The falls', title: 'The Nile squeezed through a narrow gap' },
    { src: C(FISH, 1600), alt: 'Fishermen on the Nile in Murchison Falls National Park', kicker: 'The river', title: 'Life along the Nile' },
    { src: C(WATERS, 1600), alt: 'The Victoria Nile seen from a boat', kicker: 'Boat cruise', title: 'A cruise to the base of the falls' },
  ],
  gallery: [
    { src: U(FALLS, 1200), alt: 'The Nile at Murchison Falls', caption: 'Murchison Falls on the Nile' },
    { src: C(RAINBOW1, 1200), alt: 'Murchison Falls from above with a rainbow', caption: 'The falls from above. Photo: Wikimedia Commons' },
    { src: U(GIRAFFE, 1200), alt: 'Giraffes crossing a road in the park', caption: 'Giraffes in the park' },
    { src: C(RAINBOW2, 1200), alt: 'A wide view of Murchison Falls with a rainbow', caption: 'A wide view of the falls. Photo: Wikimedia Commons' },
    { src: C(WATERS, 1200), alt: 'The Victoria Nile from a boat', caption: 'The Victoria Nile. Photo: Ivan Odongo, Wikimedia Commons' },
    { src: C(FISH, 1200), alt: 'Fishermen on the Nile in Murchison Falls National Park', caption: 'Fishermen on the Nile. Photo: Bernard Dupont, Wikimedia Commons' },
    { src: C(LION, 1200), alt: 'A male lion in Murchison Falls National Park', caption: 'A male lion in the park. Photo: Wikimedia Commons' },
  ],
}

export default function Page() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <HeroSlider slides={d.slides}>

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-8 pt-32">
          <div className="max-w-4xl">
            <Link
              href="/guides/uganda"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Uganda Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Uganda Destination Guide
            </p>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              {d.name}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-green-50 sm:text-xl">
              {d.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#trips-stays"
                className="rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 hover:bg-amber-300"
              >
                See Trips &amp; Stays
              </a>
              <a
                href="#faq"
                className="rounded-xl border border-white/30 px-6 py-3 font-semibold hover:bg-white/10"
              >
                Common questions
              </a>
            </div>
          </div>
        </div>
      </HeroSlider>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Information status */}
        <div className="mb-12 rounded-2xl border border-green-200 bg-green-50 p-6">
          <p className="text-sm leading-6 text-green-900">
            <strong>Information status:</strong> Fees, flight schedules, camp
            openings and access conditions change. Use this page for planning,
            and confirm current details with your operator and the park
            authority before you travel.
          </p>
        </div>

        {d.notice && (
          <div className="mb-12 rounded-2xl border border-amber-300 bg-amber-50 p-6">
            <h2 className="text-lg font-bold text-amber-900">
              Check current conditions before you plan
            </h2>
            <p className="mt-2 leading-7 text-amber-900">{d.notice}</p>
          </div>
        )}

        {/* At a glance */}
        <section className="mb-14">
          <SectionHeading icon="📌" title={`${d.name} at a Glance`} />

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.facts.map((f) => (
              <FactCard key={f.title} icon={f.icon} title={f.title} value={f.value} />
            ))}
          </div>
        </section>

        {/* Trips and stays (near the top) */}
        <div id="trips-stays" className="mb-14 scroll-mt-6">
          <GuideTripCta country="Uganda" links={d.links} />
        </div>

        <GuidePhotos keywords={['murchison', 'nile cruise']} title="Murchison Falls trips and stays on OSARE" />

        {/* Vendors (near the top) */}
        {d.vendors && d.vendors.length > 0 && (
          <section id="vendors" className="mb-14 scroll-mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-amber-950 sm:text-3xl">
              Book a Murchison Falls trip with a vendor on OSARE
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-amber-900">
              This vendor lists this kind of trip. Open a listing to see the
              details and send an enquiry.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {d.vendors.map((v) => (
                <Link
                  key={v.href}
                  href={v.href}
                  className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <h3 className="font-bold text-gray-900">{v.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{v.text}</p>
                  <p className="mt-3 text-sm font-semibold text-green-700">View listing →</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Why visit */}
        <section className="mb-14">
          <SectionHeading icon="🌍" title={`Why Visit ${d.shortName}`} />

          <div className="mt-6 space-y-5 text-lg leading-8 text-gray-700">
            {d.why.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </section>

        {/* What to do */}
        <section className="mb-14">
          <SectionHeading
            icon="🧭"
            title="What to Do"
            description={d.activitiesIntro}
          />

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {d.activities.map((a) => (
              <InfoCard
                key={a.title}
                icon={a.icon}
                title={a.title}
                text={a.text}
                color={a.color}
              />
            ))}
          </div>
        </section>

      </div>

      <CinemaBand band={d.bands[0]} />

      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* Highlights */}
        <section className="mb-14">
          <SectionHeading
            icon="🦒"
            title={d.highlightsTitle}
            description={d.highlightsIntro}
          />

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="text-2xl">{h.icon}</div>
                <h3 className="mt-3 font-bold text-gray-900">{h.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{h.text}</p>
              </div>
            ))}
          </div>
        </section>

      </div>

      <CinemaBand band={d.bands[1]} />

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Seasons */}
        <section className="mb-14">
          <SectionHeading
            icon="🗓️"
            title="Best Time to Visit"
            description={d.seasonsIntro}
          />

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {d.seasons.map((s) => (
              <div
                key={s.months}
                className="rounded-2xl border border-amber-200 bg-amber-50 p-5"
              >
                <p className="text-sm font-bold uppercase tracking-wide text-amber-800">
                  {s.months}
                </p>
                <h3 className="mt-1 text-lg font-bold text-gray-900">{s.title}</h3>
                <p className="mt-2 leading-7 text-gray-700">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Getting there */}
        <section className="mb-14">
          <SectionHeading
            icon="🚙"
            title="How to Get There"
            description={d.gettingIntro}
          />

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {d.getting.map((g) => (
              <InfoCard
                key={g.title}
                icon={g.icon}
                title={g.title}
                text={g.text}
                color="blue"
              />
            ))}
          </div>
        </section>

        {/* Itineraries */}
        <section className="mb-14">
          <SectionHeading
            icon="🗺️"
            title="Sample Itineraries"
            description="Ideas to adapt with your operator. Flight days and weather can change the order."
          />

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {d.itineraries.map((it) => (
              <div
                key={it.title}
                className="rounded-2xl border border-green-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-bold text-gray-900">{it.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{it.sub}</p>
                <ol className="mt-4 space-y-3">
                  {it.days.map((day, i) => (
                    <li key={day} className="flex gap-3 text-sm leading-6 text-gray-700">
                      <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-green-700 text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <span>{day}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

      </div>

      <CinemaBand band={d.bands[2]} />

      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* Wildlife */}
        <section className="mb-14">
          <SectionHeading icon="🐒" title="Wildlife in Murchison Falls" description="Animals and birds often seen in the park. Sightings are never guaranteed." />
          <div className="mt-6 flex flex-wrap gap-3">
            {d.wildlife.map((w) => (
              <span key={w} className="rounded-full border border-green-200 bg-white px-4 py-2 font-semibold text-green-900 shadow-sm">
                {w}
              </span>
            ))}
          </div>
        </section>

        {/* Where to stay */}
        <section className="mb-14">
          <SectionHeading
            icon="🏕️"
            title="Where to Stay"
            description={d.stayIntro}
          />

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {d.stay.map((s) => (
              <InfoCard
                key={s.title}
                icon={s.icon}
                title={s.title}
                text={s.text}
                color="green"
              />
            ))}
          </div>
        </section>

      </div>

      <CinemaBand band={d.bands[3]} />

      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* Health and packing */}
        <section className="mb-14">
          <SectionHeading
            icon="🎒"
            title="Costs and Tips"
            description="What to know before you book."
          />

          <div className="mt-6 rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
            <ul className="space-y-3">
              {d.prep.map((t) => (
                <li key={t} className="flex gap-3 leading-7 text-gray-700">
                  <span className="text-green-700">✔</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mb-14">
          <SectionHeading icon="❓" title="Common Questions" />

          <div className="mt-6 space-y-3">
            {d.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <summary className="cursor-pointer list-none font-semibold text-gray-900">
                  {f.q}
                </summary>
                <p className="mt-3 leading-7 text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

      </div>

      {/* All photos: slide to see them */}
      <section id="photos" className="scroll-mt-6 bg-gradient-to-br from-violet-700 via-fuchsia-700 to-orange-600 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">📸 {d.shortName} in pictures</h2>
          <p className="mt-3 text-lg font-semibold">Slide to see them all.</p>
          <div className="mt-8">
            <SwipeStrip label={`${d.shortName} photos`}>
              {d.gallery.map((p) => (
                <figure key={p.src} className="w-full overflow-hidden rounded-3xl bg-white text-gray-900 shadow-lg">
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover saturate-[1.2]"
                  />
                  <figcaption className="p-4 font-bold">{p.caption}</figcaption>
                </figure>
              ))}
            </SwipeStrip>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* Plan CTA */}
        <section
          id="plan"
          className="mb-14 rounded-3xl bg-green-950 p-8 text-white sm:p-10"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
            Plan your trip
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Ready to plan {d.shortName}?
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-green-100">
            Compare tourism businesses on OSARE and send an enquiry on
            WhatsApp. Tell them your dates and how many days you have, and ask
            for current park fees and transfer prices.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/safari"
              className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300"
            >
              Find Travel Providers
            </Link>

            <Link
              href="/guides/uganda"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Uganda Travel Guide
            </Link>
          </div>
        </section>

        {/* Related */}
        <section className="mb-14">
          <SectionHeading icon="🔗" title="Explore More" />

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="font-bold text-green-800">{r.label}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{r.text}</p>
              </Link>
            ))}
          </div>
        </section>



        <section className="border-t pt-8">
          <Link
            href="/guides/uganda"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Uganda Travel Guide
          </Link>
        </section>
      </div>
    </main>
  )
}

function SectionHeading({ icon, title, description }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="text-3xl">{icon}</span>

        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          {title}
        </h2>
      </div>

      {description && (
        <p className="mt-3 max-w-3xl leading-7 text-gray-600">
          {description}
        </p>
      )}
    </div>
  )
}

function FactCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="text-3xl">{icon}</div>

      <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>

      <p className="mt-2 text-gray-600">{value}</p>
    </div>
  )
}

function InfoCard({ icon, title, text, color }) {
  const colors = {
    green: 'border-green-200 bg-green-50',
    amber: 'border-amber-200 bg-amber-50',
    blue: 'border-sky-200 bg-sky-50',
    red: 'border-red-200 bg-red-50',
    purple: 'border-purple-200 bg-purple-50',
  }

  return (
    <article
      className={`rounded-2xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
        colors[color] || colors.green
      }`}
    >
      <div className="text-3xl">{icon}</div>

      <h3 className="mt-4 text-xl font-bold text-gray-900">{title}</h3>

      <p className="mt-3 leading-7 text-gray-700">{text}</p>
    </article>
  )
}

function PhotoCard({ src, alt, caption }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <p className="p-3 text-sm font-semibold text-green-950">{caption}</p>
    </div>
  )
}

function CinemaBand({ band }) {
  return (
    <section className="relative isolate my-4 flex h-[55vh] min-h-[360px] items-end overflow-hidden bg-green-950">
      <img
        src={band.src}
        alt={band.alt}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 text-white">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
          {band.kicker}
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-5xl">
          {band.title}
        </h2>
      </div>
    </section>
  )
}
