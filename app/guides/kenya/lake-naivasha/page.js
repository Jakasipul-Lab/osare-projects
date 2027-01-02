import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import GuidePhotos from '../../GuidePhotos'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Lake Naivasha Guide: Hell’s Gate, Boat Rides, Crescent Island & Best Time | OSARE",
  description:
    "Plan a trip to Lake Naivasha, Kenya: boat rides with hippos, cycling in Hell’s Gate, Crescent Island walks, Mount Longonot, best time and how to get there from Nairobi.",
  path: '/guides/kenya/lake-naivasha',
})

const U = (id, w) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`
const C = (f, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${f}?width=${w}`
const HIPPO5 = 'Hippopotamus_amphibius_of_Kenya_05.jpg'
const HIPPO8 = 'Hippopotamus_amphibius_of_Kenya_08.jpg'
const HIPPOS = 'Hippopotamuses_,_Lake_Naivasha_(30676515958).jpg'
const HIPPOSHORE = 'Hippos_eating_on_shore_of_Lake_Naivasha,_Kenya.jpg'
const PELICANS = 'Great_White_Pelicans,_Lake_Naivasha_(44933510752).jpg'
const PELICAN2 = 'Lake_Naivasha_2017_10.jpg'
const SUNSET = 'Sunset_at_Lake_Naivasha.jpg'
const HG59 = 'Hells_Gate_National_Park_-_Kenya_Wildlife_Service_-_Antony_Trivet_Lifestyle_Travels-59.jpg'
const HG85 = 'Hells_Gate_National_Park_-_Kenya_Wildlife_Service_-_Antony_Trivet_Lifestyle_Travels-85.jpg'
const ZEBRA = 'Equus_quagga.jpg'
const GAZELLE = 'Gazella_granti_1421.jpg'
const TOWER = 'Fischerstower.JPG'
const EAGLE = 'Haliaeetus_vocifer_-Lake_Naivasha,_Great_Rift_Valley,_Kenya-8.jpg'

const d = {
  name: 'Lake Naivasha',
  shortName: 'Naivasha',
  intro: 'Lake Naivasha is a freshwater lake in the Great Rift Valley, about two hours from Nairobi. Boat rides with hippos, walks among giraffes and zebras, and cycling in Hell’s Gate make it a favourite short break.',
  facts: [
    { icon: '📍', title: 'Location', value: 'Kenya’s Rift Valley, north west of Nairobi' },
    { icon: '🚗', title: 'From Nairobi', value: 'About 1.5 to 2.5 hours by road' },
    { icon: '🚲', title: 'Famous for', value: 'Hell’s Gate cycling and boat rides' },
    { icon: '🦛', title: 'Wildlife', value: 'Hippos, giraffes, zebras and many birds' },
  ],
  why: [
    'Lake Naivasha is one of the few freshwater lakes in the Rift Valley, and it is an easy escape from Nairobi. The lake is lined with papyrus, acacia trees and lodges with lawns running down to the water.',
    'The lake is famous for birdlife and for hippos, which you can see from a small boat. Crescent Island, a private sanctuary on the lake, allows you to walk among giraffes, zebras and antelope with no predators.',
    'Nearby Hell’s Gate National Park is one of the few parks in Kenya where you can cycle and walk among wildlife. Its red cliffs, gorge and geothermal steam make it a great half day or full day outing.',
  ],
  activitiesIntro: 'Easy day trips and gentle adventures.',
  activities: [
    { icon: '🛶', title: 'Lake boat trip', text: 'A one hour boat ride on the lake with a guide, looking for hippos and fish eagles.', color: 'blue' },
    { icon: '🚲', title: 'Cycling in Hell’s Gate', text: 'Rent a bike at the gate and cycle through the park, with walks in the gorge if you wish.', color: 'green' },
    { icon: '🦓', title: 'Crescent Island walk', text: 'A guided walk on an island sanctuary with giraffes, zebras and waterbuck.', color: 'amber' },
    { icon: '🥾', title: 'Mount Longonot hike', text: 'A rewarding day hike around the rim of an extinct volcano, with views over the Rift Valley.', color: 'purple' },
  ],
  highlightsTitle: 'The Best of Naivasha',
  highlightsIntro: 'Three reasons Naivasha is a favourite short break.',
  highlights: [
    { icon: '🛶', title: 'Boat rides with hippos', text: 'A small boat trip on the lake brings you close to hippos and hundreds of bird species.' },
    { icon: '🚲', title: 'Hell’s Gate by bike', text: 'Cycle through a canyon park with zebras, giraffes and dramatic cliffs. Rental bikes are available at the gate.' },
    { icon: '🦒', title: 'Walk with giraffes', text: 'Crescent Island lets you walk among giraffes, zebras and antelope on foot.' },
  ],
  seasonsIntro: 'Naivasha can be visited all year.',
  seasons: [
    { months: 'June to October and January to February', title: 'Drier months', text: 'The most comfortable months for cycling and walking.' },
    { months: 'All year', title: 'Open all year', text: 'Naivasha can be visited at any time of year.' },
  ],
  gettingIntro: 'Naivasha is an easy trip from Nairobi and a common stop on the road to the Mara.',
  getting: [
    { icon: '🚗', title: 'By road from Nairobi', text: 'About 90 km, a drive of roughly 1.5 to 2.5 hours depending on traffic.' },
    { icon: '🛣️', title: 'On the way to the Mara', text: 'Naivasha sits on the main road towards Nakuru and the Maasai Mara, so it is an easy stop on the way.' },
  ],
  itineraries: [
    {
      title: 'A Sample 2 Day Naivasha Trip from Nairobi',
      sub: '2 days. A relaxed weekend plan.',
      days: [
        'Day 1: Drive and lake. Drive from Nairobi, check in at a lakeside lodge, take a boat trip in the afternoon and watch the sunset.',
        'Day 2: Hell’s Gate or Crescent Island. Cycle in Hell’s Gate in the morning or visit Crescent Island, then return to Nairobi in the afternoon.',
      ],
    },
  ],
  stayIntro: 'Lodges and campsites line the lake shore.',
  stay: [
    { icon: '🏡', title: 'Lodges', text: 'Comfortable lodges with gardens on the lake shore.' },
    { icon: '⛺', title: 'Campsites', text: 'Simple budget camps and campsites along the lake.' },
    { icon: '🌅', title: 'Stay overnight', text: 'Staying overnight lets you do the boat ride at sunrise or sunset.' },
  ],
  prep: [
    'There is an entry fee for Hell’s Gate and for Crescent Island, plus boat and bike hire. Prices change, so ask your operator for a current quote.',
    'Combine Naivasha with Lake Nakuru and the Maasai Mara on a Rift Valley route.',
    'Bring sun protection and a hat for cycling in Hell’s Gate.',
    'Boat rides are best early in the morning, when the lake is calm.',
    'Fees and activity prices change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'How far is Lake Naivasha from Nairobi?', a: 'About 90 km, usually 1.5 to 2.5 hours by road.' },
    { q: 'Can I swim in Lake Naivasha?', a: 'Swimming in the lake is not recommended because of hippos. Many lodges have pools.' },
    { q: 'What is there to do at Hell’s Gate?', a: 'You can cycle, walk, climb or hike through the gorge, see wildlife and visit geothermal areas.' },
    { q: 'How many days do I need?', a: 'One night is enough for a boat ride and Hell’s Gate. Two nights lets you add Crescent Island or Mount Longonot.' },
    { q: 'Can I combine Naivasha with the Maasai Mara?', a: 'Yes. Naivasha is a common stop on the road between Nairobi and the Mara.' },
  ],
  related: [
    { href: '/guides/kenya/lake-nakuru', label: 'Lake Nakuru', text: 'Another Rift Valley stop.' },
    { href: '/guides/maasai-mara', label: 'Maasai Mara', text: 'Kenya’s best-known safari region.' },
    { href: '/guides/kenya/nairobi', label: 'Nairobi', text: 'The capital and starting point.' },
    { href: '/guides/kenya', label: 'Kenya Travel Guide', text: 'All destinations in Kenya.' },
  ],
  links: [
    { label: 'Kenya Wildlife Service', href: 'https://www.kws.go.ke' },
    { label: 'Magical Kenya (Tourism Board)', href: 'https://magicalkenya.com' },
    { label: 'Kenya eTA (travel authorisation)', href: 'https://www.etakenya.go.ke' },
  ],
  vendors: [],
  wildlife: ['Hippo', 'Giraffe', 'Zebra', 'Waterbuck', 'Buffalo', 'Colobus monkey', 'African fish eagle', 'Pelicans', 'Egrets', 'Cormorants'],
  slides: [
    { src: C(HIPPO5, 1600), alt: 'Hippos in Lake Naivasha', caption: 'Hippos in Lake Naivasha. Photo: Wikimedia Commons' },
    { src: C(HG59, 1600), alt: 'Hell’s Gate National Park near Lake Naivasha', caption: 'Hell’s Gate National Park. Photo: Antony Trivet, Kenya Wildlife Service, Wikimedia Commons' },
    { src: C(SUNSET, 1600), alt: 'Sunset over Lake Naivasha', caption: 'Sunset at Lake Naivasha. Photo: Gopal Vijayaraghavan, Wikimedia Commons' },
    { src: C(PELICANS, 1600), alt: 'Great white pelicans on Lake Naivasha', caption: 'Great white pelicans on Lake Naivasha. Photo: Wikimedia Commons' },
  ],
  bands: [
    { src: C(HIPPOS, 1600), alt: 'Hippos in Lake Naivasha', kicker: 'Boat rides', title: 'Hippos from a small boat' },
    { src: C(HG85, 1600), alt: 'Hell’s Gate National Park', kicker: 'Hell’s Gate', title: 'Cycle and walk among wildlife' },
    { src: C(PELICAN2, 1600), alt: 'Pelicans on Lake Naivasha', kicker: 'Birdlife', title: 'Hundreds of bird species on the lake' },
    { src: C(SUNSET, 1600), alt: 'Sunset over Lake Naivasha', kicker: 'Sunset', title: 'End the day on the lake shore' },
  ],
  gallery: [
    { src: C(HIPPO5, 1200), alt: 'A hippo in Lake Naivasha', caption: 'A hippo in Lake Naivasha. Photo: Wikimedia Commons' },
    { src: C(HIPPO8, 1200), alt: 'Hippos at Lake Naivasha', caption: 'Hippos at Lake Naivasha. Photo: Wikimedia Commons' },
    { src: C(HIPPOS, 1200), alt: 'A group of hippos in the lake', caption: 'Hippos in the lake. Photo: Wikimedia Commons' },
    { src: C(HIPPOSHORE, 1200), alt: 'Hippos eating on the shore of Lake Naivasha', caption: 'Hippos grazing on the shore. Photo: Wikimedia Commons' },
    { src: C(PELICANS, 1200), alt: 'Great white pelicans on Lake Naivasha', caption: 'Great white pelicans. Photo: Wikimedia Commons' },
    { src: C(EAGLE, 1200), alt: 'An African fish eagle at Lake Naivasha', caption: 'An African fish eagle. Photo: Wikimedia Commons' },
    { src: C(SUNSET, 1200), alt: 'Sunset over Lake Naivasha', caption: 'Sunset at the lake. Photo: Gopal Vijayaraghavan, Wikimedia Commons' },
    { src: C(HG59, 1200), alt: 'Hell’s Gate National Park', caption: 'Hell’s Gate National Park. Photo: Antony Trivet, Kenya Wildlife Service, Wikimedia Commons' },
    { src: C(HG85, 1200), alt: 'Hell’s Gate National Park', caption: 'Hell’s Gate National Park. Photo: Antony Trivet, Kenya Wildlife Service, Wikimedia Commons' },
    { src: C(ZEBRA, 1200), alt: 'A zebra in Hell’s Gate National Park', caption: 'A zebra in Hell’s Gate. Photo: Wikimedia Commons' },
    { src: C(GAZELLE, 1200), alt: 'A Grant’s gazelle in Hell’s Gate National Park', caption: 'A Grant’s gazelle. Photo: Wikimedia Commons' },
    { src: C(TOWER, 1200), alt: 'Fischer’s Tower in Hell’s Gate National Park', caption: 'Fischer’s Tower, Hell’s Gate. Photo: Wikimedia Commons' },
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
              href="/guides/kenya"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Kenya Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Kenya Destination Guide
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
          <GuideTripCta country="Kenya" links={d.links} />
        </div>

        <GuidePhotos keywords={['naivasha']} title="Naivasha trips and stays on OSARE" />

        {/* Vendors (near the top) */}
        {d.vendors && d.vendors.length > 0 && (
          <section id="vendors" className="mb-14 scroll-mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-amber-950 sm:text-3xl">
              Book a Naivasha trip with a vendor on OSARE
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-amber-900">
              These vendors list this kind of trip. Open a listing to see the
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
            icon="🦛"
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
          <SectionHeading icon="🐒" title="Wildlife at Naivasha" description="The lake and the nearby parks are rich in birds and plains game." />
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

          <div className="mt-6 grid gap-5 md:grid-cols-3">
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
              href="/guides/kenya"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Kenya Travel Guide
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
            href="/guides/kenya"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Kenya Travel Guide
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
