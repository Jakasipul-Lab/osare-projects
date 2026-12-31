import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Central Kalahari Game Reserve Botswana: Deception Valley Safari Guide | OSARE",
  description: "Visit the Central Kalahari Game Reserve in Botswana: Deception Valley, Kalahari lions, best time, 4x4 access and where to stay.",
  path: '/guides/botswana/central-kalahari-game-reserve',
})

const d = {
  "name": "Central Kalahari Game Reserve",
  "shortName": "Central Kalahari",
  "intro": "The Central Kalahari Game Reserve is one of the largest protected areas in the world, at 52,800 km². This vast wilderness of fossil river valleys, grassland and pans is home to black-maned Kalahari lions, gemsbok, springbok, cheetahs and brown hyenas, with a wonderful sense of space.",
  "heroImage": "https://images.unsplash.com/photo-1593507105697-ec89b79ca16e?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A lion in the Botswana wilderness",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Central Botswana"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "52,800 km², about the size of Denmark"
    },
    {
      "icon": "🦁",
      "title": "Lions",
      "value": "Black-maned Kalahari lions"
    },
    {
      "icon": "🏞️",
      "title": "Deception Valley",
      "value": "A famous fossil river valley in the north"
    },
    {
      "icon": "📅",
      "title": "Reserve",
      "value": "Set up in 1961"
    },
    {
      "icon": "🌱",
      "title": "Best months",
      "value": "December to March for herds, July to October for classic dry viewing"
    },
    {
      "icon": "🚗",
      "title": "Access",
      "value": "4x4 only, usually with an operator"
    },
    {
      "icon": "⛺",
      "title": "Stay",
      "value": "Camps and campsites in the north"
    }
  ],
  "why": [
    "The Central Kalahari is a place of space and silence. It is far from other safari areas, and you may see few or no other vehicles.",
    "The best-known area is Deception Valley, made famous by the book Cry of the Kalahari. After the rains, its grassy valleys attract herds of springbok and gemsbok, and predators follow.",
    "It is also a place to learn about the San people, who have a long history in the Kalahari, and to sleep under some of the darkest skies in Africa."
  ],
  "activitiesIntro": "Plan at least three nights, and bring good supplies or an operator.",
  "activities": [
    {
      "icon": "🚙",
      "title": "Game drives",
      "text": "Explore Deception Valley and the pans.",
      "color": "green"
    },
    {
      "icon": "🦁",
      "title": "Predators",
      "text": "Look for Kalahari lions, cheetahs and brown hyenas.",
      "color": "amber"
    },
    {
      "icon": "🌌",
      "title": "Stargazing",
      "text": "Enjoy a very dark sky.",
      "color": "blue"
    },
    {
      "icon": "🏘️",
      "title": "San culture",
      "text": "Learn about San traditions with a guide.",
      "color": "amber"
    },
    {
      "icon": "🦡",
      "title": "Small animals",
      "text": "Look for meerkats, bat-eared foxes and caracals.",
      "color": "green"
    },
    {
      "icon": "📷",
      "title": "Photography",
      "text": "Capture big skies and open plains.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Big skies and desert wildlife.",
  "highlights": [
    {
      "icon": "🦁",
      "title": "Kalahari lions",
      "text": "With black manes."
    },
    {
      "icon": "🦌",
      "title": "Gemsbok and springbok",
      "text": "In large herds."
    },
    {
      "icon": "🐆",
      "title": "Cheetahs",
      "text": "A strong population."
    },
    {
      "icon": "🦡",
      "title": "Meerkats",
      "text": "At colonies."
    },
    {
      "icon": "🌌",
      "title": "Night sky",
      "text": "Extremely dark."
    },
    {
      "icon": "🏞️",
      "title": "Deception Valley",
      "text": "A famous valley."
    }
  ],
  "seasonsIntro": "The green season is best for herds, but the dry season suits classic viewing.",
  "seasons": [
    {
      "months": "December to April",
      "title": "Green season",
      "text": "Rains bring herds to Deception Valley and the pans, and many young animals."
    },
    {
      "months": "July to October",
      "title": "Dry season",
      "text": "The most reliable window for classic game viewing, hot at the end."
    },
    {
      "months": "April",
      "title": "Shoulder",
      "text": "Rains ease and days are comfortable."
    }
  ],
  "gettingIntro": "Access is by 4x4 or light aircraft.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "4x4 tracks from Maun or Ghanzi. Sand can be deep and roads can be muddy after rain."
    },
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Light aircraft serve some camps."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "Many visitors join a guided trip."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Citizens of many countries, including the UK, US and South Africa, can visit for up to 90 days without a visa. Others apply for an e-visa online at evisa.gov.bw. Check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Kalahari Taster",
      "sub": "3 days",
      "days": [
        "Drive in and take an afternoon drive.",
        "Deception Valley.",
        "Return."
      ]
    },
    {
      "title": "Kalahari Safari",
      "sub": "5 days",
      "days": [
        "Arrive.",
        "Deception Valley.",
        "Pans and valleys.",
        "Predator tracking.",
        "Depart."
      ]
    },
    {
      "title": "Pans and Kalahari",
      "sub": "9 days",
      "days": [
        "Arrive in Maun.",
        "Makgadikgadi.",
        "Makgadikgadi.",
        "Travel to the Kalahari.",
        "Deception Valley.",
        "Deception Valley.",
        "Pans.",
        "Return.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Camps and campsites are limited.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Tented camps",
      "text": "Small camps in the north."
    },
    {
      "icon": "🏕️",
      "title": "Campsites",
      "text": "Basic campsites for 4x4 travellers."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges outside the reserve."
    }
  ],
  "prep": [
    "Travel with a good 4x4 and recovery gear if self-driving.",
    "Carry enough water, fuel and food.",
    "Bring warm layers for cold nights.",
    "Ask your doctor about malaria prevention.",
    "Hire a guide if unsure.",
    "Plan around the rains."
  ],
  "faqs": [
    {
      "q": "How big is the Central Kalahari?",
      "a": "52,800 km²."
    },
    {
      "q": "What is Deception Valley?",
      "a": "A fossil river valley in the north, known for wildlife and for the book Cry of the Kalahari."
    },
    {
      "q": "When is the best time to go?",
      "a": "December to April for herds, July to October for classic viewing."
    },
    {
      "q": "Can I self-drive?",
      "a": "Yes, with a 4x4 and good preparation."
    },
    {
      "q": "Are there lions?",
      "a": "Yes, including black-maned Kalahari lions."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/botswana",
      "label": "Botswana Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/botswana/makgadikgadi-nxai-pans",
      "label": "Makgadikgadi and Nxai Pans",
      "text": "Salt pans, baobabs and zebra migrations."
    },
    {
      "href": "/guides/botswana/okavango-delta",
      "label": "Okavango Delta",
      "text": "A UNESCO inland delta explored by mokoro."
    },
    {
      "href": "/guides/botswana/chobe-national-park",
      "label": "Chobe National Park",
      "text": "The elephant capital of Africa."
    }
  ],
  "links": [],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1593507105697-ec89b79ca16e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lion in Botswana",
      "kicker": "Central Kalahari",
      "title": "A lion in Botswana"
    },
    {
      "src": "https://images.unsplash.com/photo-1503854144276-e720c3e0ac2c?q=80&w=1600&auto=format&fit=crop",
      "alt": "A herd of zebras",
      "kicker": "Central Kalahari",
      "title": "Zebras in Botswana"
    }
  ]
}

export default function Page() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-800 to-emerald-700 text-white">
        {d.heroImage && (
          <div className="absolute inset-0">
            <img
              src={d.heroImage}
              alt={d.heroAlt}
              className="h-full w-full object-cover opacity-40"
            />
          </div>
        )}

        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="max-w-4xl">
            <Link
              href="/guides/botswana"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Botswana Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Botswana Destination Guide
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              {d.name}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-green-50 sm:text-xl">
              {d.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#plan"
                className="rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 hover:bg-amber-300"
              >
                Plan this trip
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
      </section>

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
        {/* Photos */}
        {d.photos.length > 0 && (
          <section className="mb-14">
            <SectionHeading icon="📸" title={`${d.shortName} in Pictures`} />

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {d.photos.map((p) => (
                <PhotoCard key={p.src} src={p.src} alt={p.alt} caption={p.caption} />
              ))}
            </div>
          </section>
        )}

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
              href="/guides/botswana"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Botswana Travel Guide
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

        <GuideTripCta country="Botswana" links={d.links} />

        <section className="border-t pt-8">
          <Link
            href="/guides/botswana"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Botswana Travel Guide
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
