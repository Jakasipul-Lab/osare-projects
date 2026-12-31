import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kibira National Park Burundi: Rainforest, Chimpanzees & Birding Guide | OSARE",
  description: "Plan a visit to Kibira National Park in Burundi: montane rainforest, colobus monkeys, chimpanzees, birdwatching, getting there from Bujumbura and when to go.",
  path: '/guides/burundi/kibira',
})

const d = {
  "name": "Kibira National Park",
  "shortName": "Kibira",
  "intro": "Kibira is Burundi’s great rainforest, a cool, misty park on the Congo-Nile divide in the north-west. It joins Rwanda’s Nyungwe forest to form one big block of montane forest, with chimpanzees, colobus monkeys and some of the best forest birding in the country.",
  "heroImage": "https://images.unsplash.com/photo-1672575659699-33e02d8a51a5?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Green hills covered with trees in Burundi",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "North-western Burundi, on the border with Rwanda"
    },
    {
      "icon": "📏",
      "title": "Park size",
      "value": "About 400 km²"
    },
    {
      "icon": "⛰️",
      "title": "Altitude",
      "value": "Roughly 1,600 m to 2,666 m"
    },
    {
      "icon": "🌳",
      "title": "Forest",
      "value": "Burundi’s largest rainforest, joined to Nyungwe in Rwanda"
    },
    {
      "icon": "🐒",
      "title": "Primates",
      "value": "Chimpanzees, colobus monkeys and other monkeys"
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "value": "The most important site in Burundi for montane forest birds"
    },
    {
      "icon": "🚗",
      "title": "From Bujumbura",
      "value": "About 2.5 hours by road"
    },
    {
      "icon": "🏛️",
      "title": "Managed by",
      "value": "INECN, the national conservation institute"
    }
  ],
  "why": [
    "Kibira is the wildest place most visitors will see in Burundi. Together with Nyungwe it forms a forest block of about 130,000 hectares, and the road through it passes long panoramas of hills and tea.",
    "It has chimpanzees. An estimate of about 204 animals in the park is on record, though they are shy and hard to see, so go for the forest and the colobus monkeys and treat chimps as a bonus.",
    "It is also a very quiet place. Few visitors come each week, so you will often have the trails to yourself."
  ],
  "activitiesIntro": "Walking, primates and birds are the main things to do.",
  "activities": [
    {
      "icon": "🥾",
      "title": "Forest walks",
      "text": "Guided walks through montane forest with tree ferns, streams and mist.",
      "color": "green"
    },
    {
      "icon": "🐒",
      "title": "Primate watching",
      "text": "Look for black-and-white colobus monkeys, other monkeys and, with luck, chimpanzees.",
      "color": "amber"
    },
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "A top birding site for Albertine Rift montane forest birds.",
      "color": "blue"
    },
    {
      "icon": "🍃",
      "title": "Tea country drive",
      "text": "The road to Kibira passes tea estates and hill farms.",
      "color": "green"
    },
    {
      "icon": "📷",
      "title": "Landscape photography",
      "text": "Cloud, forest and terraced hills at first light.",
      "color": "amber"
    },
    {
      "icon": "🌲",
      "title": "Combine with Nyungwe",
      "text": "Cross into Rwanda to continue to Nyungwe’s chimp trekking and canopy walk.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A big, quiet forest.",
  "highlights": [
    {
      "icon": "🐒",
      "title": "Chimpanzees",
      "text": "Present, but shy and hard to see."
    },
    {
      "icon": "🐵",
      "title": "Colobus monkeys",
      "text": "Troops of black-and-white colobus."
    },
    {
      "icon": "🌳",
      "title": "Montane rainforest",
      "text": "Tall trees, ferns and mossy trunks."
    },
    {
      "icon": "🐦",
      "title": "Forest birds",
      "text": "Many mountain specialities."
    },
    {
      "icon": "☁️",
      "title": "Misty ridgelines",
      "text": "Dramatic views along the divide."
    },
    {
      "icon": "🍵",
      "title": "Tea plantations",
      "text": "Green estates around the park edge."
    }
  ],
  "seasonsIntro": "The forest is wet, so go in the drier months.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Long dry season",
      "text": "The best window for forest walks, with firmer trails and better chances of monkeys and birds."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "Mist and rain in the afternoons, a very green forest and almost no other visitors."
    },
    {
      "months": "December to January",
      "title": "Short dry season",
      "text": "Drier trails and clearer mornings, a good second window for walking."
    },
    {
      "months": "February to May",
      "title": "Main rains",
      "text": "The wettest months. Mountain roads and forest trails become muddy and slow."
    }
  ],
  "gettingIntro": "Kibira is reached by road from Bujumbura, usually with a local guide.",
  "getting": [
    {
      "icon": "🚗",
      "title": "Drive from Bujumbura",
      "text": "About 2.5 hours north-west on mountain roads."
    },
    {
      "icon": "🧭",
      "title": "Guide",
      "text": "Ask your tour operator to arrange a park guide before you go."
    },
    {
      "icon": "🌲",
      "title": "From Rwanda",
      "text": "Nyungwe lies on the other side of the border, so some travellers combine the two."
    },
    {
      "icon": "⏰",
      "title": "Timing",
      "text": "Leave early so you have daylight on the trails."
    }
  ],
  "itineraries": [
    {
      "title": "Kibira Day Trip",
      "sub": "1 day",
      "days": [
        "Drive from Bujumbura, walk in the forest, return in the evening."
      ]
    },
    {
      "title": "Forest Overnight",
      "sub": "2 days",
      "days": [
        "Drive to Kibira and walk in the afternoon.",
        "Early walk for birds and monkeys, then return."
      ]
    },
    {
      "title": "Kibira to Nyungwe",
      "sub": "5 days",
      "days": [
        "Arrive in Bujumbura.",
        "Drive to Kibira.",
        "Forest walks.",
        "Cross to Rwanda.",
        "Nyungwe chimp trek and canopy walk."
      ]
    }
  ],
  "stayIntro": "Facilities are simple, so most people stay in Bujumbura or nearby towns.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Bujumbura base",
      "text": "Day trip from the capital."
    },
    {
      "icon": "🏡",
      "title": "Local guesthouses",
      "text": "Simple rooms in towns near the park."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Ask your operator about camping options near the park."
    }
  ],
  "prep": [
    "Bring a rain jacket, waterproof boots and warm layers.",
    "Carry water and snacks because there is little to buy.",
    "Wear long trousers for forest trails.",
    "Bring binoculars for birds and monkeys.",
    "Expect rough roads and allow extra time.",
    "Book a guide through a local operator."
  ],
  "faqs": [
    {
      "q": "Can I see chimpanzees in Kibira?",
      "a": "There are chimpanzees, but they are shy and very hard to see. Rwanda’s Nyungwe is better for dedicated chimp trekking."
    },
    {
      "q": "How big is the park?",
      "a": "About 400 km², on the Congo-Nile divide."
    },
    {
      "q": "Is it connected to Nyungwe?",
      "a": "Yes. It adjoins Nyungwe Forest National Park in Rwanda."
    },
    {
      "q": "How far from Bujumbura?",
      "a": "About 2.5 hours by road."
    },
    {
      "q": "What should I bring?",
      "a": "Rain gear, boots, binoculars, water and cash."
    },
    {
      "q": "Is it good for birders?",
      "a": "Yes, it is the most important site in Burundi for montane forest birds."
    }
  ],
  "related": [
    {
      "href": "/guides/rwanda/nyungwe",
      "label": "Nyungwe Forest (Rwanda)",
      "text": "The forest Kibira connects to."
    },
    {
      "href": "/guides/burundi/bujumbura",
      "label": "Bujumbura & Lake Tanganyika",
      "text": "Beaches and the lakeside capital."
    },
    {
      "href": "/guides/burundi/rusizi",
      "label": "Rusizi National Park",
      "text": "Hippos and birds near Bujumbura."
    },
    {
      "href": "/guides/burundi",
      "label": "Burundi Travel Guide",
      "text": "The whole country at a glance."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1672575659699-33e02d8a51a5?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green hills covered with trees in Burundi",
      "caption": "Kibira National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road beside the forest in Nyungwe, Rwanda, the forest that Kibira connects to",
      "caption": "Nyungwe, the forest next door in Rwanda"
    },
    {
      "src": "https://images.unsplash.com/photo-1672575659188-e7dd57652db3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A green hill covered with grass in Burundi",
      "caption": "Grassy hills in Burundi"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=900&auto=format&fit=crop",
      "alt": "A road beside the forest in Nyungwe, Rwanda, the forest that Kibira connects to",
      "caption": "Nyungwe, the forest next door in Rwanda"
    },
    {
      "src": "https://images.unsplash.com/photo-1672575659188-e7dd57652db3?q=80&w=900&auto=format&fit=crop",
      "alt": "A green hill covered with grass in Burundi",
      "caption": "Grassy hills in Burundi"
    },
    {
      "src": "https://images.unsplash.com/photo-1672575659699-33e02d8a51a5?q=80&w=900&auto=format&fit=crop",
      "alt": "Green hills covered with trees in Burundi",
      "caption": "Forested hills in Burundi"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road beside the forest in Nyungwe, Rwanda, the forest that Kibira connects to",
      "kicker": "Kibira",
      "title": "Nyungwe, the forest next door in Rwanda"
    },
    {
      "src": "https://images.unsplash.com/photo-1672575659188-e7dd57652db3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A green hill covered with grass in Burundi",
      "kicker": "Kibira",
      "title": "Grassy hills in Burundi"
    }
  ]
}

export default function Page() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <HeroSlider slides={d.slides}>

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-8 pt-32">
          <div className="max-w-4xl">
            <Link
              href="/guides/burundi"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Burundi Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Burundi Destination Guide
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
          <GuideTripCta country="Burundi" links={d.links} />
        </div>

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

        {/* Health and packing */}
        <section className="mb-14">
          <SectionHeading
            icon="🎒"
            title="Health, Safety and Packing"
            description="Simple preparation that makes the trip easier."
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
              href="/guides/burundi"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Burundi Travel Guide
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

        {d.vendors && d.vendors.length > 0 && (
          <section className="mb-14 rounded-3xl border border-amber-200 bg-amber-50 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-amber-950 sm:text-3xl">
              Book this trek with a vendor on OSARE
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-amber-900">
              These vendors list this kind of trip. Open a listing to see the
              details and send an enquiry.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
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


        <section className="border-t pt-8">
          <Link
            href="/guides/burundi"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Burundi Travel Guide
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
