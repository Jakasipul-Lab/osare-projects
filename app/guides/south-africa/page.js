import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "South Africa Travel Guide: Kruger, Cape Town, Garden Route & Drakensberg | OSARE",
  description: "Plan a trip to South Africa: Kruger safaris, Cape Town and Table Mountain, the Garden Route, the Drakensberg and the Cape Winelands, with best time, entry rules and itineraries.",
  path: '/guides/south-africa',
})

const d = {
  "name": "South Africa",
  "shortName": "South Africa",
  "intro": "South Africa packs a lot into one country: Big Five safaris in Kruger, Cape Town under Table Mountain, the Garden Route coast, the Drakensberg mountains and the wine country of the Cape. It is one of the easiest countries in Africa to travel around by car.",
  "heroImage": "https://images.unsplash.com/photo-1740409894797-01a1c6ceeb2a?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Waves on a beach with Table Mountain and Lion’s Head in the distance",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "The southern tip of Africa"
    },
    {
      "icon": "🦁",
      "title": "Safari",
      "value": "Kruger National Park, a Big Five park of about 19,500 km²"
    },
    {
      "icon": "🏙️",
      "title": "City",
      "value": "Cape Town, below Table Mountain"
    },
    {
      "icon": "🍷",
      "title": "Wine",
      "value": "Stellenbosch, Franschhoek and Paarl"
    },
    {
      "icon": "🏔️",
      "title": "Mountains",
      "value": "The uKhahlamba-Drakensberg, a UNESCO site"
    },
    {
      "icon": "🚗",
      "title": "Self-drive",
      "value": "A popular, well-developed way to travel"
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "value": "Many nationalities, including most of Europe, the UK and the US, can visit visa-free for up to 90 days. Others need a visa or the online ETA. Rules are changing in 2026, so check what applies to your passport."
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to September for safari, September to April for the coast"
    }
  ],
  "why": [
    "South Africa is a country where you can combine very different trips. You can watch elephants and lions in Kruger, ride the cable car up Table Mountain, drive the Garden Route and taste wine in the Winelands.",
    "Roads and services are good, so self-drive trips are easy. Kruger even has tarred roads and rest camps, so you can run a Big Five safari on your own.",
    "There is something for every season and budget, from beach holidays to mountain hikes and city breaks."
  ],
  "activitiesIntro": "Most trips combine a safari with Cape Town and the coast.",
  "activities": [
    {
      "icon": "🦁",
      "title": "Kruger safari",
      "text": "Look for the Big Five on a self-drive or guided safari.",
      "color": "green"
    },
    {
      "icon": "🚠",
      "title": "Table Mountain",
      "text": "Ride the cable car or hike to the top.",
      "color": "amber"
    },
    {
      "icon": "🐧",
      "title": "Penguins",
      "text": "See African penguins at Boulders Beach.",
      "color": "blue"
    },
    {
      "icon": "🚗",
      "title": "Garden Route",
      "text": "Drive the coast through Knysna and Plettenberg Bay.",
      "color": "amber"
    },
    {
      "icon": "🥾",
      "title": "Drakensberg hikes",
      "text": "Walk to Tugela Falls or the Amphitheatre.",
      "color": "green"
    },
    {
      "icon": "🍷",
      "title": "Wine tasting",
      "text": "Visit estates in Stellenbosch and Franschhoek.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1740409894797-01a1c6ceeb2a?q=80&w=800&auto=format&fit=crop",
      "alt": "A beach with waves and Table Mountain in the distance",
      "caption": "Cape Town and Table Mountain"
    },
    {
      "src": "https://images.unsplash.com/photo-1629883585989-fcdec9cd991b?q=80&w=800&auto=format&fit=crop",
      "alt": "Giraffes drinking water in Kruger National Park",
      "caption": "Giraffes in Kruger"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "🦁",
      "title": "Kruger",
      "text": "The country’s main safari park."
    },
    {
      "icon": "🏙️",
      "title": "Cape Town",
      "text": "Table Mountain and the coast."
    },
    {
      "icon": "🚗",
      "title": "Garden Route",
      "text": "A scenic coastal drive."
    },
    {
      "icon": "🏔️",
      "title": "Drakensberg",
      "text": "Mountains and rock art."
    },
    {
      "icon": "🍷",
      "title": "Winelands",
      "text": "Vineyards and good food."
    },
    {
      "icon": "🏝️",
      "title": "Robben Island",
      "text": "Where Nelson Mandela was held."
    }
  ],
  "seasonsIntro": "When to go depends on what you want to do.",
  "seasons": [
    {
      "months": "May to September",
      "title": "Dry winter",
      "text": "The best time for wildlife in the Kruger area: dry, clear and cooler, with animals easier to see."
    },
    {
      "months": "September to April",
      "title": "Cape coast",
      "text": "Warm weather and marine life along the Cape and the Garden Route."
    },
    {
      "months": "November to March",
      "title": "Summer",
      "text": "Hot and green in the north and warm in the Cape, with busy beaches. Harvest in the Winelands runs from January to March."
    },
    {
      "months": "June to November",
      "title": "Whales",
      "text": "Southern right whales can be seen along the south coast."
    }
  ],
  "gettingIntro": "Most visitors arrive in Johannesburg or Cape Town.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Johannesburg and Cape Town are the main gateways. Flights also reach Kruger Mpumalanga, Skukuza and Hoedspruit."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities, including most of Europe, the UK and the US, can visit visa-free for up to 90 days. Others need a visa or the online ETA. Rules are changing in 2026, so check what applies to your passport."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Self-drive is easy, with good main roads. Distances can be long."
    },
    {
      "icon": "🚌",
      "title": "Tours",
      "text": "Guided tours and safaris are widely available."
    }
  ],
  "itineraries": [
    {
      "title": "Cape Highlights",
      "sub": "7 days",
      "days": [
        "Arrive in Cape Town.",
        "Table Mountain.",
        "Cape Point and Boulders Beach.",
        "Winelands.",
        "Winelands.",
        "Drive to Hermanus.",
        "Depart."
      ]
    },
    {
      "title": "Safari and Cape",
      "sub": "10 days",
      "days": [
        "Arrive in Johannesburg.",
        "Drive to Kruger.",
        "Kruger.",
        "Kruger.",
        "Fly to Cape Town.",
        "Table Mountain.",
        "Cape Point.",
        "Winelands.",
        "Winelands.",
        "Depart."
      ]
    },
    {
      "title": "South Africa Grand Tour",
      "sub": "14 days",
      "days": [
        "Arrive in Johannesburg.",
        "Kruger.",
        "Kruger.",
        "Kruger.",
        "Fly to Cape Town.",
        "Table Mountain.",
        "Cape Point.",
        "Winelands.",
        "Winelands.",
        "Garden Route.",
        "Garden Route.",
        "Garden Route.",
        "Drive to Port Elizabeth.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "South Africa has hotels, guesthouses, game lodges and rest camps.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Hotels and guesthouses",
      "text": "Plenty of choice in cities and towns."
    },
    {
      "icon": "⛺",
      "title": "Rest camps",
      "text": "SANParks camps inside Kruger."
    },
    {
      "icon": "🦁",
      "title": "Game lodges",
      "text": "Private lodges near the parks."
    }
  ],
  "prep": [
    "Check the visa rule for your passport.",
    "Ask your doctor about malaria prevention for Kruger.",
    "Book Kruger camps well ahead for school holidays.",
    "Carry travel insurance.",
    "Book Table Mountain and Robben Island ahead in busy months.",
    "Plan driving on the left."
  ],
  "faqs": [
    {
      "q": "When is the best time to visit South Africa?",
      "a": "May to September for Kruger, and September to April for the coast and Cape Town."
    },
    {
      "q": "Do I need a visa?",
      "a": "Many nationalities, including most of Europe, the UK and the US, can visit visa-free for up to 90 days. Others need a visa or the online ETA. Rules are changing in 2026, so check what applies to your passport."
    },
    {
      "q": "Can I self-drive?",
      "a": "Yes. Self-drive is very popular, including in Kruger."
    },
    {
      "q": "How many days do I need?",
      "a": "Ten days covers Kruger and Cape Town. Two weeks adds the Garden Route."
    },
    {
      "q": "Is malaria a risk?",
      "a": "Kruger is a malaria area, so ask your doctor about prevention. Cape Town is not."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/south-africa/kruger-national-park",
      "label": "Kruger National Park",
      "text": "Self-drive Big Five safaris."
    },
    {
      "href": "/guides/south-africa/cape-town-table-mountain",
      "label": "Cape Town and Table Mountain",
      "text": "The city, the mountain and the penguins."
    },
    {
      "href": "/guides/south-africa/garden-route",
      "label": "The Garden Route",
      "text": "Lagoons, forests and beaches."
    },
    {
      "href": "/guides/south-africa/drakensberg",
      "label": "The Drakensberg",
      "text": "Mountains, waterfalls and rock art."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1740409894797-01a1c6ceeb2a?q=80&w=1600&auto=format&fit=crop",
      "alt": "Waves on a beach with Table Mountain and Lion’s Head in the distance",
      "caption": "South Africa"
    },
    {
      "src": "https://images.unsplash.com/photo-1629883585989-fcdec9cd991b?q=80&w=1600&auto=format&fit=crop",
      "alt": "Giraffes drinking water in Kruger National Park",
      "caption": "Giraffes in Kruger"
    },
    {
      "src": "https://images.unsplash.com/photo-1662562045242-ceccf7094c09?q=80&w=1600&auto=format&fit=crop",
      "alt": "A valley between mountains at Sani Pass",
      "caption": "Sani Pass, Drakensberg"
    },
    {
      "src": "https://images.unsplash.com/photo-1706700700231-91a762a35531?q=80&w=1600&auto=format&fit=crop",
      "alt": "A Stellenbosch vineyard with a mountain in the background",
      "caption": "A Stellenbosch vineyard"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1740409894797-01a1c6ceeb2a?q=80&w=900&auto=format&fit=crop",
      "alt": "A beach with waves and Table Mountain in the distance",
      "caption": "Cape Town and Table Mountain"
    },
    {
      "src": "https://images.unsplash.com/photo-1629883585989-fcdec9cd991b?q=80&w=900&auto=format&fit=crop",
      "alt": "Giraffes drinking water in Kruger National Park",
      "caption": "Giraffes in Kruger"
    },
    {
      "src": "https://images.unsplash.com/photo-1662562045242-ceccf7094c09?q=80&w=900&auto=format&fit=crop",
      "alt": "A valley between mountains at Sani Pass",
      "caption": "Sani Pass, Drakensberg"
    },
    {
      "src": "https://images.unsplash.com/photo-1706700700231-91a762a35531?q=80&w=900&auto=format&fit=crop",
      "alt": "A Stellenbosch vineyard with a mountain in the background",
      "caption": "A Stellenbosch vineyard"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1662562045242-ceccf7094c09?q=80&w=1600&auto=format&fit=crop",
      "alt": "A valley between mountains at Sani Pass",
      "kicker": "South Africa",
      "title": "Sani Pass, Drakensberg"
    },
    {
      "src": "https://images.unsplash.com/photo-1706700700231-91a762a35531?q=80&w=1600&auto=format&fit=crop",
      "alt": "A Stellenbosch vineyard with a mountain in the background",
      "kicker": "South Africa",
      "title": "A Stellenbosch vineyard"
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
              South Africa Travel Guide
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
