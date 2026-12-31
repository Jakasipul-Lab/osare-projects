import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Bazaruto Archipelago Mozambique: Islands, Diving & Travel Guide | OSARE",
  description: "Visit the Bazaruto Archipelago in Mozambique: five islands, diving, dugongs, dhow cruises, best time and how to get there from Vilankulo.",
  path: '/guides/mozambique/bazaruto-archipelago',
})

const d = {
  "name": "Bazaruto Archipelago",
  "shortName": "Bazaruto",
  "intro": "The Bazaruto Archipelago is a chain of five islands off the coast of Vilankulo, with golden dunes, turquoise water and coral reefs. The national park was created in 1971 to protect dugongs, turtles and their habitats, and it is one of the best places for snorkelling and diving in southern Africa.",
  "heroImage": "https://images.unsplash.com/photo-1551523577-51f7c17957cc?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A boat sailing on calm blue water off Mozambique",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Off Vilankulo and Inhassoro, Inhambane Province"
    },
    {
      "icon": "🏝️",
      "title": "Islands",
      "value": "Bazaruto, Benguerra, Magaruque, Santa Carolina and Bangué"
    },
    {
      "icon": "📅",
      "title": "Park created",
      "value": "1971"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "About 1,430 km² including the sea"
    },
    {
      "icon": "🐢",
      "title": "Wildlife",
      "value": "Dugongs, turtles, dolphins and humpback whales"
    },
    {
      "icon": "🤿",
      "title": "Reefs",
      "value": "More than 2,000 fish species are recorded"
    },
    {
      "icon": "✈️",
      "title": "Access",
      "value": "Fly or drive to Vilankulo, then boat or dhow"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to November"
    }
  ],
  "why": [
    "Bazaruto is a place of dunes and sea. Huge sand dunes rise from the islands, palms and mangroves line the shores, and the water changes from pale green to deep blue over reef and sandbank.",
    "The park protects one of the last important populations of dugong in East Africa. Turtles, dolphins and reef fish are common, humpback whales pass from June to September, and whale sharks are most likely from October to early December.",
    "Some islands have lodges, and the park is open to day visitors from Vilankulo."
  ],
  "activitiesIntro": "Plan at least two nights on the islands.",
  "activities": [
    {
      "icon": "🤿",
      "title": "Scuba diving",
      "text": "Dive coral reefs such as Two Mile Reef.",
      "color": "blue"
    },
    {
      "icon": "🐠",
      "title": "Snorkelling",
      "text": "Swim over shallow reefs from the beach or a boat.",
      "color": "blue"
    },
    {
      "icon": "⛵",
      "title": "Dhow cruise",
      "text": "Sail between islands on a traditional dhow.",
      "color": "amber"
    },
    {
      "icon": "🏜️",
      "title": "Sand dunes",
      "text": "Climb the big dunes for views over the archipelago.",
      "color": "green"
    },
    {
      "icon": "🐋",
      "title": "Whale watching",
      "text": "Look for humpback whales from June to September.",
      "color": "blue"
    },
    {
      "icon": "🎣",
      "title": "Fishing",
      "text": "Go fishing with a licensed operator.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1551523577-51f7c17957cc?q=80&w=800&auto=format&fit=crop",
      "alt": "A boat sailing on calm water",
      "caption": "Calm water off the Mozambique coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1706788477561-aebc58c132a4?q=80&w=800&auto=format&fit=crop",
      "alt": "A group of boats floating on water",
      "caption": "Boats off the coast"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Dunes, reefs and big marine life.",
  "highlights": [
    {
      "icon": "🐢",
      "title": "Turtles",
      "text": "Seen while snorkelling and diving."
    },
    {
      "icon": "🐬",
      "title": "Dolphins",
      "text": "Often seen on boat trips."
    },
    {
      "icon": "🐋",
      "title": "Humpback whales",
      "text": "June to September."
    },
    {
      "icon": "🦈",
      "title": "Whale sharks",
      "text": "October to early December."
    },
    {
      "icon": "🏜️",
      "title": "Dunes",
      "text": "Huge golden dunes on the islands."
    },
    {
      "icon": "🌅",
      "title": "Sunsets",
      "text": "Over the Mozambique Channel."
    }
  ],
  "seasonsIntro": "The dry season from May to November is the best time.",
  "seasons": [
    {
      "months": "May to November",
      "title": "Dry season",
      "text": "The best time overall: sunny, dry and cooler, with calm seas and good visibility for snorkelling and diving."
    },
    {
      "months": "June to September",
      "title": "Humpback whales",
      "text": "Humpback whales pass along the coast, and you can see them on boat trips."
    },
    {
      "months": "October to early December",
      "title": "Whale sharks",
      "text": "Whale sharks are most likely in these months."
    },
    {
      "months": "December to April",
      "title": "Hot and wet",
      "text": "Hot, humid and rainy, with fewer visitors and lower prices. Seas can be rougher."
    }
  ],
  "gettingIntro": "Vilankulo is the gateway.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly to Vilankulo from Johannesburg or Maputo, or to the lodge airstrips by light aircraft."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "A long drive from Maputo. Many visitors prefer to fly."
    },
    {
      "icon": "⛵",
      "title": "By boat",
      "text": "Boats and dhows run from Vilankulo to the islands."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities need an e-visa or an electronic travel authorisation (eTA). Apply only on the official portal at evisa.gov.mz and check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Island Day Trip",
      "sub": "1 day",
      "days": [
        "Boat from Vilankulo, snorkelling and lunch on the beach."
      ]
    },
    {
      "title": "Island Stay",
      "sub": "3 days",
      "days": [
        "Arrive and swim.",
        "Diving or snorkelling and a dhow trip.",
        "Dunes and depart."
      ]
    },
    {
      "title": "Bazaruto and Tofo",
      "sub": "7 days",
      "days": [
        "Fly to Vilankulo.",
        "Bazaruto.",
        "Bazaruto.",
        "Return to Vilankulo.",
        "Fly to Inhambane.",
        "Tofo.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Lodges are on the islands and in Vilankulo.",
  "stay": [
    {
      "icon": "🏝️",
      "title": "Island lodges",
      "text": "Beach lodges on Benguerra and Bazaruto."
    },
    {
      "icon": "🏨",
      "title": "Vilankulo hotels",
      "text": "Hotels on the mainland for day trips."
    },
    {
      "icon": "⛺",
      "title": "Camps",
      "text": "Simple camps on the coast."
    }
  ],
  "prep": [
    "Bring reef-safe sunscreen.",
    "Pack a hat and sunglasses.",
    "Take a dry bag for boat trips.",
    "Respect marine life.",
    "Carry some cash.",
    "Book early for July to October."
  ],
  "faqs": [
    {
      "q": "What is Bazaruto?",
      "a": "An archipelago of five islands off Vilankulo, protected as a national park since 1971."
    },
    {
      "q": "When is the best time to go?",
      "a": "May to November."
    },
    {
      "q": "Can I see dugongs?",
      "a": "Dugongs live in the park but are shy and not easy to see."
    },
    {
      "q": "How do I get there?",
      "a": "Fly to Vilankulo and take a boat or dhow, or fly to a lodge airstrip."
    },
    {
      "q": "Can I visit for a day?",
      "a": "Yes, the park is open to day visitors from Vilankulo."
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
      "href": "/guides/mozambique/tofo-inhambane",
      "label": "Tofo and Inhambane",
      "text": "Whale sharks, mantas and beaches."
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
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1551523577-51f7c17957cc?q=80&w=1600&auto=format&fit=crop",
      "alt": "A boat sailing on calm blue water off Mozambique",
      "caption": "Bazaruto Archipelago"
    },
    {
      "src": "https://images.unsplash.com/photo-1706788477561-aebc58c132a4?q=80&w=1600&auto=format&fit=crop",
      "alt": "A group of boats floating on water",
      "caption": "Boats off the coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1544298903-35eee5a95b4d?q=80&w=1600&auto=format&fit=crop",
      "alt": "A beach beside a coconut palm",
      "caption": "A Mozambique beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1517584623449-78bf7667d0f6?q=80&w=1600&auto=format&fit=crop",
      "alt": "Dolphins in calm water",
      "caption": "Dolphins swim along the coast"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1551523577-51f7c17957cc?q=80&w=900&auto=format&fit=crop",
      "alt": "A boat sailing on calm water",
      "caption": "Calm water off the Mozambique coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1706788477561-aebc58c132a4?q=80&w=900&auto=format&fit=crop",
      "alt": "A group of boats floating on water",
      "caption": "Boats off the coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1544298903-35eee5a95b4d?q=80&w=900&auto=format&fit=crop",
      "alt": "A beach beside a coconut palm",
      "caption": "A Mozambique beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1517584623449-78bf7667d0f6?q=80&w=900&auto=format&fit=crop",
      "alt": "Dolphins in calm water",
      "caption": "Dolphins swim along the coast"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1544298903-35eee5a95b4d?q=80&w=1600&auto=format&fit=crop",
      "alt": "A beach beside a coconut palm",
      "kicker": "Bazaruto",
      "title": "A Mozambique beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1517584623449-78bf7667d0f6?q=80&w=1600&auto=format&fit=crop",
      "alt": "Dolphins in calm water",
      "kicker": "Bazaruto",
      "title": "Dolphins swim along the coast"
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
