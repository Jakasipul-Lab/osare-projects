import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Skeleton Coast Namibia: Shipwrecks, Fog & Desert Elephants Guide | OSARE",
  description: "Visit the Skeleton Coast in Namibia: shipwrecks, fog, desert-adapted elephants, permits, best time and how to get there from Swakopmund.",
  path: '/guides/namibia/skeleton-coast',
})

const d = {
  "name": "Skeleton Coast",
  "shortName": "Skeleton Coast",
  "intro": "The Skeleton Coast is a remote strip of desert, fog and shipwrecks on Namibia’s Atlantic shore. Skeleton Coast National Park stretches about 500 km from the Ugab River to the Kunene River, and desert-adapted elephants and lions live in the dry river valleys inland.",
  "heroImage": "https://images.unsplash.com/photo-1563985336376-568060942b80?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A desert meeting the beach on the Namibian coast",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "North-western Namibia, from the Ugab to the Kunene River"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "About 16,000 km², roughly 500 km long"
    },
    {
      "icon": "📅",
      "title": "Park established",
      "value": "1971"
    },
    {
      "icon": "🚢",
      "title": "Shipwrecks",
      "value": "Over a thousand are believed to lie along the coast"
    },
    {
      "icon": "🌫️",
      "title": "Fog",
      "value": "Cold fog often covers the coast"
    },
    {
      "icon": "🐘",
      "title": "Wildlife",
      "value": "Desert-adapted elephants and lions inland"
    },
    {
      "icon": "🎫",
      "title": "Permits",
      "value": "Required, and some parts need advance booking"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "Dry all year, cool and foggy on the coast"
    }
  ],
  "why": [
    "The Skeleton Coast is one of the wildest places in Africa. Cold fog, strong surf and a waterless desert shore have wrecked ships for centuries, and bleached bones and rusting wrecks remain.",
    "It is also a place for wildlife. Desert-adapted elephants and lions walk the dry river valleys, and seals gather on the coast.",
    "Most visitors drive the southern section with a permit or fly in to a remote camp, and it fits well between Swakopmund and Damaraland."
  ],
  "activitiesIntro": "Plan carefully, because distances are long and permits are needed.",
  "activities": [
    {
      "icon": "🚢",
      "title": "Shipwrecks",
      "text": "Visit wrecks along the shore.",
      "color": "blue"
    },
    {
      "icon": "🚗",
      "title": "Coastal drive",
      "text": "Drive the southern section with a permit.",
      "color": "amber"
    },
    {
      "icon": "🐘",
      "title": "Desert elephants",
      "text": "Join a guided drive in a river valley.",
      "color": "green"
    },
    {
      "icon": "🦭",
      "title": "Seals",
      "text": "See seal colonies on the coast.",
      "color": "blue"
    },
    {
      "icon": "🛩️",
      "title": "Scenic flights",
      "text": "Fly over the dunes and coast.",
      "color": "amber"
    },
    {
      "icon": "📷",
      "title": "Photography",
      "text": "Photograph fog, wrecks and dunes.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1563985336376-568060942b80?q=80&w=800&auto=format&fit=crop",
      "alt": "A desert meeting the beach",
      "caption": "Namibia’s desert coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1669492154797-6750000cec29?q=80&w=800&auto=format&fit=crop",
      "alt": "A large rocky beach",
      "caption": "A rocky beach in Namibia"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Wrecks, fog and desert wildlife.",
  "highlights": [
    {
      "icon": "🚢",
      "title": "Shipwrecks",
      "text": "Remains along the shore."
    },
    {
      "icon": "🌫️",
      "title": "Fog",
      "text": "Rolls in from the Atlantic."
    },
    {
      "icon": "🐘",
      "title": "Desert elephants",
      "text": "In dry river valleys."
    },
    {
      "icon": "🦁",
      "title": "Desert lions",
      "text": "Rarely seen."
    },
    {
      "icon": "🦭",
      "title": "Seals",
      "text": "On the coast."
    },
    {
      "icon": "🏜️",
      "title": "Dunes",
      "text": "Meeting the sea."
    }
  ],
  "seasonsIntro": "The coast is dry all year, with cool, foggy mornings.",
  "seasons": [
    {
      "months": "All year",
      "title": "Warm days",
      "text": "Warm, dry days, with cool nights and morning fog."
    },
    {
      "months": "May to October",
      "title": "Cooler",
      "text": "Cooler weather is comfortable for driving and flying."
    }
  ],
  "gettingIntro": "Most visitors start from Swakopmund.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "North from Swakopmund via Henties Bay. The southern section is self-drive on gravel and salt roads."
    },
    {
      "icon": "🎫",
      "title": "Permits",
      "text": "A transit permit is free at the gates. Other parts need a permit in advance from the National Parks office in Windhoek."
    },
    {
      "icon": "✈️",
      "title": "Fly-in",
      "text": "Remote camps arrange flights and guided drives."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities need a visa for Namibia. It can be applied for online in advance as a visa on arrival, or at the border. Rules changed in 2025, so check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Coast Day Trip",
      "sub": "1 day",
      "days": [
        "Drive north from Swakopmund to the wrecks and return."
      ]
    },
    {
      "title": "Coast and Damaraland",
      "sub": "4 days",
      "days": [
        "Swakopmund.",
        "Skeleton Coast.",
        "Damaraland.",
        "Depart."
      ]
    },
    {
      "title": "Skeleton Coast Fly-in",
      "sub": "5 days",
      "days": [
        "Arrive in Windhoek.",
        "Fly to the coast.",
        "Guided drives.",
        "Guided drives.",
        "Fly out."
      ]
    }
  ],
  "stayIntro": "Remote camps and lodges.",
  "stay": [
    {
      "icon": "🏕️",
      "title": "Remote camps",
      "text": "Camps inside the concessions."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges at Swakopmund and Damaraland."
    },
    {
      "icon": "⛺",
      "title": "Campsites",
      "text": "Basic coastal campsites."
    }
  ],
  "prep": [
    "Arrange permits in advance.",
    "Bring warm clothes for fog.",
    "Carry extra fuel, water and a spare tyre.",
    "Tell someone your route.",
    "Respect the park rules.",
    "Avoid driving alone at night."
  ],
  "faqs": [
    {
      "q": "Why is it called the Skeleton Coast?",
      "a": "For the wrecks and bones along its shore."
    },
    {
      "q": "Do I need a permit?",
      "a": "Yes. A transit permit is free at the gates, and other areas need an advance permit."
    },
    {
      "q": "Can I see elephants?",
      "a": "Desert-adapted elephants live in the river valleys, usually on guided trips."
    },
    {
      "q": "How long is it?",
      "a": "About 500 km."
    },
    {
      "q": "What is the weather like?",
      "a": "Warm, dry days with cool, foggy mornings."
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
      "href": "/guides/namibia/swakopmund-walvis-bay",
      "label": "Swakopmund and Walvis Bay",
      "text": "Adventure, seals and flamingos."
    },
    {
      "href": "/guides/namibia/etosha-national-park",
      "label": "Etosha National Park",
      "text": "Waterholes, black rhinos and self-drive safaris."
    },
    {
      "href": "/guides/namibia/sossusvlei-namib-naukluft",
      "label": "Sossusvlei and the Namib",
      "text": "Red dunes and Deadvlei."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1563985336376-568060942b80?q=80&w=1600&auto=format&fit=crop",
      "alt": "A desert meeting the beach on the Namibian coast",
      "caption": "Skeleton Coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1669492154797-6750000cec29?q=80&w=1600&auto=format&fit=crop",
      "alt": "A large rocky beach",
      "caption": "A rocky beach in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289093277-3bb8779449ae?q=80&w=1600&auto=format&fit=crop",
      "alt": "A desert landscape with sand dunes and dry grass",
      "caption": "Dunes in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289093030-bc33ef6d4417?q=80&w=1600&auto=format&fit=crop",
      "alt": "A dead tree in a desert landscape",
      "caption": "A dead tree in the desert"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1563985336376-568060942b80?q=80&w=900&auto=format&fit=crop",
      "alt": "A desert meeting the beach",
      "caption": "Namibia’s desert coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1669492154797-6750000cec29?q=80&w=900&auto=format&fit=crop",
      "alt": "A large rocky beach",
      "caption": "A rocky beach in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289093277-3bb8779449ae?q=80&w=900&auto=format&fit=crop",
      "alt": "A desert landscape with sand dunes and dry grass",
      "caption": "Dunes in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289093030-bc33ef6d4417?q=80&w=900&auto=format&fit=crop",
      "alt": "A dead tree in a desert landscape",
      "caption": "A dead tree in the desert"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1772289093277-3bb8779449ae?q=80&w=1600&auto=format&fit=crop",
      "alt": "A desert landscape with sand dunes and dry grass",
      "kicker": "Skeleton Coast",
      "title": "Dunes in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289093030-bc33ef6d4417?q=80&w=1600&auto=format&fit=crop",
      "alt": "A dead tree in a desert landscape",
      "kicker": "Skeleton Coast",
      "title": "A dead tree in the desert"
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
