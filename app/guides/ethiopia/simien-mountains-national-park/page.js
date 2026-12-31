import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Simien Mountains National Park Ethiopia: Trekking & Gelada Guide | OSARE",
  description: "Visit the Simien Mountains in Ethiopia: trekking, gelada monkeys, walia ibex, Ras Dashen, best time and how to get there from Gondar.",
  path: '/guides/ethiopia/simien-mountains-national-park',
})

const d = {
  "name": "Simien Mountains National Park",
  "shortName": "Simien Mountains",
  "intro": "The Simien Mountains in northern Ethiopia are often called the roof of Africa. Dramatic escarpments, deep gorges and rock spires make this Ethiopia’s best trekking area, and it is home to gelada monkeys, walia ibex and the highest peak in the country, Ras Dashen.",
  "heroImage": "https://images.unsplash.com/photo-1572888195250-3037a59d3578?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "An aerial view of a mountain landscape in Ethiopia",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Amhara Region, about 100 km north of Gondar"
    },
    {
      "icon": "🏔️",
      "title": "Ras Dashen",
      "value": "About 4,550 m, Ethiopia’s highest peak"
    },
    {
      "icon": "🏛️",
      "title": "Status",
      "value": "UNESCO World Heritage Site"
    },
    {
      "icon": "📅",
      "title": "Park since",
      "value": "1969"
    },
    {
      "icon": "🐒",
      "title": "Gelada",
      "value": "Large troops that graze on the cliff tops"
    },
    {
      "icon": "🐐",
      "title": "Walia ibex",
      "value": "A wild goat found nowhere else"
    },
    {
      "icon": "🚶",
      "title": "Gateway",
      "value": "Debark"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "October to April"
    }
  ],
  "why": [
    "The scenery is spectacular: sheer cliffs, deep valleys and lone rock spires, with giant lobelia plants on the plateau.",
    "It is one of the best places to see gelada monkeys. Troops of hundreds graze on the grass near the edge.",
    "The park has people living inside it, so you walk past farms and villages, which adds another layer to a trek."
  ],
  "activitiesIntro": "Plan between two and ten days.",
  "activities": [
    {
      "icon": "🥾",
      "title": "Multi-day trek",
      "text": "Hike from camp to camp along the escarpment.",
      "color": "green"
    },
    {
      "icon": "🐒",
      "title": "Gelada watching",
      "text": "Sit near the grazing troops.",
      "color": "amber"
    },
    {
      "icon": "🐐",
      "title": "Walia ibex",
      "text": "Look for the rare mountain goat.",
      "color": "amber"
    },
    {
      "icon": "🌅",
      "title": "Sunrise viewpoints",
      "text": "Watch the light on the cliffs.",
      "color": "blue"
    },
    {
      "icon": "🏔️",
      "title": "Ras Dashen",
      "text": "Climb Ethiopia’s highest peak.",
      "color": "green"
    },
    {
      "icon": "📷",
      "title": "Photography",
      "text": "Photograph the spires and lobelia.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Cliffs, monkeys and mountain views.",
  "highlights": [
    {
      "icon": "🐒",
      "title": "Gelada monkeys",
      "text": "Large grazing troops."
    },
    {
      "icon": "🐐",
      "title": "Walia ibex",
      "text": "A rare endemic."
    },
    {
      "icon": "🏔️",
      "title": "Ras Dashen",
      "text": "The highest peak."
    },
    {
      "icon": "🌿",
      "title": "Giant lobelia",
      "text": "On the plateau."
    },
    {
      "icon": "💦",
      "title": "Waterfalls",
      "text": "After the rains."
    },
    {
      "icon": "🏘️",
      "title": "Highland villages",
      "text": "Inside the park."
    }
  ],
  "seasonsIntro": "October to April is the best time to trek.",
  "seasons": [
    {
      "months": "September to December",
      "title": "Green scenery",
      "text": "The landscape is at its best after the rains."
    },
    {
      "months": "October to April",
      "title": "Dry season",
      "text": "Best for trekking, with clear skies."
    },
    {
      "months": "June to September",
      "title": "Rainy season",
      "text": "Slippery trails and cloud over the views."
    }
  ],
  "gettingIntro": "Debark is the gateway to the park.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "About 100 km from Gondar to Debark, where you register at park headquarters."
    },
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly to Gondar, then drive."
    },
    {
      "icon": "🧭",
      "title": "Guides",
      "text": "A guide and scout are required for treks."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most visitors need an approved e-visa before they travel, applied for on the official Ethiopian e-visa portal, for 30 or 90 days. Visa on arrival is only for certain nationalities. Your passport should be valid for at least six months. Rules can change, so check before you book."
    }
  ],
  "itineraries": [
    {
      "title": "Simien Day Trip",
      "sub": "1 day",
      "days": [
        "Drive from Gondar, see the gelada and viewpoints, and return."
      ]
    },
    {
      "title": "Simien Trek",
      "sub": "3 days",
      "days": [
        "Drive to Debark and walk to camp.",
        "Trek along the escarpment.",
        "Final walk and return."
      ]
    },
    {
      "title": "Simien and Lalibela",
      "sub": "9 days",
      "days": [
        "Arrive in Addis Ababa.",
        "Fly to Gondar.",
        "Debark.",
        "Trek.",
        "Trek.",
        "Return to Gondar.",
        "Fly to Lalibela.",
        "Lalibela.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Lodges and camps in and near the park.",
  "stay": [
    {
      "icon": "🌿",
      "title": "Park lodges",
      "text": "On the plateau."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "On trekking routes."
    },
    {
      "icon": "🏨",
      "title": "Gondar hotels",
      "text": "Before and after."
    }
  ],
  "prep": [
    "Allow a day to adjust to altitude.",
    "Bring warm layers, because nights are cold.",
    "Carry a rain jacket.",
    "Wear sturdy boots.",
    "Book a guide and scout through an operator.",
    "Carry enough cash for park fees."
  ],
  "faqs": [
    {
      "q": "How high is Ras Dashen?",
      "a": "About 4,550 m."
    },
    {
      "q": "Where do I start?",
      "a": "At Debark, near the park headquarters."
    },
    {
      "q": "When is the best time to go?",
      "a": "October to April."
    },
    {
      "q": "Can I see wildlife?",
      "a": "Yes, gelada monkeys and walia ibex."
    },
    {
      "q": "Do I need a guide?",
      "a": "Yes, for trekking."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/ethiopia",
      "label": "Ethiopia Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/ethiopia/lake-tana-bahir-dar",
      "label": "Lake Tana and Bahir Dar",
      "text": "Island monasteries and the Blue Nile Falls."
    },
    {
      "href": "/guides/ethiopia/lalibela",
      "label": "Lalibela",
      "text": "Eleven churches carved from rock."
    },
    {
      "href": "/guides/ethiopia/aksum",
      "label": "Aksum",
      "text": "Ancient obelisks and a holy city."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1572888195250-3037a59d3578?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a mountain landscape in Ethiopia",
      "caption": "Simien Mountains National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1580320209809-a0c51e645872?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green and brown mountains under a blue sky",
      "caption": "Highlands in northern Ethiopia"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1572888195250-3037a59d3578?q=80&w=900&auto=format&fit=crop",
      "alt": "An aerial view of a mountain landscape in Ethiopia",
      "caption": "Mountain landscape in Ethiopia"
    },
    {
      "src": "https://images.unsplash.com/photo-1580320209809-a0c51e645872?q=80&w=900&auto=format&fit=crop",
      "alt": "Green and brown mountains under a blue sky",
      "caption": "Highlands in northern Ethiopia"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1572888195250-3037a59d3578?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a mountain landscape in Ethiopia",
      "kicker": "Simien Mountains",
      "title": "Mountain landscape in Ethiopia"
    },
    {
      "src": "https://images.unsplash.com/photo-1580320209809-a0c51e645872?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green and brown mountains under a blue sky",
      "kicker": "Simien Mountains",
      "title": "Highlands in northern Ethiopia"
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
              href="/guides/ethiopia"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Ethiopia Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Ethiopia Destination Guide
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
          <GuideTripCta country="Ethiopia" links={d.links} />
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
              href="/guides/ethiopia"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Ethiopia Travel Guide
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
            href="/guides/ethiopia"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Ethiopia Travel Guide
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
