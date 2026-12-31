import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Tundavala Gap and Lubango Angola: Serra da Leba Travel Guide | OSARE",
  description: "Visit Tundavala Gap and Lubango in Angola: the great escarpment, Serra da Leba hairpin road, Christ the King statue, best time and how to get there.",
  path: '/guides/angola/tundavala-lubango',
})

const d = {
  "name": "Tundavala Gap and Lubango",
  "shortName": "Tundavala and Lubango",
  "intro": "Lubango sits on a cool plateau in southern Angola, and just outside it the Tundavala Gap drops about a thousand metres from the Serra da Leba escarpment to the plains below. The famous hairpin road of Serra da Leba and the Christ the King statue complete the area.",
  "heroImage": "https://images.unsplash.com/photo-1636500894873-23a208a812b4?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A road in Serra da Leba with hills and open countryside",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Huíla Province, near Lubango"
    },
    {
      "icon": "⛰️",
      "title": "Tundavala",
      "value": "Cliffs at about 2,200 m"
    },
    {
      "icon": "📉",
      "title": "Drop",
      "value": "About 1,000 m to the plains"
    },
    {
      "icon": "🛣️",
      "title": "Serra da Leba",
      "value": "A hairpin road built in the 1960s"
    },
    {
      "icon": "✝️",
      "title": "Christ the King",
      "value": "A statue overlooking Lubango"
    },
    {
      "icon": "🌡️",
      "title": "Climate",
      "value": "Cooler highland"
    },
    {
      "icon": "🏜️",
      "title": "View",
      "value": "Towards the Namib Desert"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Tundavala is one of the best viewpoints in Africa. The plateau ends in a sheer wall of rock, with green valleys and the Namib Desert in the distance.",
    "The Serra da Leba road, with its hairpin bends, is one of Angola’s most photographed scenes.",
    "Lubango is a pleasant, cool city, and a good base before heading to Namibe and Iona."
  ],
  "activitiesIntro": "Plan two nights in Lubango.",
  "activities": [
    {
      "icon": "⛰️",
      "title": "Tundavala Gap",
      "text": "Walk the cliff rim.",
      "color": "amber"
    },
    {
      "icon": "🛣️",
      "title": "Serra da Leba",
      "text": "Drive or photograph the hairpin road.",
      "color": "blue"
    },
    {
      "icon": "✝️",
      "title": "Christ the King",
      "text": "Climb to the statue.",
      "color": "green"
    },
    {
      "icon": "🌄",
      "title": "Sunrise",
      "text": "Watch light fill the valley.",
      "color": "amber"
    },
    {
      "icon": "🥾",
      "title": "Hiking",
      "text": "Walk on the plateau.",
      "color": "green"
    },
    {
      "icon": "🏙️",
      "title": "Lubango town",
      "text": "Explore the city and market.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Cliffs, switchbacks and a cool plateau.",
  "highlights": [
    {
      "icon": "⛰️",
      "title": "Tundavala Gap",
      "text": "A great escarpment."
    },
    {
      "icon": "🛣️",
      "title": "Serra da Leba",
      "text": "Hairpin bends."
    },
    {
      "icon": "✝️",
      "title": "Christ the King",
      "text": "Above Lubango."
    },
    {
      "icon": "🌄",
      "title": "Sunrise views",
      "text": "Over the valley."
    },
    {
      "icon": "🏜️",
      "title": "Namib view",
      "text": "On clear days."
    },
    {
      "icon": "🏙️",
      "title": "Lubango",
      "text": "A highland city."
    }
  ],
  "seasonsIntro": "The dry season brings clear views.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "Clear views and cool days."
    },
    {
      "months": "November to April",
      "title": "Rainy season",
      "text": "Greener, but cloud can hide the views."
    }
  ],
  "gettingIntro": "Fly to Lubango or drive from the coast.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Domestic flights run from Luanda to Lubango."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "The Serra da Leba road links Lubango with Namibe."
    },
    {
      "icon": "🧭",
      "title": "Tours",
      "text": "Operators in Lubango arrange day trips."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities, including the US, UK and Canada, can visit visa-free for tourism for up to 30 days per entry (90 days per year). Others apply for an e-visa on the official portal. Rules can change, so check before you book."
    }
  ],
  "itineraries": [
    {
      "title": "Lubango Visit",
      "sub": "2 days",
      "days": [
        "Arrive, see Christ the King and Lubango.",
        "Tundavala Gap and depart."
      ]
    },
    {
      "title": "Escarpment and Coast",
      "sub": "4 days",
      "days": [
        "Arrive in Lubango.",
        "Tundavala Gap.",
        "Drive Serra da Leba to Namibe.",
        "Namibe and depart."
      ]
    },
    {
      "title": "South Angola",
      "sub": "7 days",
      "days": [
        "Fly to Lubango.",
        "Tundavala.",
        "Serra da Leba.",
        "Namibe.",
        "Iona.",
        "Iona.",
        "Return."
      ]
    }
  ],
  "stayIntro": "Hotels and guesthouses in Lubango.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Hotels",
      "text": "In Lubango."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Simple stays."
    },
    {
      "icon": "🌿",
      "title": "Lodges",
      "text": "On the plateau."
    }
  ],
  "prep": [
    "Bring a jacket, because it is cool.",
    "Go early for the best light.",
    "Take care at the cliff edge.",
    "Carry water.",
    "Allow time for winding roads.",
    "Hire a local driver."
  ],
  "faqs": [
    {
      "q": "What is the Tundavala Gap?",
      "a": "A cliff of the Serra da Leba escarpment near Lubango."
    },
    {
      "q": "How high is it?",
      "a": "About 2,200 m above sea level."
    },
    {
      "q": "When is the best time to go?",
      "a": "May to October."
    },
    {
      "q": "Is Lubango cold?",
      "a": "It is cooler than the coast."
    },
    {
      "q": "How do I get there?",
      "a": "Fly from Luanda or drive from Namibe."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/angola",
      "label": "Angola Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/angola/iona-national-park",
      "label": "Iona National Park",
      "text": "Desert wilderness on the Atlantic coast."
    },
    {
      "href": "/guides/angola/kalandula-falls",
      "label": "Kalandula Falls",
      "text": "One of Africa’s largest waterfalls."
    },
    {
      "href": "/guides/angola/miradouro-da-lua",
      "label": "Miradouro da Lua",
      "text": "The moon-like cliffs by the sea."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1636500894873-23a208a812b4?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road in Serra da Leba with hills and open countryside",
      "caption": "Tundavala Gap and Lubango"
    },
    {
      "src": "https://images.unsplash.com/photo-1543161949-1f9193812ce8?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain landscape in Angola",
      "caption": "Mountain scenery in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1518521901256-c90d4db6f85c?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a rocky mountain",
      "caption": "Rocky terrain in Angola"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1636500894873-23a208a812b4?q=80&w=900&auto=format&fit=crop",
      "alt": "A road in Serra da Leba with hills and open countryside",
      "caption": "The Serra da Leba area"
    },
    {
      "src": "https://images.unsplash.com/photo-1543161949-1f9193812ce8?q=80&w=900&auto=format&fit=crop",
      "alt": "A mountain landscape in Angola",
      "caption": "Mountain scenery in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1518521901256-c90d4db6f85c?q=80&w=900&auto=format&fit=crop",
      "alt": "An aerial view of a rocky mountain",
      "caption": "Rocky terrain in Angola"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1636500894873-23a208a812b4?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road in Serra da Leba with hills and open countryside",
      "kicker": "Tundavala and Lubango",
      "title": "The Serra da Leba area"
    },
    {
      "src": "https://images.unsplash.com/photo-1543161949-1f9193812ce8?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain landscape in Angola",
      "kicker": "Tundavala and Lubango",
      "title": "Mountain scenery in Angola"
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
              href="/guides/angola"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Angola Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Angola Destination Guide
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
          <GuideTripCta country="Angola" links={d.links} />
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
              href="/guides/angola"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Angola Travel Guide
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
            href="/guides/angola"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Angola Travel Guide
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
