import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import GuidePhotos from '../../GuidePhotos'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Queen Elizabeth National Park Guide: Tree-Climbing Lions, Kazinga Channel & Best Time | OSARE',
  description:
    'Plan a trip to Queen Elizabeth National Park in Uganda: tree-climbing lions in Ishasha, the Kazinga Channel boat cruise, Kyambura Gorge chimpanzees, game drives, best time, costs and how to get there.',
  path: '/guides/uganda/queen-elizabeth',
})

const C = (f, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${f}?width=${w}`
const U = (id, w) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`
const g = (n, name) => `${n}_${name.replace(/ /g, '_')}_at_Queen_Elizabeth_National_Park_Photo_by_Giles_Laurent.jpg`
const LIONS = 'Tree-climbing_lions_(Panthera_leo).jpg'
const LION51 = '051_Lion_on_a_tree_at_Queen_Elizabeth_National_Park_Photo_by_Giles_Laurent.jpg'
const TREE1 = 'Tree_lion.jpg'
const TREE2 = 'Tree_lion_2.jpg'
const BUFFALO = 'African_buffalos_(Syncerus_caffer)_in_water.jpg'
const ELEPHANT = g('029', 'Solitary Elephant')
const KOBS = g('032', 'Ugandan kobs')
const SUNRISE = g('045', 'Sunrise')
const EGRET = g('054', 'Cattle egret on a buffalo')
const BABOON = g('060', 'Olive baboon walking')
const WATERBUCK = g('069', 'Waterbuck')
const MONITOR = g('034', 'Nile monitor')
const PEL1 = 'Avian_Haven;_Pelicans_Grace_the_Shores_of_Kazinga_Channel_01.jpg'
const PEL2 = 'Avian_Haven;_Pelicans_Grace_the_Shores_of_Kazinga_Channel_02.jpg'
const FISHING = 'Life_Along_the_Waters;_Fishing_Community_on_the_Banks_of_Kazinga_Channel.jpg'
const CRANE = '038_Grey_Crowned_Crane_at_Queen_Elizabeth_National_Park,_Uganda_Photo_by_Giles_Laurent.jpg'
const GL_ = 'Giles Laurent, Wikimedia Commons'

const d = {
  name: 'Queen Elizabeth National Park',
  shortName: 'Queen Elizabeth',
  intro: 'Queen Elizabeth National Park is known for open savannah, crater lakes, the Kazinga Channel and the tree-climbing lions of Ishasha. It is one of the most popular parks in Uganda.',
  facts: [
    { icon: '📍', title: 'Location', value: 'Western Uganda' },
    { icon: '🚗', title: 'From Kampala', value: 'About 6 to 8 hours by road' },
    { icon: '🦁', title: 'Famous for', value: 'Tree-climbing lions in Ishasha' },
    { icon: '🦅', title: 'Birdlife', value: 'More than 600 bird species' },
  ],
  why: [
    'Queen Elizabeth National Park lies in the west of Uganda, between Lake George and Lake Edward and in the shadow of the Rwenzori Mountains. It is a varied park: open grassland, wooded areas, swamps, crater lakes and a long channel full of hippos.',
    'It is one of the few places where you can combine a classic savannah safari with a chimpanzee trek and a boat cruise on the same trip. That variety, together with good roads from Kampala, is why it is often paired with Bwindi on a longer Uganda itinerary.',
    'The park is also a good place for birdwatchers. More than 600 bird species have been recorded, and the Kazinga Channel is especially rich in waterbirds.',
  ],
  activitiesIntro: 'The park offers boat trips, game drives and chimpanzee tracking in one area.',
  activities: [
    { icon: '🚤', title: 'Kazinga Channel boat cruise', text: 'The channel is a 32 km waterway connecting Lake George and Lake Edward. A cruise of about two hours gives close views of hippos, crocodiles, buffalo, elephants and many waterbirds.', color: 'blue' },
    { icon: '🚙', title: 'Game drives', text: 'Game drives usually focus on the Kasenyi Plains, where lions, buffalo and Uganda kob are common. Morning and evening drives give the best chances.', color: 'green' },
    { icon: '🌳', title: 'Tree-climbing lions of Ishasha', text: 'The Ishasha sector in the south is famous for lions resting in fig trees. Ask your guide about recent sightings.', color: 'amber' },
    { icon: '🐒', title: 'Chimpanzee tracking in Kyambura Gorge', text: 'Kyambura Gorge is a green sliver of forest that is home to chimpanzees and other primates, and it can be visited as a guided activity.', color: 'purple' },
  ],
  highlightsTitle: 'The Best of Queen Elizabeth',
  highlightsIntro: 'The best reasons to visit Queen Elizabeth.',
  highlights: [
    { icon: '🦁', title: 'Tree-climbing lions', text: 'In the quiet Ishasha sector in the south, lions are often seen resting in the branches of large fig trees.' },
    { icon: '🚤', title: 'Kazinga Channel', text: 'A boat cruise brings you close to hippos, crocodiles, buffalo and elephants coming down to drink.' },
    { icon: '🐒', title: 'Kyambura Gorge', text: 'A green gorge of forest in the savannah, home to chimpanzees and other primates.' },
  ],
  seasonsIntro: 'The park is open all year. Dry months are best for game viewing.',
  seasons: [
    { months: 'December to February and June to August', title: 'Dry seasons', text: 'The best months for game viewing, when animals gather near water.' },
    { months: 'March to May and September to November', title: 'Wetter months', text: 'The park is green and good for birdwatching.' },
  ],
  gettingIntro: 'Queen Elizabeth is a long drive from Kampala, but the roads are good.',
  getting: [
    { icon: '🚗', title: 'By road from Kampala', text: 'Usually six to eight hours on good roads. It is easy to combine with Bwindi, Kibale or Fort Portal.' },
    { icon: '✈️', title: 'By air', text: 'Some visitors fly into airstrips in or near the park.' },
  ],
  itineraries: [
    {
      title: 'A Sample 3 Day Queen Elizabeth Trip',
      sub: 'A simple plan if you travel by road from Kampala or from Bwindi.',
      days: [
        'Day 1: Arrive and game drive. Travel to the park, check in at your lodge and take an afternoon game drive on the Kasenyi Plains.',
        'Day 2: Kazinga cruise and Kyambura. Visit Kyambura Gorge in the early morning if you want to track chimpanzees, then take the Kazinga Channel boat cruise in the afternoon.',
        'Day 3: Ishasha and onward. Travel south through the Ishasha sector to look for tree-climbing lions on your way to Bwindi, or return towards Kampala.',
      ],
    },
  ],
  stayIntro: 'Lodges range from simple budget camps to luxury lodges overlooking the Kazinga Channel.',
  stay: [
    { icon: '🚤', title: 'North: channel and plains', text: 'Stay near the Kazinga Channel and the Kasenyi Plains for cruises and game drives.' },
    { icon: '🌳', title: 'South: Ishasha', text: 'Stay in the south if you want the tree-climbing lions.' },
    { icon: '⛺', title: 'Budget camps', text: 'Simple camps are available for travellers on a budget.' },
  ],
  prep: [
    'Park entry is charged per person per day, and the Kazinga cruise, chimpanzee tracking and other activities are priced separately. Fees change, so ask your operator for a current quote.',
    'Queen Elizabeth is a very good stop between Bwindi and Kibale or Murchison Falls.',
    'The Ishasha sector is a long way south, so plan extra time if you want the tree-climbing lions.',
    'Bring binoculars. The birdlife is excellent, especially along the channel.',
  ],
  faqs: [
    { q: 'What is Queen Elizabeth National Park famous for?', a: 'The tree-climbing lions of Ishasha, the Kazinga Channel with its hippos and elephants, and Kyambura Gorge with its chimpanzees.' },
    { q: 'When is the best time to visit Queen Elizabeth?', a: 'The dry seasons, December to February and June to August, are best for game viewing. The park is open all year.' },
    { q: 'How many days do I need?', a: 'Two to three days lets you do a game drive, the boat cruise and one other activity such as chimpanzee tracking.' },
    { q: 'Can I see tree-climbing lions every time?', a: 'No. They are famous, but sightings are never guaranteed. Ask your guide about recent sightings in Ishasha.' },
    { q: 'How far is it from Kampala?', a: 'Usually six to eight hours by road, depending on traffic and the route.' },
  ],
  related: [
    { href: '/guides/uganda/bwindi', label: 'Bwindi', text: 'Mountain gorilla trekking.' },
    { href: '/guides/uganda/kibale', label: 'Kibale Forest', text: 'Chimpanzee tracking.' },
    { href: '/guides/uganda/murchison-falls', label: 'Murchison Falls', text: 'The falls and Nile safaris.' },
    { href: '/guides/uganda', label: 'Uganda Travel Guide', text: 'All destinations in Uganda.' },
  ],
  links: [
    { label: 'Uganda Wildlife Authority', href: 'https://ugandawildlife.org' },
    { label: 'Uganda Tourism Board', href: 'https://www.visituganda.com' },
    { label: 'Uganda e-Visa (Immigration)', href: 'https://visas.immigration.go.ug' },
  ],
  vendors: [],
  wildlife: ['Lion', 'Leopard', 'Elephant', 'Hippo', 'Buffalo', 'Uganda kob', 'Topi', 'Waterbuck', 'Warthog', 'Chimpanzee', 'Giant forest hog', 'Crocodile', 'African fish eagle', 'Pelicans', 'Shoebill (rare)'],
  slides: [
    { src: C(LIONS, 1600), alt: 'Tree-climbing lions in Ishasha', caption: 'Tree-climbing lions in Ishasha. Photo: Wikimedia Commons' },
    { src: C(SUNRISE, 1600), alt: 'Sunrise at Queen Elizabeth National Park', caption: 'Sunrise in the park. Photo: ' + GL_ },
    { src: C(BUFFALO, 1600), alt: 'Buffalo in the Kazinga Channel', caption: 'Buffalo in the Kazinga Channel. Photo: Charlesjsharp, Wikimedia Commons' },
    { src: C(ELEPHANT, 1600), alt: 'An elephant at Queen Elizabeth National Park', caption: 'An elephant in the park. Photo: ' + GL_ },
  ],
  bands: [
    { src: C(LION51, 1600), alt: 'A lion resting in a tree in Queen Elizabeth National Park', kicker: 'Ishasha', title: 'Lions that climb trees' },
    { src: C(BUFFALO, 1600), alt: 'Buffalo in the Kazinga Channel', kicker: 'Kazinga Channel', title: 'A boat cruise on the wildlife highway' },
    { src: C(KOBS, 1600), alt: 'Ugandan kobs at Queen Elizabeth National Park', kicker: 'Kasenyi Plains', title: 'Game drives among Uganda kob' },
    { src: C(PEL1, 1600), alt: 'Pelicans on the shore of the Kazinga Channel', kicker: 'Birdlife', title: 'More than 600 bird species' },
  ],
  gallery: [
    { src: C(LIONS, 1200), alt: 'Tree-climbing lions in Ishasha', caption: 'Tree-climbing lions in Ishasha. Photo: Wikimedia Commons' },
    { src: C(LION51, 1200), alt: 'A lion in a tree', caption: 'A lion in a tree. Photo: ' + GL_ },
    { src: C(TREE1, 1200), alt: 'A lioness in a tree in Ishasha', caption: 'A lioness in Ishasha. Photo: Cody Pope, Wikimedia Commons' },
    { src: C(BUFFALO, 1200), alt: 'Buffalo in the Kazinga Channel', caption: 'Buffalo in the Kazinga Channel. Photo: Charlesjsharp, Wikimedia Commons' },
    { src: C(ELEPHANT, 1200), alt: 'A solitary elephant', caption: 'A solitary elephant. Photo: ' + GL_ },
    { src: C(KOBS, 1200), alt: 'Ugandan kobs', caption: 'Uganda kob. Photo: ' + GL_ },
    { src: C(EGRET, 1200), alt: 'A cattle egret on a buffalo', caption: 'A cattle egret on a buffalo. Photo: ' + GL_ },
    { src: C(PEL1, 1200), alt: 'Pelicans at the Kazinga Channel', caption: 'Pelicans at the Kazinga Channel. Photo: Wikimedia Commons' },
    { src: C(PEL2, 1200), alt: 'Pelicans at the Kazinga Channel', caption: 'Pelicans on the shore. Photo: Wikimedia Commons' },
    { src: C(FISHING, 1200), alt: 'Fishing community on the banks of the Kazinga Channel', caption: 'Fishing community on the channel. Photo: Wikimedia Commons' },
    { src: C(CRANE, 1200), alt: 'A grey crowned crane', caption: 'A grey crowned crane. Photo: ' + GL_ },
    { src: C(WATERBUCK, 1200), alt: 'A waterbuck', caption: 'A waterbuck. Photo: ' + GL_ },
    { src: C(BABOON, 1200), alt: 'An olive baboon', caption: 'An olive baboon. Photo: ' + GL_ },
    { src: C(MONITOR, 1200), alt: 'A Nile monitor', caption: 'A Nile monitor. Photo: ' + GL_ },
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

        <GuidePhotos keywords={['queen elizabeth', 'kazinga']} title="Queen Elizabeth trips and stays on OSARE" />

        {/* Vendors (near the top) */}
        {d.vendors && d.vendors.length > 0 && (
          <section id="vendors" className="mb-14 scroll-mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-amber-950 sm:text-3xl">
              Book a Queen Elizabeth trip with a vendor on OSARE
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
            icon="🦁"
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
          <SectionHeading icon="🐘" title="Wildlife at Queen Elizabeth" description="Big cats, elephants, hippos and more than 600 bird species. Sightings are never guaranteed." />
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
