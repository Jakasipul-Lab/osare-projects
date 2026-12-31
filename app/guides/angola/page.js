import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Angola Travel Guide: Kalandula Falls, Kissama, Iona & Lubango | OSARE",
  description: "Plan a trip to Angola: Kalandula Falls, Kissama National Park, Miradouro da Lua, Tundavala Gap and Iona National Park, with best time, entry rules and itineraries.",
  path: '/guides/angola',
})

const d = {
  "name": "Angola",
  "shortName": "Angola",
  "intro": "Angola is a large Atlantic-coast country with few visitors and a lot to see: one of Africa’s biggest waterfalls, desert dunes that meet the ocean, safari parks being restocked, cliffs that look like the moon and a high escarpment above Lubango.",
  "heroImage": "https://images.unsplash.com/photo-1543161949-1f9193812ce8?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A mountain landscape in Angola",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "South-west Africa, on the Atlantic coast"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Luanda"
    },
    {
      "icon": "🗣️",
      "title": "Language",
      "value": "Portuguese"
    },
    {
      "icon": "💵",
      "title": "Currency",
      "value": "Kwanza (AOA)"
    },
    {
      "icon": "💦",
      "title": "Kalandula Falls",
      "value": "About 105 m high and 400 m wide"
    },
    {
      "icon": "🦒",
      "title": "Wildlife",
      "value": "Kissama and Iona national parks"
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "value": "Many nationalities, including the US, UK and Canada, can visit visa-free for tourism for up to 30 days per entry (90 days per year). Others apply for an e-visa on the official portal. Rules can change, so check before you book."
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Angola is still little visited, so you often have the sights to yourself. The scenery runs from tropical waterfalls in the north to Namib Desert dunes in the south.",
    "Safari is possible close to the capital in Kissama National Park, and in the far south Iona National Park is a desert wilderness that continues into Namibia.",
    "Travel takes planning because distances are long and the tourism industry is young, so most visitors book a local operator."
  ],
  "activitiesIntro": "Most trips combine a few highlights with a base in Luanda.",
  "activities": [
    {
      "icon": "💦",
      "title": "Kalandula Falls",
      "text": "See one of Africa’s biggest waterfalls.",
      "color": "blue"
    },
    {
      "icon": "🦒",
      "title": "Safari",
      "text": "Go on game drives in Kissama.",
      "color": "green"
    },
    {
      "icon": "🌅",
      "title": "Miradouro da Lua",
      "text": "Watch the cliffs glow at sunset.",
      "color": "amber"
    },
    {
      "icon": "⛰️",
      "title": "Tundavala Gap",
      "text": "Look out over the escarpment near Lubango.",
      "color": "amber"
    },
    {
      "icon": "🏜️",
      "title": "Iona desert",
      "text": "Explore the Namib coast by 4x4.",
      "color": "amber"
    },
    {
      "icon": "🏖️",
      "title": "Beaches",
      "text": "Relax on the coast around Luanda.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1543161949-1f9193812ce8?q=80&w=800&auto=format&fit=crop",
      "alt": "A mountain landscape in Angola",
      "caption": "Mountain scenery in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1636500894873-23a208a812b4?q=80&w=800&auto=format&fit=crop",
      "alt": "A road in Serra da Leba with hills and open countryside",
      "caption": "The Serra da Leba area"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "💦",
      "title": "Kalandula Falls",
      "text": "A huge waterfall in Malanje."
    },
    {
      "icon": "🦒",
      "title": "Kissama National Park",
      "text": "Safari near Luanda."
    },
    {
      "icon": "🌅",
      "title": "Miradouro da Lua",
      "text": "Moon-like cliffs."
    },
    {
      "icon": "⛰️",
      "title": "Tundavala Gap",
      "text": "A great escarpment."
    },
    {
      "icon": "🏜️",
      "title": "Iona National Park",
      "text": "Desert wilderness."
    },
    {
      "icon": "🏙️",
      "title": "Luanda",
      "text": "The capital."
    }
  ],
  "seasonsIntro": "The dry season from May to October is best for most trips.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season (cacimbo)",
      "text": "The best time to travel: cooler and drier, with good roads and clear days."
    },
    {
      "months": "July to October",
      "title": "Wildlife",
      "text": "Animals gather around water in Kissama, so game viewing is at its best."
    },
    {
      "months": "After the rains",
      "title": "Waterfalls",
      "text": "Kalandula Falls carry the most water after the rainy season."
    },
    {
      "months": "November to April",
      "title": "Rainy season",
      "text": "Hot and humid in much of the country, and roads in the interior can be hard to use."
    }
  ],
  "gettingIntro": "Most visitors fly into Luanda.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly to Luanda, then use domestic flights or road transfers."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities, including the US, UK and Canada, can visit visa-free for tourism for up to 30 days per entry (90 days per year). Others apply for an e-visa on the official portal. Rules can change, so check before you book."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Distances are long. Hire a car with a driver or join a tour."
    },
    {
      "icon": "🧭",
      "title": "Tours",
      "text": "Local operators arrange trips to the main sights."
    }
  ],
  "itineraries": [
    {
      "title": "Luanda Highlights",
      "sub": "5 days",
      "days": [
        "Arrive in Luanda.",
        "Luanda city.",
        "Miradouro da Lua.",
        "Kissama National Park.",
        "Return and depart."
      ]
    },
    {
      "title": "Falls and Safari",
      "sub": "7 days",
      "days": [
        "Arrive in Luanda.",
        "Drive to Kalandula Falls.",
        "Kalandula Falls.",
        "Return to Luanda.",
        "Kissama.",
        "Kissama.",
        "Depart."
      ]
    },
    {
      "title": "Angola Highlights",
      "sub": "12 days",
      "days": [
        "Arrive in Luanda.",
        "Miradouro da Lua.",
        "Kissama.",
        "Kissama.",
        "Drive to Kalandula.",
        "Kalandula Falls.",
        "Return to Luanda.",
        "Fly to Lubango.",
        "Tundavala Gap.",
        "Serra da Leba.",
        "Namibe and Iona.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Hotels in the cities and lodges near the parks.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "In Luanda and Lubango."
    },
    {
      "icon": "🌿",
      "title": "Lodges",
      "text": "In and near the parks."
    },
    {
      "icon": "⛺",
      "title": "Camps",
      "text": "In remote areas."
    }
  ],
  "prep": [
    "Check the visa and health entry rules before you book.",
    "Ask your doctor about malaria prevention and vaccinations.",
    "Book through a local operator for the remote sights.",
    "Carry some cash, because cards are not accepted everywhere.",
    "Allow extra time for long road journeys.",
    "Learn a few words of Portuguese."
  ],
  "faqs": [
    {
      "q": "When is the best time to visit Angola?",
      "a": "May to October, the dry season."
    },
    {
      "q": "Do I need a visa?",
      "a": "Many nationalities, including the US, UK and Canada, can visit visa-free for tourism for up to 30 days per entry (90 days per year). Others apply for an e-visa on the official portal. Rules can change, so check before you book."
    },
    {
      "q": "What is Angola best known for?",
      "a": "Kalandula Falls, Kissama National Park, Miradouro da Lua and the Namib coast."
    },
    {
      "q": "Can I go on safari?",
      "a": "Yes, Kissama is the most accessible park, and Iona is a desert park in the south."
    },
    {
      "q": "How many days do I need?",
      "a": "Seven to twelve days covers the main highlights."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/angola/kalandula-falls",
      "label": "Kalandula Falls",
      "text": "One of Africa’s largest waterfalls."
    },
    {
      "href": "/guides/angola/kissama-national-park",
      "label": "Kissama National Park",
      "text": "Safari close to Luanda."
    },
    {
      "href": "/guides/angola/miradouro-da-lua",
      "label": "Miradouro da Lua",
      "text": "The moon-like cliffs by the sea."
    },
    {
      "href": "/guides/angola/tundavala-lubango",
      "label": "Tundavala and Lubango",
      "text": "Escarpment views and mountain roads."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1543161949-1f9193812ce8?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain landscape in Angola",
      "caption": "Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1636500894873-23a208a812b4?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road in Serra da Leba with hills and open countryside",
      "caption": "The Serra da Leba area"
    },
    {
      "src": "https://images.unsplash.com/photo-1518522033723-b802be6cd7de?q=80&w=1600&auto=format&fit=crop",
      "alt": "A brown rock formation in Angola",
      "caption": "Rock formations in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1749918486355-28a878befb57?q=80&w=1600&auto=format&fit=crop",
      "alt": "People walking on a beach on a sunny day",
      "caption": "An Angolan beach"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1543161949-1f9193812ce8?q=80&w=900&auto=format&fit=crop",
      "alt": "A mountain landscape in Angola",
      "caption": "Mountain scenery in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1636500894873-23a208a812b4?q=80&w=900&auto=format&fit=crop",
      "alt": "A road in Serra da Leba with hills and open countryside",
      "caption": "The Serra da Leba area"
    },
    {
      "src": "https://images.unsplash.com/photo-1518522033723-b802be6cd7de?q=80&w=900&auto=format&fit=crop",
      "alt": "A brown rock formation in Angola",
      "caption": "Rock formations in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1749918486355-28a878befb57?q=80&w=900&auto=format&fit=crop",
      "alt": "People walking on a beach on a sunny day",
      "caption": "An Angolan beach"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1518522033723-b802be6cd7de?q=80&w=1600&auto=format&fit=crop",
      "alt": "A brown rock formation in Angola",
      "kicker": "Angola",
      "title": "Rock formations in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1749918486355-28a878befb57?q=80&w=1600&auto=format&fit=crop",
      "alt": "People walking on a beach on a sunny day",
      "kicker": "Angola",
      "title": "An Angolan beach"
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
              href="/guides"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Travel Guides
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Angola Travel Guide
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
              href="/guides"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Travel Guides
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
            href="/guides"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Travel Guides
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
