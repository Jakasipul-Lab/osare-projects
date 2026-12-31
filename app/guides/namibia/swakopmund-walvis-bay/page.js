import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Swakopmund & Walvis Bay Namibia: Activities, Seals & Flamingos Guide | OSARE",
  description: "Visit Swakopmund and Walvis Bay in Namibia: sandboarding, boat trips, flamingos, Cape Cross seals, best time and how to get there.",
  path: '/guides/namibia/swakopmund-walvis-bay',
})

const d = {
  "name": "Swakopmund and Walvis Bay",
  "shortName": "Swakopmund",
  "intro": "Swakopmund is Namibia’s adventure capital, a cool coastal town where the Namib Desert meets the Atlantic. Nearby Walvis Bay has a lagoon full of flamingos and boat trips to see seals and dolphins, and Cape Cross has a huge seal colony.",
  "heroImage": "https://images.unsplash.com/photo-1592654366054-3edfaf6caca1?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Waves at a dock on the coast at sunset",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Namibia’s Atlantic coast"
    },
    {
      "icon": "🚗",
      "title": "Walvis Bay",
      "value": "About 30 km south of Swakopmund"
    },
    {
      "icon": "🦭",
      "title": "Cape Cross",
      "value": "About 120 km north, a large Cape fur seal colony"
    },
    {
      "icon": "🦩",
      "title": "Flamingos",
      "value": "At Walvis Bay lagoon, many in summer"
    },
    {
      "icon": "🏂",
      "title": "Activities",
      "value": "Sandboarding, quad biking, skydiving and more"
    },
    {
      "icon": "🌡️",
      "title": "Climate",
      "value": "Cool, with daytime highs of about 18 to 23°C"
    },
    {
      "icon": "🍺",
      "title": "Culture",
      "value": "German colonial buildings and bakeries"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "All year"
    }
  ],
  "why": [
    "Swakopmund is where many Namibia trips go for activities. You can try sandboarding and quad biking in the dunes in the morning, and eat fresh seafood by the sea in the evening.",
    "Walvis Bay is the base for boat trips to see seals, dolphins and flamingos, and Pelican Point has a large seal colony. Cape Cross, north of town, is a famous seal reserve.",
    "The town has a colonial past, with German-style buildings, a jetty and a lighthouse, and the cool, foggy coast is a welcome break from the desert heat."
  ],
  "activitiesIntro": "Plan two to three nights.",
  "activities": [
    {
      "icon": "🏂",
      "title": "Sandboarding",
      "text": "Slide down the dunes.",
      "color": "amber"
    },
    {
      "icon": "🏍️",
      "title": "Quad biking",
      "text": "Ride in the dunes.",
      "color": "amber"
    },
    {
      "icon": "🦭",
      "title": "Seals and dolphins",
      "text": "Take a boat trip from Walvis Bay.",
      "color": "blue"
    },
    {
      "icon": "🦩",
      "title": "Flamingos",
      "text": "See flamingos in the lagoon.",
      "color": "blue"
    },
    {
      "icon": "🪂",
      "title": "Skydiving",
      "text": "Jump over the desert and coast.",
      "color": "green"
    },
    {
      "icon": "🚙",
      "title": "Living desert tour",
      "text": "Look for small desert animals.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1592654366054-3edfaf6caca1?q=80&w=800&auto=format&fit=crop",
      "alt": "Waves crashing on a dock at sunset",
      "caption": "A dock on the coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1593870893332-a5f39aaa2541?q=80&w=800&auto=format&fit=crop",
      "alt": "A red and white lighthouse",
      "caption": "A lighthouse on the coast"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Coast, dunes and wildlife.",
  "highlights": [
    {
      "icon": "🦭",
      "title": "Cape Cross",
      "text": "A big seal colony."
    },
    {
      "icon": "🦩",
      "title": "Flamingos",
      "text": "At Walvis Bay."
    },
    {
      "icon": "🏂",
      "title": "Dunes",
      "text": "Sandboarding and quad biking."
    },
    {
      "icon": "🐬",
      "title": "Dolphins",
      "text": "On boat trips."
    },
    {
      "icon": "🏛️",
      "title": "Old town",
      "text": "German-style buildings."
    },
    {
      "icon": "🦐",
      "title": "Seafood",
      "text": "Fresh from the Atlantic."
    }
  ],
  "seasonsIntro": "The coast is cool all year, and the desert activities run most of the year.",
  "seasons": [
    {
      "months": "All year",
      "title": "Cool coast",
      "text": "Daytime highs are mild, with morning fog."
    },
    {
      "months": "November to March",
      "title": "Flamingos",
      "text": "Many flamingos gather at Walvis Bay in the summer months."
    }
  ],
  "gettingIntro": "Swakopmund is about 350 km from Windhoek.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Drive from Windhoek on a good tarred road."
    },
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Walvis Bay has an airport."
    },
    {
      "icon": "🧭",
      "title": "Tours",
      "text": "Most activities are booked locally."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities need a visa for Namibia. It can be applied for online in advance as a visa on arrival, or at the border. Rules changed in 2025, so check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Coast Break",
      "sub": "2 days",
      "days": [
        "Arrive and try sandboarding.",
        "Boat trip from Walvis Bay."
      ]
    },
    {
      "title": "Coast and Seals",
      "sub": "3 days",
      "days": [
        "Arrive.",
        "Walvis Bay boat trip and flamingos.",
        "Cape Cross and depart."
      ]
    },
    {
      "title": "Coast and Desert",
      "sub": "6 days",
      "days": [
        "Arrive in Windhoek.",
        "Drive to Swakopmund.",
        "Activities.",
        "Walvis Bay.",
        "Cape Cross.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Guesthouses, hotels and lodges.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Hotels",
      "text": "Hotels in town."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Small guesthouses."
    },
    {
      "icon": "🏖️",
      "title": "Walvis Bay",
      "text": "Stays near the lagoon."
    }
  ],
  "prep": [
    "Bring a warm jacket for the coast.",
    "Book boat trips and activities early.",
    "Carry sun cream and sunglasses.",
    "Drive carefully in fog.",
    "Try fresh oysters.",
    "Bring a camera for the seals."
  ],
  "faqs": [
    {
      "q": "What is Swakopmund known for?",
      "a": "Adventure activities, German-style architecture and a cool coastal climate."
    },
    {
      "q": "Where can I see flamingos?",
      "a": "At the Walvis Bay lagoon."
    },
    {
      "q": "Where is the seal colony?",
      "a": "At Cape Cross, about 120 km north, and Pelican Point near Walvis Bay."
    },
    {
      "q": "How far is Walvis Bay?",
      "a": "About 30 km south."
    },
    {
      "q": "Is it cold?",
      "a": "Often cool, with daytime highs around 18 to 23°C."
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
      "href": "/guides/namibia/skeleton-coast",
      "label": "Skeleton Coast",
      "text": "Shipwrecks, fog and desert wilderness."
    },
    {
      "href": "/guides/namibia/sossusvlei-namib-naukluft",
      "label": "Sossusvlei and the Namib",
      "text": "Red dunes and Deadvlei."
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
      "src": "https://images.unsplash.com/photo-1592654366054-3edfaf6caca1?q=80&w=1600&auto=format&fit=crop",
      "alt": "Waves at a dock on the coast at sunset",
      "caption": "Swakopmund and Walvis Bay"
    },
    {
      "src": "https://images.unsplash.com/photo-1593870893332-a5f39aaa2541?q=80&w=1600&auto=format&fit=crop",
      "alt": "A red and white lighthouse",
      "caption": "A lighthouse on the coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1594137833275-ff977562796a?q=80&w=1600&auto=format&fit=crop",
      "alt": "Water near city buildings at sunset",
      "caption": "A coastal town at sunset"
    },
    {
      "src": "https://images.unsplash.com/photo-1652439310454-a50203f01d8f?q=80&w=1600&auto=format&fit=crop",
      "alt": "A desert landscape with sand dunes",
      "caption": "Dunes near the coast"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1592654366054-3edfaf6caca1?q=80&w=900&auto=format&fit=crop",
      "alt": "Waves crashing on a dock at sunset",
      "caption": "A dock on the coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1593870893332-a5f39aaa2541?q=80&w=900&auto=format&fit=crop",
      "alt": "A red and white lighthouse",
      "caption": "A lighthouse on the coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1594137833275-ff977562796a?q=80&w=900&auto=format&fit=crop",
      "alt": "Water near city buildings at sunset",
      "caption": "A coastal town at sunset"
    },
    {
      "src": "https://images.unsplash.com/photo-1652439310454-a50203f01d8f?q=80&w=900&auto=format&fit=crop",
      "alt": "A desert landscape with sand dunes",
      "caption": "Dunes near the coast"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1594137833275-ff977562796a?q=80&w=1600&auto=format&fit=crop",
      "alt": "Water near city buildings at sunset",
      "kicker": "Swakopmund",
      "title": "A coastal town at sunset"
    },
    {
      "src": "https://images.unsplash.com/photo-1652439310454-a50203f01d8f?q=80&w=1600&auto=format&fit=crop",
      "alt": "A desert landscape with sand dunes",
      "kicker": "Swakopmund",
      "title": "Dunes near the coast"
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
