import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Mozambique Travel Guide: Bazaruto, Gorongosa, Tofo & Ilha de Mo\u00e7ambique | OSARE",
  description: "Plan a trip to Mozambique: Bazaruto Archipelago, Gorongosa National Park, whale sharks at Tofo, Ilha de Mo\u00e7ambique and the Quirimbas, with best time, entry and itineraries.",
  path: '/guides/mozambique',
})

const d = {
  "name": "Mozambique",
  "shortName": "Mozambique",
  "intro": "Mozambique has one of Africa’s longest coastlines, with warm Indian Ocean waters, island archipelagos, coral reefs and whale sharks. Inland, Gorongosa National Park is one of Africa’s great wildlife recovery stories, and the old Swahili and Portuguese towns on the northern coast are full of history.",
  "heroImage": "https://images.unsplash.com/photo-1544298903-35eee5a95b4d?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A beach beside coconut palm trees in Mozambique",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "South-eastern Africa, on the Indian Ocean"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Maputo"
    },
    {
      "icon": "🏝️",
      "title": "Islands",
      "value": "Bazaruto, Quirimbas and Ilha de Moçambique"
    },
    {
      "icon": "🦈",
      "title": "Marine life",
      "value": "Whale sharks, manta rays, dugongs and humpback whales"
    },
    {
      "icon": "🦁",
      "title": "Wildlife",
      "value": "Gorongosa National Park, restored since 2004"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Island of Mozambique, a World Heritage site since 1991"
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "value": "Online e-visa or eTA for many nationalities"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Mozambique is a beach and ocean destination with real variety. The Bazaruto Archipelago has white dunes and turquoise water, Tofo has year-round whale sharks and manta rays, and the Quirimbas Islands in the north are remote and quiet.",
    "It also has wildlife and history. Gorongosa National Park in the centre has recovered strongly with a long-term restoration project, and Ilha de Moçambique is a small UNESCO island with a Portuguese fort and centuries of Indian Ocean trade.",
    "Many travellers combine a short safari in South Africa or Gorongosa with a beach stay in Bazaruto or Tofo."
  ],
  "activitiesIntro": "Most trips combine beach, ocean and one wildlife or culture stop.",
  "activities": [
    {
      "icon": "🤿",
      "title": "Diving and snorkelling",
      "text": "Explore coral reefs at Bazaruto and the Quirimbas.",
      "color": "blue"
    },
    {
      "icon": "🦈",
      "title": "Swim with whale sharks",
      "text": "Join a marine safari from Tofo.",
      "color": "blue"
    },
    {
      "icon": "⛵",
      "title": "Dhow cruise",
      "text": "Sail between islands on a traditional dhow.",
      "color": "amber"
    },
    {
      "icon": "🦁",
      "title": "Gorongosa safari",
      "text": "Look for lions, elephants and waterbucks on the floodplains.",
      "color": "green"
    },
    {
      "icon": "🏛️",
      "title": "Old island town",
      "text": "Walk the streets and fort of Ilha de Moçambique.",
      "color": "amber"
    },
    {
      "icon": "🏖️",
      "title": "Beach time",
      "text": "Relax on quiet beaches along the coast.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1544298903-35eee5a95b4d?q=80&w=800&auto=format&fit=crop",
      "alt": "A beach beside a coconut palm in Mozambique",
      "caption": "A Mozambique beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1551523577-51f7c17957cc?q=80&w=800&auto=format&fit=crop",
      "alt": "A boat sailing on calm water",
      "caption": "Boats on calm water, Mozambique"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "🏝️",
      "title": "Bazaruto Archipelago",
      "text": "Islands, reefs and dugongs."
    },
    {
      "icon": "🦁",
      "title": "Gorongosa",
      "text": "Wildlife restored."
    },
    {
      "icon": "🏛️",
      "title": "Ilha de Moçambique",
      "text": "UNESCO island."
    },
    {
      "icon": "🦈",
      "title": "Tofo and Inhambane",
      "text": "Whale sharks and mantas."
    },
    {
      "icon": "🌴",
      "title": "Quirimbas",
      "text": "Remote islands in the north."
    },
    {
      "icon": "🏙️",
      "title": "Maputo",
      "text": "The capital and gateway."
    }
  ],
  "seasonsIntro": "The dry months from May to October are best for most trips.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "The best time overall: sunny, dry and cooler, with good wildlife viewing and diving."
    },
    {
      "months": "November to April",
      "title": "Hot and wet",
      "text": "Hot, humid and rainy, with fewer visitors and lower prices. Some roads and camps are hard to reach."
    },
    {
      "months": "June to September",
      "title": "Humpback whales",
      "text": "Humpback whales pass along the coast, and diving conditions are very good."
    },
    {
      "months": "October to March",
      "title": "Whale sharks",
      "text": "Peak season for whale sharks around Tofo."
    }
  ],
  "gettingIntro": "Most visitors fly into Maputo, or reach the south by road from South Africa.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Maputo is the main gateway. Flights also serve Vilankulo, Inhambane, Beira, Pemba and Nampula."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities need an e-visa or an electronic travel authorisation (eTA). Apply only on the official portal at evisa.gov.mz and check what applies to your passport."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Roads link the south with South Africa, but distances are long. Many visitors fly between regions."
    },
    {
      "icon": "⛵",
      "title": "Islands",
      "text": "Boats and dhows reach the islands."
    }
  ],
  "itineraries": [
    {
      "title": "Beach Escape",
      "sub": "5 days",
      "days": [
        "Fly to Vilankulo.",
        "Boat to Bazaruto.",
        "Snorkelling and diving.",
        "Dhow cruise.",
        "Return and depart."
      ]
    },
    {
      "title": "Coast and Marine Life",
      "sub": "7 days",
      "days": [
        "Fly to Inhambane.",
        "Tofo beach.",
        "Whale shark or manta dive.",
        "Inhambane town.",
        "Beach day.",
        "Transfer.",
        "Depart."
      ]
    },
    {
      "title": "Mozambique Highlights",
      "sub": "10 days",
      "days": [
        "Arrive in Maputo.",
        "Fly to Beira and drive to Gorongosa.",
        "Gorongosa game drives.",
        "Gorongosa walk.",
        "Fly to Vilankulo.",
        "Bazaruto.",
        "Bazaruto.",
        "Fly to Inhambane.",
        "Tofo.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Mozambique has everything from beach lodges to island camps.",
  "stay": [
    {
      "icon": "🏝️",
      "title": "Island lodges",
      "text": "Lodges on the Bazaruto islands."
    },
    {
      "icon": "🏨",
      "title": "Beach hotels",
      "text": "Hotels in Tofo and Vilankulo."
    },
    {
      "icon": "⛺",
      "title": "Safari camps",
      "text": "Tented camps in Gorongosa."
    }
  ],
  "prep": [
    "Apply for your e-visa or eTA early.",
    "Bring sunscreen and reef-safe products.",
    "Ask your doctor about malaria prevention.",
    "Carry some cash in meticais.",
    "Pack light for small aircraft and boats.",
    "Book islands early for July to October."
  ],
  "faqs": [
    {
      "q": "When is the best time to visit Mozambique?",
      "a": "May to October for dry, sunny weather. Whale sharks peak from October to March and humpbacks pass from June to September."
    },
    {
      "q": "Do I need a visa?",
      "a": "Many nationalities need an e-visa or an electronic travel authorisation (eTA). Apply only on the official portal at evisa.gov.mz and check what applies to your passport."
    },
    {
      "q": "What is Mozambique best known for?",
      "a": "Beaches, diving, whale sharks, island archipelagos and Gorongosa National Park."
    },
    {
      "q": "How many days do I need?",
      "a": "A week covers one beach area. Ten days or more can add Gorongosa or the north."
    },
    {
      "q": "What currency is used?",
      "a": "The metical. Carry some cash for small purchases, especially outside the cities."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on travel routes, roads and flights before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/mozambique/bazaruto-archipelago",
      "label": "Bazaruto Archipelago",
      "text": "Five islands, reefs and dugongs."
    },
    {
      "href": "/guides/mozambique/gorongosa-national-park",
      "label": "Gorongosa National Park",
      "text": "One of Africa’s great wildlife recovery stories."
    },
    {
      "href": "/guides/mozambique/ilha-de-mocambique",
      "label": "Ilha de Moçambique",
      "text": "A UNESCO island of forts and old streets."
    },
    {
      "href": "/guides/mozambique/tofo-inhambane",
      "label": "Tofo and Inhambane",
      "text": "Whale sharks, mantas and beaches."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1544298903-35eee5a95b4d?q=80&w=1600&auto=format&fit=crop",
      "alt": "A beach beside coconut palm trees in Mozambique",
      "caption": "Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1551523577-51f7c17957cc?q=80&w=1600&auto=format&fit=crop",
      "alt": "A boat sailing on calm water",
      "caption": "Boats on calm water, Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1639309527384-02fec9eff92a?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a small town on a beach",
      "caption": "A coastal town in Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1517584623449-78bf7667d0f6?q=80&w=1600&auto=format&fit=crop",
      "alt": "Dolphins in calm water",
      "caption": "Dolphins in Mozambique’s waters"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1544298903-35eee5a95b4d?q=80&w=900&auto=format&fit=crop",
      "alt": "A beach beside a coconut palm in Mozambique",
      "caption": "A Mozambique beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1551523577-51f7c17957cc?q=80&w=900&auto=format&fit=crop",
      "alt": "A boat sailing on calm water",
      "caption": "Boats on calm water, Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1639309527384-02fec9eff92a?q=80&w=900&auto=format&fit=crop",
      "alt": "An aerial view of a small town on a beach",
      "caption": "A coastal town in Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1517584623449-78bf7667d0f6?q=80&w=900&auto=format&fit=crop",
      "alt": "Dolphins in calm water",
      "caption": "Dolphins in Mozambique’s waters"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1639309527384-02fec9eff92a?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a small town on a beach",
      "kicker": "Mozambique",
      "title": "A coastal town in Mozambique"
    },
    {
      "src": "https://images.unsplash.com/photo-1517584623449-78bf7667d0f6?q=80&w=1600&auto=format&fit=crop",
      "alt": "Dolphins in calm water",
      "kicker": "Mozambique",
      "title": "Dolphins in Mozambique’s waters"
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
              Mozambique Travel Guide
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
