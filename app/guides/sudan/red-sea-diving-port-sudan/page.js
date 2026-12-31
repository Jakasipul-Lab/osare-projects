import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Sudan Red Sea Diving & Port Sudan: Sanganeb, Suakin & Reefs | OSARE",
  description: "Plan Red Sea diving in Sudan: Port Sudan, Sanganeb Atoll, Suakin, liveaboards, best time and how to get there.",
  path: '/guides/sudan/red-sea-diving-port-sudan',
})

const d = {
  "name": "Red Sea & Port Sudan",
  "shortName": "Red Sea",
  "intro": "Sudan’s Red Sea coast offers coral reefs, historic wrecks and diving with far fewer boats than Egypt. Port Sudan is the base, Sanganeb Atoll is the headline dive and the old coral-stone town of Suakin is a good day out.",
  "heroImage": "https://images.unsplash.com/photo-1581011277401-9f2953225051?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Table coral in clear blue water in the Red Sea",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Sudan’s Red Sea coast, about 680 km from Khartoum"
    },
    {
      "icon": "🏙️",
      "title": "Base",
      "value": "Port Sudan, the main Red Sea port"
    },
    {
      "icon": "🌊",
      "title": "Coastline",
      "value": "About 853 km along the Red Sea"
    },
    {
      "icon": "🤿",
      "title": "Top dive",
      "value": "Sanganeb Atoll, with a lighthouse and coral walls"
    },
    {
      "icon": "🦈",
      "title": "Marine life",
      "value": "Corals, sharks, turtles and dolphins"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Sanganeb Marine National Park and Dungonab Bay"
    },
    {
      "icon": "🏚️",
      "title": "Suakin",
      "value": "An old Ottoman port town built from coral blocks"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "October to May for diving"
    }
  ],
  "why": [
    "Sudan has some of the healthiest reefs in the Red Sea. Sanganeb Atoll rises from deep water with steep coral walls, and the diving is often done from liveaboard boats with few other groups around.",
    "Jacques Cousteau chose this coast for his famous underwater living experiment, Conshelf II, which put the Sudanese Red Sea on the diving map.",
    "The coast also has history. Suakin, once a great Ottoman port, still has its coral-block houses, and the hills inland have cool hill stations such as Arkawit."
  ],
  "activitiesIntro": "Diving is the headline, with history and beaches on land.",
  "activities": [
    {
      "icon": "🤿",
      "title": "Dive Sanganeb Atoll",
      "text": "A marine park with a lighthouse, coral walls and big fish.",
      "color": "blue"
    },
    {
      "icon": "🚤",
      "title": "Liveaboard trips",
      "text": "Spend several days diving remote reefs from a boat.",
      "color": "blue"
    },
    {
      "icon": "🤽",
      "title": "Snorkelling",
      "text": "Easy snorkelling over the coral near Port Sudan.",
      "color": "green"
    },
    {
      "icon": "🏚️",
      "title": "Suakin",
      "text": "Walk the ruins of the coral-stone Ottoman port.",
      "color": "amber"
    },
    {
      "icon": "🏖️",
      "title": "Arous Beach",
      "text": "Relax on a quiet beach near Port Sudan.",
      "color": "green"
    },
    {
      "icon": "⛰️",
      "title": "Arkawit",
      "text": "Visit a cool hill station in the Red Sea Hills.",
      "color": "amber"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Reefs, wrecks and an old port.",
  "highlights": [
    {
      "icon": "🪸",
      "title": "Coral walls",
      "text": "Steep reefs full of colour."
    },
    {
      "icon": "🦈",
      "title": "Sharks and turtles",
      "text": "Regular sightings on the better dive sites."
    },
    {
      "icon": "🚢",
      "title": "Wrecks",
      "text": "Historic shipwrecks along the coast."
    },
    {
      "icon": "🏚️",
      "title": "Suakin",
      "text": "Coral-block ruins of an Ottoman port."
    },
    {
      "icon": "🏖️",
      "title": "Quiet beaches",
      "text": "Few visitors compared with Egypt."
    },
    {
      "icon": "⛰️",
      "title": "Red Sea Hills",
      "text": "Cool air and green slopes at Arkawit."
    }
  ],
  "seasonsIntro": "Dive between October and May, when the sea and air are most comfortable.",
  "seasons": [
    {
      "months": "October to December",
      "title": "Diving season",
      "text": "Warm sea, clear water and comfortable air."
    },
    {
      "months": "January to March",
      "title": "Cooler months",
      "text": "Comfortable on land and good for diving, with a slightly cooler sea."
    },
    {
      "months": "April to May",
      "title": "Warming up",
      "text": "Hotter, but still good for diving."
    },
    {
      "months": "June to September",
      "title": "Very hot",
      "text": "Very hot and humid on the coast."
    }
  ],
  "gettingIntro": "Port Sudan is reached by air or a long road from Khartoum.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly",
      "text": "Port Sudan has an airport, with flights from Khartoum and regional cities."
    },
    {
      "icon": "🚗",
      "title": "Road",
      "text": "The drive from Khartoum is long, so flying is easier."
    },
    {
      "icon": "🛂",
      "title": "Permits",
      "text": "You may need a travel permit to leave the Red Sea State, arranged in-country with your operator."
    },
    {
      "icon": "🧭",
      "title": "Dive operators",
      "text": "Book liveaboards and dive trips through an established operator."
    }
  ],
  "itineraries": [
    {
      "title": "Port Sudan Weekend",
      "sub": "3 days",
      "days": [
        "Arrive in Port Sudan.",
        "Dive or snorkel Sanganeb.",
        "Suakin, then depart."
      ]
    },
    {
      "title": "Dive Week",
      "sub": "7 days",
      "days": [
        "Arrive and settle in.",
        "Dive Sanganeb.",
        "Liveaboard day 1.",
        "Liveaboard day 2.",
        "Liveaboard day 3.",
        "Suakin and Arous Beach.",
        "Depart."
      ]
    },
    {
      "title": "Pyramids and Reefs",
      "sub": "10 days",
      "days": [
        "Arrive in Khartoum.",
        "Khartoum sights.",
        "Meroë.",
        "Naqa and Musawwarat.",
        "Karima and Jebel Barkal.",
        "Return to Khartoum.",
        "Fly to Port Sudan.",
        "Dive Sanganeb.",
        "Suakin.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Options range from simple hotels to dive boats.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Port Sudan hotels",
      "text": "Basic and mid-range hotels in town."
    },
    {
      "icon": "🚤",
      "title": "Liveaboards",
      "text": "Dive boats with cabins."
    },
    {
      "icon": "🏖️",
      "title": "Beach camps",
      "text": "Simple camps along the coast."
    }
  ],
  "prep": [
    "Bring your own dive certificate and logbook.",
    "Dive equipment can be limited, so bring key items yourself.",
    "Take sun protection and rehydration salts.",
    "Carry cash in US dollars or euros.",
    "Ask your operator about travel permits for the Red Sea State.",
    "Allow time for the long drive if travelling by road."
  ],
  "faqs": [
    {
      "q": "Is the diving good?",
      "a": "Yes. Reefs are healthy and busy dive boats are few compared with Egypt."
    },
    {
      "q": "What is Sanganeb?",
      "a": "A marine national park and atoll with a lighthouse, coral walls and abundant sea life."
    },
    {
      "q": "What was Conshelf II?",
      "a": "A famous underwater living experiment by Jacques Cousteau on a Sudanese Red Sea reef."
    },
    {
      "q": "What is Suakin?",
      "a": "A ruined Ottoman port town built from coral blocks."
    },
    {
      "q": "When is the best time to dive?",
      "a": "October to May."
    },
    {
      "q": "How far is Port Sudan from Khartoum?",
      "a": "About 680 km, so most people fly."
    }
  ],
  "related": [
    {
      "href": "/guides/sudan",
      "label": "Sudan Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/sudan/meroe-pyramids",
      "label": "Meroë Pyramids",
      "text": "The largest group of pyramids in the world."
    },
    {
      "href": "/guides/sudan/khartoum-nile-confluence",
      "label": "Khartoum & the Nile",
      "text": "Where the Blue and White Nile meet."
    },
    {
      "href": "/guides/sudan/jebel-barkal-karima",
      "label": "Jebel Barkal & Karima",
      "text": "The sacred mountain and royal pyramids."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1581011277401-9f2953225051?q=80&w=1600&auto=format&fit=crop",
      "alt": "Table coral in clear blue water in the Red Sea",
      "caption": "Red Sea & Port Sudan"
    },
    {
      "src": "https://images.unsplash.com/photo-1591861597881-ccd8bb6053b6?q=80&w=1600&auto=format&fit=crop",
      "alt": "Small fish above a vibrant coral reef in the Red Sea",
      "caption": "Fish above a coral reef"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1581011277401-9f2953225051?q=80&w=900&auto=format&fit=crop",
      "alt": "Table coral in clear blue water in the Red Sea",
      "caption": "Coral in the Red Sea"
    },
    {
      "src": "https://images.unsplash.com/photo-1591861597881-ccd8bb6053b6?q=80&w=900&auto=format&fit=crop",
      "alt": "Small fish above a vibrant coral reef in the Red Sea",
      "caption": "Fish above a coral reef"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1581011277401-9f2953225051?q=80&w=1600&auto=format&fit=crop",
      "alt": "Table coral in clear blue water in the Red Sea",
      "kicker": "Red Sea",
      "title": "Coral in the Red Sea"
    },
    {
      "src": "https://images.unsplash.com/photo-1591861597881-ccd8bb6053b6?q=80&w=1600&auto=format&fit=crop",
      "alt": "Small fish above a vibrant coral reef in the Red Sea",
      "kicker": "Red Sea",
      "title": "Fish above a coral reef"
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
              href="/guides/sudan"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Sudan Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Sudan Destination Guide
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
          <GuideTripCta country="Sudan" links={d.links} />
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
              href="/guides/sudan"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Sudan Travel Guide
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
            href="/guides/sudan"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Sudan Travel Guide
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
