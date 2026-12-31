import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Jebel Barkal & Karima, Sudan: Sacred Mountain, Pyramids & Nuri | OSARE",
  description: "Visit Jebel Barkal and Karima in Sudan: the sacred mountain, royal pyramids, El-Kurru, Nuri and Kerma, with how to get there and when to go.",
  path: '/guides/sudan/jebel-barkal-karima',
})

const d = {
  "name": "Jebel Barkal & Karima",
  "shortName": "Jebel Barkal",
  "intro": "Jebel Barkal is a small sandstone mountain beside the Nile at Karima, regarded as sacred for thousands of years. Temples and a dozen pyramids lie at its foot, and nearby Nuri and El-Kurru hold the tombs of the Kushite kings who once ruled Egypt.",
  "heroImage": "https://images.unsplash.com/photo-1764685761992-a6bfb9f241ef?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Ancient pyramids rising from the desert in northern Sudan",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Karima, on the Nile in northern Sudan"
    },
    {
      "icon": "⛰️",
      "title": "The mountain",
      "value": "A sacred sandstone butte beside the Nile"
    },
    {
      "icon": "🔺",
      "title": "Pyramids",
      "value": "Roughly a dozen at the base, with more at Nuri and El-Kurru"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Gebel Barkal and the Sites of the Napatan Region"
    },
    {
      "icon": "👑",
      "title": "History",
      "value": "Napata, capital of the second Kushite kingdom"
    },
    {
      "icon": "🏺",
      "title": "Also near",
      "value": "Nuri, El-Kurru and Kerma"
    },
    {
      "icon": "🚙",
      "title": "From Khartoum",
      "value": "A long day’s drive north"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "November to February"
    }
  ],
  "why": [
    "Jebel Barkal is where Egyptian and Kushite worlds meet. The Egyptians treated the mountain as the home of the god Amun, and later the Kushite kings, the so-called Black Pharaohs, built temples here and ruled Egypt as the 25th Dynasty.",
    "The climb is short and the view over the pyramids and the Nile is superb, especially at sunset. On Fridays the mountain is a popular outing for Sudanese families.",
    "Karima makes a good base for a few days, with the royal tombs at El-Kurru and Nuri, and the ancient city of Kerma further north."
  ],
  "activitiesIntro": "Climb the mountain, then explore the pyramids and tombs around it.",
  "activities": [
    {
      "icon": "⛰️",
      "title": "Climb Jebel Barkal",
      "text": "A short walk up the butte gives views over the temples, pyramids and the Nile.",
      "color": "green"
    },
    {
      "icon": "🔺",
      "title": "Pyramids at the base",
      "text": "See the small royal pyramids around the foot of the mountain.",
      "color": "amber"
    },
    {
      "icon": "🏛️",
      "title": "Temples of Amun",
      "text": "Visit the temple ruins at the base of the mountain.",
      "color": "blue"
    },
    {
      "icon": "👑",
      "title": "El-Kurru and Nuri",
      "text": "Visit the royal cemeteries of the Kushite kings, including tombs with painted chambers.",
      "color": "amber"
    },
    {
      "icon": "🏺",
      "title": "Kerma",
      "text": "Continue north to Kerma, an early African kingdom with giant mud-brick monuments.",
      "color": "green"
    },
    {
      "icon": "🌅",
      "title": "Sunset on the Nile",
      "text": "Watch the light change over the river from the mountain.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A sacred landscape beside the Nile.",
  "highlights": [
    {
      "icon": "⛰️",
      "title": "Sacred butte",
      "text": "A natural pillar of rock honoured for millennia."
    },
    {
      "icon": "🔺",
      "title": "Royal pyramids",
      "text": "Small steep pyramids at the base."
    },
    {
      "icon": "🏛️",
      "title": "Temples",
      "text": "The ruins of the temple of Amun."
    },
    {
      "icon": "👑",
      "title": "Painted tombs",
      "text": "Chambers at El-Kurru and Nuri."
    },
    {
      "icon": "🌾",
      "title": "Nile oasis",
      "text": "Green fields along the river."
    },
    {
      "icon": "🌅",
      "title": "Sunset views",
      "text": "Golden light across the desert."
    }
  ],
  "seasonsIntro": "Go in the cooler months.",
  "seasons": [
    {
      "months": "November to February",
      "title": "Cool season",
      "text": "The best time for the mountain climb and the desert tombs, with pleasant days and cool nights."
    },
    {
      "months": "March to April",
      "title": "Warming up",
      "text": "Hotter days. Climb Jebel Barkal at sunrise or late afternoon and rest at midday."
    },
    {
      "months": "May to September",
      "title": "Very hot",
      "text": "Extreme heat in the northern desert, with few visitors. The climb and the tomb visits are hard at midday."
    },
    {
      "months": "October",
      "title": "Shoulder month",
      "text": "Temperatures ease and the Nile valley becomes comfortable again."
    }
  ],
  "gettingIntro": "Karima is far north, so plan it as part of a longer Nile Valley trip.",
  "getting": [
    {
      "icon": "🚙",
      "title": "Drive",
      "text": "A long day’s drive from Khartoum, or combine it with Meroë."
    },
    {
      "icon": "🏡",
      "title": "Stay in Karima",
      "text": "Guesthouses near the mountain make sunrise and sunset easy."
    },
    {
      "icon": "🧭",
      "title": "Guide",
      "text": "Hire a guide who can explain the Napatan sites."
    },
    {
      "icon": "🏜️",
      "title": "Desert tracks",
      "text": "Tracks lead to Nuri and El-Kurru, so a 4x4 is best."
    }
  ],
  "itineraries": [
    {
      "title": "Karima Overnight",
      "sub": "2 days",
      "days": [
        "Drive to Karima, climb Jebel Barkal at sunset.",
        "Visit the pyramids, El-Kurru and Nuri, then return."
      ]
    },
    {
      "title": "Napata and Kerma",
      "sub": "4 days",
      "days": [
        "Drive to Karima.",
        "Jebel Barkal, El-Kurru and Nuri.",
        "Drive to Kerma.",
        "Return to Khartoum."
      ]
    },
    {
      "title": "Nile Valley Loop",
      "sub": "7 days",
      "days": [
        "Arrive in Khartoum.",
        "Meroë.",
        "Naqa and Musawwarat.",
        "Karima.",
        "Jebel Barkal, Nuri and El-Kurru.",
        "Kerma.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Karima has simple, welcoming places to stay.",
  "stay": [
    {
      "icon": "🏡",
      "title": "Rest houses",
      "text": "Family-run rooms close to the mountain."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Camp near the sites with your operator."
    },
    {
      "icon": "🏨",
      "title": "Khartoum hotels",
      "text": "Return to the capital after the trip."
    }
  ],
  "prep": [
    "Bring sturdy shoes for the climb.",
    "Carry water and sun protection.",
    "Dress modestly, especially on Fridays when families visit.",
    "Bring cash.",
    "Hire a guide for the tombs, which are often locked.",
    "Go at sunrise or late afternoon."
  ],
  "faqs": [
    {
      "q": "What is Jebel Barkal?",
      "a": "A sacred sandstone mountain at Karima with temples and pyramids at its base."
    },
    {
      "q": "Is it a UNESCO site?",
      "a": "Yes, as Gebel Barkal and the Sites of the Napatan Region."
    },
    {
      "q": "Can I climb it?",
      "a": "Yes, it is a short climb, and the views are excellent."
    },
    {
      "q": "Who were the Black Pharaohs?",
      "a": "Kushite kings who ruled Egypt as the 25th Dynasty and are buried beneath pyramids in Sudan."
    },
    {
      "q": "How far is it from Meroë?",
      "a": "It is a long drive, so most travellers stay a night in Karima."
    },
    {
      "q": "How many days do I need?",
      "a": "Two days gives a taste. Three or four add Nuri, El-Kurru and Kerma."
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
      "href": "/guides/sudan/red-sea-diving-port-sudan",
      "label": "Red Sea & Port Sudan",
      "text": "Coral reefs, diving and Suakin."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1764685761992-a6bfb9f241ef?q=80&w=1600&auto=format&fit=crop",
      "alt": "Ancient pyramids rising from the desert in northern Sudan",
      "caption": "Jebel Barkal & Karima"
    },
    {
      "src": "https://images.unsplash.com/photo-1705676112042-4fb11cade8d4?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a desert town with a mountain in the background",
      "caption": "A desert town below a mountain"
    },
    {
      "src": "https://images.unsplash.com/photo-1764685762021-35a8cc910c6b?q=80&w=1600&auto=format&fit=crop",
      "alt": "Ancient stone ruins with tall pillars",
      "caption": "Ancient ruins with pillars"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1705676112042-4fb11cade8d4?q=80&w=900&auto=format&fit=crop",
      "alt": "An aerial view of a desert town with a mountain in the background",
      "caption": "A desert town below a mountain"
    },
    {
      "src": "https://images.unsplash.com/photo-1764685762021-35a8cc910c6b?q=80&w=900&auto=format&fit=crop",
      "alt": "Ancient stone ruins with tall pillars",
      "caption": "Ancient ruins with pillars"
    },
    {
      "src": "https://images.unsplash.com/photo-1764685761992-a6bfb9f241ef?q=80&w=900&auto=format&fit=crop",
      "alt": "Ancient pyramids rising from a sandy desert landscape",
      "caption": "Pyramids in the desert"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1705676112042-4fb11cade8d4?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a desert town with a mountain in the background",
      "kicker": "Jebel Barkal",
      "title": "A desert town below a mountain"
    },
    {
      "src": "https://images.unsplash.com/photo-1764685762021-35a8cc910c6b?q=80&w=1600&auto=format&fit=crop",
      "alt": "Ancient stone ruins with tall pillars",
      "kicker": "Jebel Barkal",
      "title": "Ancient ruins with pillars"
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
