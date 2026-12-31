import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Fish River Canyon Namibia: Viewpoints, Hiking Trail & Ai-Ais Guide | OSARE",
  description: "Visit Fish River Canyon in southern Namibia: viewpoints, the five-day hiking trail, Ai-Ais hot springs, best time and how to get there.",
  path: '/guides/namibia/fish-river-canyon',
})

const d = {
  "name": "Fish River Canyon",
  "shortName": "Fish River Canyon",
  "intro": "Fish River Canyon in southern Namibia is about 160 km long, up to 27 km wide and nearly 550 m deep, and is often called the largest canyon in Africa. A five-day hiking trail runs along the river bed to the hot springs at Ai-Ais.",
  "heroImage": "https://images.unsplash.com/photo-1545200381-89c298dea43d?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Trees and mountains under a blue sky in Namibia",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Southern Namibia, in the Ai-Ais/Richtersveld Transfrontier Park"
    },
    {
      "icon": "📏",
      "title": "Length",
      "value": "About 160 km"
    },
    {
      "icon": "↔️",
      "title": "Width",
      "value": "Up to about 27 km"
    },
    {
      "icon": "⬇️",
      "title": "Depth",
      "value": "Up to about 550 m"
    },
    {
      "icon": "🥾",
      "title": "Hiking trail",
      "value": "Roughly 85 to 90 km, about five days"
    },
    {
      "icon": "📅",
      "title": "Trail season",
      "value": "Open about May to mid-September"
    },
    {
      "icon": "♨️",
      "title": "Ai-Ais",
      "value": "Hot springs at the end of the trail"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to September"
    }
  ],
  "why": [
    "The canyon is one of Namibia’s great sights. From the main viewpoint at Hobas you look into a huge ravine with the Fish River winding through it.",
    "The Fish River Hiking Trail is one of the best-known multi-day hikes in southern Africa, and ends at the Ai-Ais hot springs.",
    "Most visitors just come for the viewpoints, sunset and stargazing, and combine it with Sossusvlei or the road to the coast."
  ],
  "activitiesIntro": "Plan one night for the viewpoints, or five days for the hike.",
  "activities": [
    {
      "icon": "👀",
      "title": "Viewpoints",
      "text": "See the canyon from Hobas and the hikers’ viewpoint.",
      "color": "amber"
    },
    {
      "icon": "🥾",
      "title": "Fish River Trail",
      "text": "Hike the five-day trail with a permit.",
      "color": "green"
    },
    {
      "icon": "♨️",
      "title": "Ai-Ais hot springs",
      "text": "Soak after a hike.",
      "color": "blue"
    },
    {
      "icon": "🌅",
      "title": "Sunset",
      "text": "Watch the canyon change colour.",
      "color": "amber"
    },
    {
      "icon": "🌌",
      "title": "Stargazing",
      "text": "See the dark sky.",
      "color": "blue"
    },
    {
      "icon": "🚗",
      "title": "Scenic drive",
      "text": "Drive the gravel roads nearby.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1545200381-89c298dea43d?q=80&w=800&auto=format&fit=crop",
      "alt": "Trees and mountains under a blue sky",
      "caption": "A Namibian landscape"
    },
    {
      "src": "https://images.unsplash.com/photo-1587321174565-73cffc72e10a?q=80&w=800&auto=format&fit=crop",
      "alt": "A leafless tree at sunset",
      "caption": "A tree at sunset in Namibia"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A huge canyon and hot springs.",
  "highlights": [
    {
      "icon": "👀",
      "title": "Hobas viewpoint",
      "text": "The main viewpoint."
    },
    {
      "icon": "🥾",
      "title": "Hiking trail",
      "text": "A five-day route."
    },
    {
      "icon": "♨️",
      "title": "Ai-Ais",
      "text": "Hot springs and spa."
    },
    {
      "icon": "🌅",
      "title": "Sunset",
      "text": "Over the canyon."
    },
    {
      "icon": "🌌",
      "title": "Night sky",
      "text": "Very dark and clear."
    },
    {
      "icon": "🪨",
      "title": "Rock layers",
      "text": "Ancient geology."
    }
  ],
  "seasonsIntro": "Visit in the cooler months. The hiking trail is only open in the cooler season.",
  "seasons": [
    {
      "months": "May to September",
      "title": "Cool season",
      "text": "The best time for hiking and viewing. The trail is open to a limited number of hikers per day."
    },
    {
      "months": "October to April",
      "title": "Hot season",
      "text": "Very hot. The hiking trail is closed."
    }
  ],
  "gettingIntro": "The canyon is in the far south.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Drive from Windhoek or Keetmanshoop, mostly on gravel roads near the canyon."
    },
    {
      "icon": "🚪",
      "title": "Hobas",
      "text": "The main viewpoint and start of the hiking trail."
    },
    {
      "icon": "🚌",
      "title": "Shuttle",
      "text": "A shuttle runs between Ai-Ais and Hobas."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities need a visa for Namibia. It can be applied for online in advance as a visa on arrival, or at the border. Rules changed in 2025, so check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Canyon Visit",
      "sub": "1 night",
      "days": [
        "Arrive for the viewpoints and sunset.",
        "Sunrise and depart."
      ]
    },
    {
      "title": "Canyon and Dunes",
      "sub": "5 days",
      "days": [
        "Arrive in Windhoek.",
        "Drive south to the canyon.",
        "Canyon.",
        "Drive to Sossusvlei.",
        "Depart."
      ]
    },
    {
      "title": "Fish River Hike",
      "sub": "7 days",
      "days": [
        "Arrive and prepare.",
        "Start the trail.",
        "Trail.",
        "Trail.",
        "Trail.",
        "Ai-Ais.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Camps and lodges near the canyon.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges near the canyon."
    },
    {
      "icon": "⛺",
      "title": "Campsites",
      "text": "Camping at Hobas."
    },
    {
      "icon": "♨️",
      "title": "Ai-Ais resort",
      "text": "At the southern end."
    }
  ],
  "prep": [
    "Book the hiking trail well in advance.",
    "Bring plenty of water and sun protection.",
    "Carry a hat and sturdy boots.",
    "Be fit before attempting the hike.",
    "Avoid the hot season.",
    "Bring warm layers for nights."
  ],
  "faqs": [
    {
      "q": "How big is Fish River Canyon?",
      "a": "About 160 km long, up to 27 km wide and about 550 m deep."
    },
    {
      "q": "Is it the largest canyon in Africa?",
      "a": "It is often described that way, though measurements are contested."
    },
    {
      "q": "Can I hike it?",
      "a": "Yes, on the five-day trail, usually from May to mid-September with a limited daily number."
    },
    {
      "q": "When is the best time to go?",
      "a": "May to September."
    },
    {
      "q": "Where does the trail end?",
      "a": "At the Ai-Ais hot springs."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/namibia",
      "label": "Namibia Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/namibia/sossusvlei-namib-naukluft",
      "label": "Sossusvlei and the Namib",
      "text": "Red dunes and Deadvlei."
    },
    {
      "href": "/guides/namibia/swakopmund-walvis-bay",
      "label": "Swakopmund and Walvis Bay",
      "text": "Adventure, seals and flamingos."
    },
    {
      "href": "/guides/namibia/etosha-national-park",
      "label": "Etosha National Park",
      "text": "Waterholes, black rhinos and self-drive safaris."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1545200381-89c298dea43d?q=80&w=1600&auto=format&fit=crop",
      "alt": "Trees and mountains under a blue sky in Namibia",
      "caption": "Fish River Canyon"
    },
    {
      "src": "https://images.unsplash.com/photo-1587321174565-73cffc72e10a?q=80&w=1600&auto=format&fit=crop",
      "alt": "A leafless tree at sunset",
      "caption": "A tree at sunset in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1506710507565-203b9f24669b?q=80&w=1600&auto=format&fit=crop",
      "alt": "An antelope on sand",
      "caption": "An antelope in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1497598315776-c2e30b55e4c5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A deer in the desert",
      "caption": "Wildlife in the desert"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1545200381-89c298dea43d?q=80&w=900&auto=format&fit=crop",
      "alt": "Trees and mountains under a blue sky",
      "caption": "A Namibian landscape"
    },
    {
      "src": "https://images.unsplash.com/photo-1587321174565-73cffc72e10a?q=80&w=900&auto=format&fit=crop",
      "alt": "A leafless tree at sunset",
      "caption": "A tree at sunset in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1506710507565-203b9f24669b?q=80&w=900&auto=format&fit=crop",
      "alt": "An antelope on sand",
      "caption": "An antelope in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1497598315776-c2e30b55e4c5?q=80&w=900&auto=format&fit=crop",
      "alt": "A deer in the desert",
      "caption": "Wildlife in the desert"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1506710507565-203b9f24669b?q=80&w=1600&auto=format&fit=crop",
      "alt": "An antelope on sand",
      "kicker": "Fish River Canyon",
      "title": "An antelope in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1497598315776-c2e30b55e4c5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A deer in the desert",
      "kicker": "Fish River Canyon",
      "title": "Wildlife in the desert"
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
              href="/guides/namibia"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Namibia Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Namibia Destination Guide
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
          <GuideTripCta country="Namibia" links={d.links} />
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
              href="/guides/namibia"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Namibia Travel Guide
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
            href="/guides/namibia"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Namibia Travel Guide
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
