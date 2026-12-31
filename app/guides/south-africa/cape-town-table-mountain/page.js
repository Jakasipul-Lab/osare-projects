import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Cape Town & Table Mountain: Cable Car, Penguins & Cape Point Guide | OSARE",
  description: "Visit Cape Town and Table Mountain: the cable car, Boulders Beach penguins, Cape Point, Robben Island, best time and how to get there.",
  path: '/guides/south-africa/cape-town-table-mountain',
})

const d = {
  "name": "Cape Town and Table Mountain",
  "shortName": "Cape Town",
  "intro": "Cape Town sits beneath flat-topped Table Mountain, between the Atlantic Ocean and the Cape Peninsula. You can ride the cable car to the top, meet penguins at Boulders Beach, drive to Cape Point and visit Robben Island, all within a day’s reach.",
  "heroImage": "https://images.unsplash.com/photo-1740409894797-01a1c6ceeb2a?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Waves on a beach with Table Mountain and Lion’s Head in the distance",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "South-western tip of South Africa"
    },
    {
      "icon": "⛰️",
      "title": "Table Mountain",
      "value": "Reached by cable car, in service since 1929, or on foot"
    },
    {
      "icon": "🐧",
      "title": "Boulders Beach",
      "value": "A colony of African penguins near Simon’s Town"
    },
    {
      "icon": "🌊",
      "title": "Cape Point",
      "value": "About 60 km south-west of the city"
    },
    {
      "icon": "🏝️",
      "title": "Robben Island",
      "value": "Where Nelson Mandela spent 18 of his 27 years in prison"
    },
    {
      "icon": "🌿",
      "title": "Kirstenbosch",
      "value": "A botanical garden on the mountain slopes"
    },
    {
      "icon": "🍷",
      "title": "Winelands",
      "value": "About an hour away"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "September to April"
    }
  ],
  "why": [
    "Cape Town is one of the most beautiful cities in the world. Table Mountain rises right behind the centre, and you can reach the top by cable car or by hiking, with views over the city, Robben Island and the ocean.",
    "Around the city there is a lot to see: penguins at Boulders Beach, the dramatic coast of Cape Point, the colourful houses of Bo-Kaap and the V&A Waterfront.",
    "It is also the best base for wine tours to Constantia, Stellenbosch and Franschhoek, and for the Garden Route."
  ],
  "activitiesIntro": "Plan at least three nights.",
  "activities": [
    {
      "icon": "🚠",
      "title": "Table Mountain",
      "text": "Take the cable car or hike up.",
      "color": "amber"
    },
    {
      "icon": "🐧",
      "title": "Penguins",
      "text": "Visit Boulders Beach.",
      "color": "blue"
    },
    {
      "icon": "🌊",
      "title": "Cape Point",
      "text": "Drive the peninsula to Cape Point.",
      "color": "green"
    },
    {
      "icon": "🏝️",
      "title": "Robben Island",
      "text": "Take the ferry and tour the prison.",
      "color": "amber"
    },
    {
      "icon": "🌿",
      "title": "Kirstenbosch",
      "text": "Walk in the botanical gardens.",
      "color": "green"
    },
    {
      "icon": "🛍️",
      "title": "V&A Waterfront",
      "text": "Eat, shop and watch the harbour.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Mountain, sea and history.",
  "highlights": [
    {
      "icon": "⛰️",
      "title": "Table Mountain",
      "text": "The city’s landmark."
    },
    {
      "icon": "🐧",
      "title": "African penguins",
      "text": "At Boulders Beach."
    },
    {
      "icon": "🌊",
      "title": "Cape Point",
      "text": "Cliffs and views."
    },
    {
      "icon": "🏝️",
      "title": "Robben Island",
      "text": "A UNESCO site."
    },
    {
      "icon": "🎨",
      "title": "Bo-Kaap",
      "text": "Colourful houses."
    },
    {
      "icon": "🌿",
      "title": "Kirstenbosch",
      "text": "Gardens on the slopes."
    }
  ],
  "seasonsIntro": "Warm weather and long days run from September to April.",
  "seasons": [
    {
      "months": "September to April",
      "title": "Warm season",
      "text": "The best time for beaches and hiking. December and January are busiest."
    },
    {
      "months": "May to August",
      "title": "Winter",
      "text": "Cooler and wetter, with fewer visitors and some clear days."
    },
    {
      "months": "Year round",
      "title": "Cloud",
      "text": "Table Mountain is often covered by a “tablecloth” of cloud."
    }
  ],
  "gettingIntro": "Cape Town has its own international airport.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly into Cape Town International."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Hire a car for Cape Point and the Winelands."
    },
    {
      "icon": "🚠",
      "title": "Cableway",
      "text": "The cable car runs most days, depending on wind."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities, including most of Europe, the UK and the US, can visit visa-free for up to 90 days. Others need a visa or the online ETA. Rules are changing in 2026, so check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Cape Town Weekend",
      "sub": "3 days",
      "days": [
        "Table Mountain and the Waterfront.",
        "Cape Point and Boulders Beach.",
        "Winelands and depart."
      ]
    },
    {
      "title": "Cape Town and Coast",
      "sub": "5 days",
      "days": [
        "Arrive.",
        "Table Mountain.",
        "Cape Point and penguins.",
        "Robben Island.",
        "Winelands and depart."
      ]
    },
    {
      "title": "Cape Town and Garden Route",
      "sub": "9 days",
      "days": [
        "Arrive.",
        "Table Mountain.",
        "Cape Point.",
        "Winelands.",
        "Hermanus.",
        "Knysna.",
        "Knysna.",
        "Tsitsikamma.",
        "Depart from Port Elizabeth."
      ]
    }
  ],
  "stayIntro": "Hotels and guesthouses across the city.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "In the City Bowl and Waterfront."
    },
    {
      "icon": "🏖️",
      "title": "Beach stays",
      "text": "Camps Bay and Clifton."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "In neighbourhoods like Gardens."
    }
  ],
  "prep": [
    "Book Robben Island and Table Mountain tickets ahead.",
    "Bring a windproof jacket.",
    "Check cable car status for wind.",
    "Carry sun cream.",
    "Respect the penguins and keep your distance.",
    "Hire a car for the peninsula."
  ],
  "faqs": [
    {
      "q": "How do I get up Table Mountain?",
      "a": "By cable car or on foot."
    },
    {
      "q": "When is the best time to visit Cape Town?",
      "a": "September to April."
    },
    {
      "q": "Can I see penguins?",
      "a": "Yes, at Boulders Beach near Simon’s Town."
    },
    {
      "q": "How far is Cape Point?",
      "a": "About 60 km south-west of the city."
    },
    {
      "q": "How long do I need?",
      "a": "Three to five days covers the main sights."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/south-africa",
      "label": "South Africa Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/south-africa/cape-winelands",
      "label": "Cape Winelands",
      "text": "Stellenbosch, Franschhoek and Paarl."
    },
    {
      "href": "/guides/south-africa/garden-route",
      "label": "The Garden Route",
      "text": "Lagoons, forests and beaches."
    },
    {
      "href": "/guides/south-africa/kruger-national-park",
      "label": "Kruger National Park",
      "text": "Self-drive Big Five safaris."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1740409894797-01a1c6ceeb2a?q=80&w=1600&auto=format&fit=crop",
      "alt": "Waves on a beach with Table Mountain and Lion’s Head in the distance",
      "caption": "Cape Town and Table Mountain"
    },
    {
      "src": "https://images.unsplash.com/photo-1672631604216-3a7d96d454bf?q=80&w=1600&auto=format&fit=crop",
      "alt": "A view of the mountains from a high point",
      "caption": "Table Mountain, Cape Town"
    },
    {
      "src": "https://images.unsplash.com/photo-1640785734761-24a03a2d1dbc?q=80&w=1600&auto=format&fit=crop",
      "alt": "A view of a mountain range and coast from a hill",
      "caption": "The Cape coast"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1740409894797-01a1c6ceeb2a?q=80&w=900&auto=format&fit=crop",
      "alt": "A beach with waves and Table Mountain in the distance",
      "caption": "Table Mountain and Lion’s Head"
    },
    {
      "src": "https://images.unsplash.com/photo-1672631604216-3a7d96d454bf?q=80&w=900&auto=format&fit=crop",
      "alt": "A view of the mountains from a high point",
      "caption": "Table Mountain, Cape Town"
    },
    {
      "src": "https://images.unsplash.com/photo-1640785734761-24a03a2d1dbc?q=80&w=900&auto=format&fit=crop",
      "alt": "A view of a mountain range and coast from a hill",
      "caption": "The Cape coast"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1740409894797-01a1c6ceeb2a?q=80&w=1600&auto=format&fit=crop",
      "alt": "A beach with waves and Table Mountain in the distance",
      "kicker": "Cape Town",
      "title": "Table Mountain and Lion’s Head"
    },
    {
      "src": "https://images.unsplash.com/photo-1672631604216-3a7d96d454bf?q=80&w=1600&auto=format&fit=crop",
      "alt": "A view of the mountains from a high point",
      "kicker": "Cape Town",
      "title": "Table Mountain, Cape Town"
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
              href="/guides/south-africa"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← South Africa Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              South Africa Destination Guide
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
          <GuideTripCta country="South Africa" links={d.links} />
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
              href="/guides/south-africa"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              South Africa Travel Guide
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
            href="/guides/south-africa"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to South Africa Travel Guide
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
