import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kasanka Bat Migration Zambia: Millions of Fruit Bats Guide | OSARE",
  description: "Visit Kasanka National Park to see Africa\u2019s great fruit bat migration: when it happens, how many bats, how to get there and where to stay.",
  path: '/guides/zambia/kasanka-bat-migration',
})

const d = {
  "name": "Kasanka Bat Migration",
  "shortName": "Kasanka",
  "intro": "Every year between October and December, millions of straw-coloured fruit bats gather in a small patch of swamp forest in Kasanka National Park. It is often called the largest mammal migration on Earth, and the evening sky filled with bats is one of Africa’s great wildlife sights.",
  "heroImage": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Wildlife in the Zambian savanna",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Kasanka National Park, Central Province, northern Zambia"
    },
    {
      "icon": "📏",
      "title": "Park size",
      "value": "About 390 km², one of Zambia’s smallest parks"
    },
    {
      "icon": "🦇",
      "title": "Bats",
      "value": "Around 8 to 10 million straw-coloured fruit bats"
    },
    {
      "icon": "📅",
      "title": "Season",
      "value": "October to December, with numbers peaking around mid-November"
    },
    {
      "icon": "🌳",
      "title": "Roost",
      "value": "A patch of mushitu swamp forest"
    },
    {
      "icon": "🌳",
      "title": "Viewing",
      "value": "Tree-top hides and walks near the roost"
    },
    {
      "icon": "🚗",
      "title": "Access",
      "value": "Long drive or light aircraft"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "Mid-October to early December"
    }
  ],
  "why": [
    "The Kasanka bat migration is an extraordinary natural event. Millions of fruit bats fly in from across the continent to feed on wild fruit, and at dusk they rise from the forest in huge streams that fill the sky.",
    "The scale is difficult to describe. Counts are hard to make, but the colony is believed to be the largest in the world by weight, with some estimates of 8 to 10 million bats. They spend the day hanging in the trees and return at dawn after feeding.",
    "Kasanka is also a quiet park of lakes, papyrus swamps and woodland. Visitors can stay at a small camp, watch from hides and look for sitatunga, hippos and birds."
  ],
  "activitiesIntro": "Plan two nights at Kasanka so you can see the dusk exit and the dawn return.",
  "activities": [
    {
      "icon": "🦇",
      "title": "Evening exit",
      "text": "Watch the bats rise from the roost at dusk.",
      "color": "amber"
    },
    {
      "icon": "🌅",
      "title": "Dawn return",
      "text": "See them return to the trees at first light.",
      "color": "blue"
    },
    {
      "icon": "🌳",
      "title": "Tree-top hide",
      "text": "Watch from a platform high in the trees.",
      "color": "green"
    },
    {
      "icon": "🥾",
      "title": "Forest walks",
      "text": "Walk to the roost with a guide.",
      "color": "green"
    },
    {
      "icon": "🛶",
      "title": "Lakes and swamps",
      "text": "Look for sitatunga and birds in the wetlands.",
      "color": "blue"
    },
    {
      "icon": "📷",
      "title": "Photography",
      "text": "Capture the bats at sunset.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=800&auto=format&fit=crop",
      "alt": "Elephants in the Zambian savanna",
      "caption": "Zambia’s wildlife (the bats are best seen at dusk)"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977518972-cb1edea13b7f?q=80&w=800&auto=format&fit=crop",
      "alt": "A hippo gazing from the shadows",
      "caption": "Hippos live in the wetlands of Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=800&auto=format&fit=crop",
      "alt": "A giraffe eating leaves",
      "caption": "Zambia’s wildlife"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Bats, wetlands and woodland.",
  "highlights": [
    {
      "icon": "🦇",
      "title": "Millions of bats",
      "text": "Streaming out at dusk."
    },
    {
      "icon": "🌳",
      "title": "Mushitu forest",
      "text": "The evergreen swamp roost."
    },
    {
      "icon": "🌅",
      "title": "Sunset sky",
      "text": "Dark with wings."
    },
    {
      "icon": "🦌",
      "title": "Sitatunga",
      "text": "A shy swamp antelope."
    },
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "In the lakes and rivers."
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "text": "Many wetland and forest species."
    }
  ],
  "seasonsIntro": "The bats are present from October to December.",
  "seasons": [
    {
      "months": "Mid-October",
      "title": "Arrival",
      "text": "Bats begin to arrive and numbers build."
    },
    {
      "months": "Mid-November",
      "title": "Peak",
      "text": "Numbers peak at about this time."
    },
    {
      "months": "December",
      "title": "Last weeks",
      "text": "Numbers fall as the bats leave, and the rains begin."
    },
    {
      "months": "January to September",
      "title": "No bats",
      "text": "The bats are away. The park is quiet."
    }
  ],
  "gettingIntro": "Kasanka is in northern Zambia, near Serenje.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "A long drive from Lusaka, usually in a 4x4."
    },
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Light aircraft can reach the park."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "Camps arrange transfers, hides and guides."
    },
    {
      "icon": "📅",
      "title": "Booking",
      "text": "Book early. Space is limited in the bat season."
    }
  ],
  "itineraries": [
    {
      "title": "Bat Season Stay",
      "sub": "2 days",
      "days": [
        "Arrive, afternoon walk and the dusk exit.",
        "Dawn return and depart."
      ]
    },
    {
      "title": "Kasanka and Wetlands",
      "sub": "3 days",
      "days": [
        "Arrive and watch the dusk exit.",
        "Wetlands and a tree-top hide.",
        "Dawn return and depart."
      ]
    },
    {
      "title": "Zambia Wildlife Route",
      "sub": "10 days",
      "days": [
        "Arrive in Lusaka.",
        "Drive to Kasanka.",
        "Bat dusk exit.",
        "Kasanka wetlands.",
        "Travel to South Luangwa.",
        "Walking safari.",
        "Night drive.",
        "Game drive.",
        "Return to Lusaka.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Accommodation is simple.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Bush camp",
      "text": "A small camp inside the park."
    },
    {
      "icon": "🌿",
      "title": "Tree-top hide",
      "text": "A platform for viewing."
    },
    {
      "icon": "🏕️",
      "title": "Camping",
      "text": "Campsites for self-sufficient travellers."
    }
  ],
  "prep": [
    "Bring binoculars and a camera.",
    "Wear neutral colours.",
    "Bring a torch for walking at dusk.",
    "Bring insect repellent.",
    "Ask your doctor about malaria prevention.",
    "Book early for the bat season."
  ],
  "faqs": [
    {
      "q": "When can I see the bats?",
      "a": "From October to December, with numbers peaking around mid-November."
    },
    {
      "q": "How many bats are there?",
      "a": "Estimates range up to about 10 million."
    },
    {
      "q": "Why is it special?",
      "a": "It is often called the largest mammal migration on Earth."
    },
    {
      "q": "How big is Kasanka?",
      "a": "About 390 km²."
    },
    {
      "q": "How do I get there?",
      "a": "By road from Lusaka or by light aircraft."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/zambia",
      "label": "Zambia Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/zambia/south-luangwa-national-park",
      "label": "South Luangwa",
      "text": "The home of the walking safari."
    },
    {
      "href": "/guides/zambia/kafue-national-park",
      "label": "Kafue National Park",
      "text": "Zambia’s largest park and the Busanga Plains."
    },
    {
      "href": "/guides/zambia/lower-zambezi-national-park",
      "label": "Lower Zambezi",
      "text": "Canoe safaris opposite Mana Pools."
    }
  ],
  "links": []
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
              href="/guides/zambia"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Zambia Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Zambia Destination Guide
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
              href="/guides/zambia"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Zambia Travel Guide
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

        <GuideTripCta country="Zambia" links={d.links} />

        <section className="border-t pt-8">
          <Link
            href="/guides/zambia"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Zambia Travel Guide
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
