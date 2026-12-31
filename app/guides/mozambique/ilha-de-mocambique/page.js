import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Ilha de Mo\u00e7ambique: UNESCO Island, Fort & Old Town Travel Guide | OSARE",
  description: "Visit Ilha de Mo\u00e7ambique, the UNESCO island in northern Mozambique: Fort S\u00e3o Sebasti\u00e3o, the 1522 chapel, the old town, best time and how to get there.",
  path: '/guides/mozambique/ilha-de-mocambique',
})

const d = {
  "name": "Ilha de Moçambique",
  "shortName": "Ilha de Moçambique",
  "intro": "Ilha de Moçambique, the Island of Mozambique, is a small coral island on the northern coast that was a major Indian Ocean trading port and the capital of Portuguese East Africa. A UNESCO World Heritage site since 1991, it has forts, churches, a mosque and old streets of coral stone and macuti-roofed houses.",
  "heroImage": "https://images.unsplash.com/photo-1757421392145-11edc7759684?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A white church with two bell towers in Mozambique",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Off the coast of Nampula Province, linked to the mainland by a bridge"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "World Heritage site since 1991"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "About 3 km long"
    },
    {
      "icon": "🏰",
      "title": "Fort",
      "value": "Fort São Sebastião, the oldest complete fort in sub-Saharan Africa"
    },
    {
      "icon": "⛪",
      "title": "Chapel",
      "value": "Nossa Senhora de Baluarte, built in 1522"
    },
    {
      "icon": "📅",
      "title": "History",
      "value": "Capital of Portuguese East Africa from 1507 to 1898"
    },
    {
      "icon": "✈️",
      "title": "Access",
      "value": "Fly to Nampula and drive about 2 hours"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "July to September"
    }
  ],
  "why": [
    "The island has been a meeting place of cultures for centuries. Arab and Swahili traders used it from the 10th century, Vasco da Gama landed in 1498, and the Portuguese made it their capital in East Africa.",
    "The old stone town has palaces, churches, a mosque, a Hindu temple and the fort at the northern tip. The other side of the island, Macuti Town, has the traditional houses and a lively local life.",
    "It is a place to walk slowly, take photos, visit the fort and chapel, and look at the sea from the old quays."
  ],
  "activitiesIntro": "Plan two to three nights to absorb the island.",
  "activities": [
    {
      "icon": "🏰",
      "title": "Fort São Sebastião",
      "text": "Walk the walls and look over the sea.",
      "color": "amber"
    },
    {
      "icon": "⛪",
      "title": "Chapel of Baluarte",
      "text": "Visit the chapel dating to 1522.",
      "color": "amber"
    },
    {
      "icon": "🚶",
      "title": "Walk the old town",
      "text": "Explore Stone Town and Macuti Town on foot.",
      "color": "green"
    },
    {
      "icon": "🏛️",
      "title": "Museums",
      "text": "Visit the maritime and sacred art museums.",
      "color": "blue"
    },
    {
      "icon": "⛵",
      "title": "Dhow trip",
      "text": "Sail around the bay on a dhow.",
      "color": "blue"
    },
    {
      "icon": "🏖️",
      "title": "Beaches",
      "text": "Swim and snorkel off nearby beaches.",
      "color": "green"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Forts, churches and the old town.",
  "highlights": [
    {
      "icon": "🏰",
      "title": "Fort São Sebastião",
      "text": "Built in the 16th century."
    },
    {
      "icon": "⛪",
      "title": "Chapel of Baluarte",
      "text": "Dating to 1522."
    },
    {
      "icon": "🕌",
      "title": "Old mosque",
      "text": "Reflecting the Swahili past."
    },
    {
      "icon": "🏘️",
      "title": "Macuti Town",
      "text": "Traditional thatched houses."
    },
    {
      "icon": "🌉",
      "title": "The bridge",
      "text": "A long bridge to the mainland."
    },
    {
      "icon": "🌅",
      "title": "Sunsets",
      "text": "Over the bay."
    }
  ],
  "seasonsIntro": "July to September gives the most comfortable weather for walking.",
  "seasons": [
    {
      "months": "July to September",
      "title": "Most comfortable",
      "text": "Dry, sunny and cooler, the best weather for walking the old town and visiting the fort."
    },
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "Little rain, clear skies and calm seas for dhow trips and beach days."
    },
    {
      "months": "November to April",
      "title": "Hot and wet",
      "text": "Hot, humid and rainy, with fewer visitors and lower prices. Walking in the midday heat is tiring."
    }
  ],
  "gettingIntro": "Fly to Nampula, then drive.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Nampula has flights from Maputo and Johannesburg."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "About 2 hours from Nampula to the island by road."
    },
    {
      "icon": "🌉",
      "title": "On the island",
      "text": "Walk or take a local taxi."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities need an e-visa or an electronic travel authorisation (eTA). Apply only on the official portal at evisa.gov.mz and check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Island Day Visit",
      "sub": "1 day",
      "days": [
        "Drive from Nampula, walk the old town, fort and chapel, and return."
      ]
    },
    {
      "title": "Island Stay",
      "sub": "3 days",
      "days": [
        "Arrive and explore the old town.",
        "Fort, museums and a dhow trip.",
        "Beach and depart."
      ]
    },
    {
      "title": "North Coast",
      "sub": "7 days",
      "days": [
        "Arrive in Nampula.",
        "Ilha de Moçambique.",
        "Ilha de Moçambique.",
        "Drive to Pemba.",
        "Fly to Ibo.",
        "Ibo.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Guesthouses and small hotels are in the old town.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Old town hotels",
      "text": "Restored buildings in Stone Town."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Simple, good-value rooms."
    },
    {
      "icon": "🏖️",
      "title": "Beach lodges",
      "text": "Lodges on the mainland coast."
    }
  ],
  "prep": [
    "Wear comfortable walking shoes.",
    "Bring a hat and sun cream.",
    "Carry cash in meticais.",
    "Ask before photographing people.",
    "Book early for July to September.",
    "Learn a few words of Portuguese."
  ],
  "faqs": [
    {
      "q": "Why is Ilha de Moçambique special?",
      "a": "It is a UNESCO World Heritage site with forts, churches and centuries of Indian Ocean history."
    },
    {
      "q": "Is it a beach destination?",
      "a": "Not mainly, though there are beaches nearby."
    },
    {
      "q": "How do I get there?",
      "a": "Fly to Nampula and drive about 2 hours."
    },
    {
      "q": "How long should I stay?",
      "a": "Two to three nights."
    },
    {
      "q": "When should I go?",
      "a": "July to September."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on travel routes, roads and flights before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/mozambique",
      "label": "Mozambique Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/mozambique/quirimbas-archipelago",
      "label": "Quirimbas Archipelago",
      "text": "Remote islands and Ibo’s old town."
    },
    {
      "href": "/guides/mozambique/gorongosa-national-park",
      "label": "Gorongosa National Park",
      "text": "One of Africa’s great wildlife recovery stories."
    },
    {
      "href": "/guides/mozambique/bazaruto-archipelago",
      "label": "Bazaruto Archipelago",
      "text": "Five islands, reefs and dugongs."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1757421392145-11edc7759684?q=80&w=1600&auto=format&fit=crop",
      "alt": "A white church with two bell towers in Mozambique",
      "caption": "Ilha de Moçambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1761205930684-d8de865e6886?q=80&w=1600&auto=format&fit=crop",
      "alt": "People walking on a sandy beach",
      "caption": "A beach in northern Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1706788477561-aebc58c132a4?q=80&w=1600&auto=format&fit=crop",
      "alt": "Boats on the water",
      "caption": "Boats off the Mozambique coast"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1757421392145-11edc7759684?q=80&w=900&auto=format&fit=crop",
      "alt": "A white church with two bell towers",
      "caption": "A white church in Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1761205930684-d8de865e6886?q=80&w=900&auto=format&fit=crop",
      "alt": "People walking on a sandy beach",
      "caption": "A beach in northern Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1706788477561-aebc58c132a4?q=80&w=900&auto=format&fit=crop",
      "alt": "Boats on the water",
      "caption": "Boats off the Mozambique coast"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1757421392145-11edc7759684?q=80&w=1600&auto=format&fit=crop",
      "alt": "A white church with two bell towers",
      "kicker": "Ilha de Moçambique",
      "title": "A white church in Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1761205930684-d8de865e6886?q=80&w=1600&auto=format&fit=crop",
      "alt": "People walking on a sandy beach",
      "kicker": "Ilha de Moçambique",
      "title": "A beach in northern Mozambique"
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
              href="/guides/mozambique"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Mozambique Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Mozambique Destination Guide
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
          <GuideTripCta country="Mozambique" links={d.links} />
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
              href="/guides/mozambique"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Mozambique Travel Guide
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
            href="/guides/mozambique"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Mozambique Travel Guide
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
