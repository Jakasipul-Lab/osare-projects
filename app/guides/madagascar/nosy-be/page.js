import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Nosy Be Madagascar: Islands, Whale Sharks & Beaches Guide | OSARE",
  description: "Visit Nosy Be in Madagascar: Nosy Iranja, Nosy Komba lemurs, Tanikely snorkelling, whale sharks, best time and how to get there.",
  path: '/guides/madagascar/nosy-be',
})

const d = {
  "name": "Nosy Be and the Nearby Islands",
  "shortName": "Nosy Be",
  "intro": "Nosy Be is Madagascar’s beach island, off the north-west coast. It is known as the “Perfumed Island” for its ylang-ylang, and its warm waters have islands, coral reefs, turtles, whale sharks in season and the black lemurs of Lokobe.",
  "heroImage": "https://images.unsplash.com/photo-1732003314149-d64e24695ee5?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A tropical beach seen from a hill",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Off the north-west coast of Madagascar"
    },
    {
      "icon": "🏷️",
      "title": "Name",
      "value": "“Big Island”, also the “Perfumed Island”"
    },
    {
      "icon": "🏝️",
      "title": "Islands",
      "value": "Nosy Komba, Nosy Tanikely, Nosy Iranja"
    },
    {
      "icon": "🐢",
      "title": "Marine life",
      "value": "Turtles, whale sharks and humpback whales in season"
    },
    {
      "icon": "🐒",
      "title": "Lokobe",
      "value": "A reserve with black lemurs and chameleons"
    },
    {
      "icon": "✈️",
      "title": "Access",
      "value": "Flights from Antananarivo"
    },
    {
      "icon": "🌅",
      "title": "Mont Passot",
      "value": "The island’s highest viewpoint, for sunset"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "April or May to November"
    }
  ],
  "why": [
    "Nosy Be is a good place to rest after a long overland trip. The beaches are warm and calm, and boats run to small islands where you can snorkel, see lemurs or walk across a sandbar.",
    "Wildlife is part of the island. Black lemurs live on Nosy Komba and in Lokobe, whale sharks visit from about October to December, and humpback whales pass from July to November.",
    "The dry season is the best time, with calm seas and clear water."
  ],
  "activitiesIntro": "Plan three to five nights.",
  "activities": [
    {
      "icon": "🏝️",
      "title": "Island hopping",
      "text": "Visit Nosy Komba, Tanikely and Iranja by boat.",
      "color": "blue"
    },
    {
      "icon": "🤿",
      "title": "Snorkelling and diving",
      "text": "Swim with turtles and fish.",
      "color": "blue"
    },
    {
      "icon": "🐒",
      "title": "Lemurs",
      "text": "See black lemurs on Nosy Komba and at Lokobe.",
      "color": "green"
    },
    {
      "icon": "🐋",
      "title": "Whales and whale sharks",
      "text": "Join boat trips in season.",
      "color": "amber"
    },
    {
      "icon": "🌅",
      "title": "Mont Passot",
      "text": "Watch sunset over the crater lakes.",
      "color": "amber"
    },
    {
      "icon": "🏖️",
      "title": "Beaches",
      "text": "Relax on the sand.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1732003314149-d64e24695ee5?q=80&w=800&auto=format&fit=crop",
      "alt": "A tropical beach seen from a hill",
      "caption": "A tropical beach in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1656829500356-3b6f7c3b4c65?q=80&w=800&auto=format&fit=crop",
      "alt": "A beach with blue water and trees",
      "caption": "A beach in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1602174423520-daa2d87175a0?q=80&w=800&auto=format&fit=crop",
      "alt": "People on a sailboat on the sea at sunset",
      "caption": "A boat at sunset"
    },
    {
      "src": "https://images.unsplash.com/photo-1620993464273-0f640df30b0b?q=80&w=800&auto=format&fit=crop",
      "alt": "A white and black boat on a beach",
      "caption": "A boat on the beach"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Beaches, reefs and lemurs.",
  "highlights": [
    {
      "icon": "🏝️",
      "title": "Nosy Iranja",
      "text": "Two islands joined by a sandbar."
    },
    {
      "icon": "🤿",
      "title": "Nosy Tanikely",
      "text": "A marine reserve."
    },
    {
      "icon": "🐒",
      "title": "Nosy Komba",
      "text": "Black lemurs."
    },
    {
      "icon": "🌳",
      "title": "Lokobe",
      "text": "Coastal forest."
    },
    {
      "icon": "🐋",
      "title": "Whales",
      "text": "In season."
    },
    {
      "icon": "🌺",
      "title": "Ylang-ylang",
      "text": "The island’s scent."
    }
  ],
  "seasonsIntro": "The dry months are best for beaches and boat trips.",
  "seasons": [
    {
      "months": "April to November",
      "title": "Dry season",
      "text": "Calm seas, sunshine and clear water."
    },
    {
      "months": "July to November",
      "title": "Humpback whales",
      "text": "Whales pass the coast."
    },
    {
      "months": "October to December",
      "title": "Whale sharks",
      "text": "Whale sharks visit the waters around the island."
    },
    {
      "months": "November to March",
      "title": "Rainy season",
      "text": "Hot and humid, with rain and cyclones."
    }
  ],
  "gettingIntro": "Fly to Nosy Be from Antananarivo.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Direct flights from Antananarivo to Nosy Be."
    },
    {
      "icon": "🚤",
      "title": "By boat",
      "text": "Speedboats and boats run from the mainland and to the islands."
    },
    {
      "icon": "🛵",
      "title": "On the island",
      "text": "Tuk-tuks, taxis and scooters."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most visitors can get a tourist visa on arrival or apply for an e-visa online for stays of up to 90 days. Fees apply and changed in 2026, so check the official e-visa portal."
    }
  ],
  "itineraries": [
    {
      "title": "Island Break",
      "sub": "4 days",
      "days": [
        "Arrive in Nosy Be.",
        "Nosy Komba and Tanikely.",
        "Beach day.",
        "Depart."
      ]
    },
    {
      "title": "Nosy Be Week",
      "sub": "7 days",
      "days": [
        "Arrive.",
        "Beach.",
        "Nosy Komba and Tanikely.",
        "Lokobe.",
        "Nosy Iranja.",
        "Mont Passot.",
        "Depart."
      ]
    },
    {
      "title": "Lemurs then Beach",
      "sub": "10 days",
      "days": [
        "Arrive in Antananarivo.",
        "Andasibe.",
        "Andasibe.",
        "Return.",
        "Fly to Nosy Be.",
        "Beach.",
        "Islands.",
        "Lokobe.",
        "Islands.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Beach lodges and hotels.",
  "stay": [
    {
      "icon": "🏖️",
      "title": "Beach lodges",
      "text": "Around Nosy Be."
    },
    {
      "icon": "🏨",
      "title": "Hotels",
      "text": "In Hell-Ville and on beaches."
    },
    {
      "icon": "🏝️",
      "title": "Island stays",
      "text": "On nearby islands."
    }
  ],
  "prep": [
    "Pack reef-safe sun cream and a snorkel.",
    "Book boat trips in advance.",
    "Ask your doctor about malaria prevention.",
    "Carry cash for small costs.",
    "Respect marine wildlife.",
    "Bring a light rain jacket."
  ],
  "faqs": [
    {
      "q": "Why is Nosy Be called the Perfumed Island?",
      "a": "Because of its ylang-ylang plantations."
    },
    {
      "q": "When can I see whale sharks?",
      "a": "Around October to December."
    },
    {
      "q": "When is the best time to go?",
      "a": "April or May to November."
    },
    {
      "q": "How do I get there?",
      "a": "By air from Antananarivo."
    },
    {
      "q": "Can I see lemurs?",
      "a": "Yes, on Nosy Komba and at Lokobe."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/madagascar",
      "label": "Madagascar Travel Guide",
      "text": "The whole island at a glance."
    },
    {
      "href": "/guides/madagascar/andasibe-mantadia",
      "label": "Andasibe-Mantadia",
      "text": "Indri lemurs and rainforest."
    },
    {
      "href": "/guides/madagascar/avenue-of-the-baobabs",
      "label": "Avenue of the Baobabs",
      "text": "Giant baobabs at sunset near Morondava."
    },
    {
      "href": "/guides/madagascar/isalo-national-park",
      "label": "Isalo National Park",
      "text": "Canyons, natural pools and lemurs."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1732003314149-d64e24695ee5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A tropical beach seen from a hill",
      "caption": "Nosy Be and the Nearby Islands"
    },
    {
      "src": "https://images.unsplash.com/photo-1656829500356-3b6f7c3b4c65?q=80&w=1600&auto=format&fit=crop",
      "alt": "A beach with blue water and trees",
      "caption": "A beach in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1602174423520-daa2d87175a0?q=80&w=1600&auto=format&fit=crop",
      "alt": "People on a sailboat on the sea at sunset",
      "caption": "A boat at sunset"
    },
    {
      "src": "https://images.unsplash.com/photo-1620993464273-0f640df30b0b?q=80&w=1600&auto=format&fit=crop",
      "alt": "A white and black boat on a beach",
      "caption": "A boat on the beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1656750877648-e06f4ec0e37e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lemur on Nosy Komba",
      "caption": "A lemur on Nosy Komba"
    },
    {
      "src": "https://images.unsplash.com/photo-1731939035328-8d0482c27a32?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lizard on a tree branch at Lokobe",
      "caption": "A chameleon at Lokobe"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1732003314149-d64e24695ee5?q=80&w=900&auto=format&fit=crop",
      "alt": "A tropical beach seen from a hill",
      "caption": "A tropical beach in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1656829500356-3b6f7c3b4c65?q=80&w=900&auto=format&fit=crop",
      "alt": "A beach with blue water and trees",
      "caption": "A beach in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1602174423520-daa2d87175a0?q=80&w=900&auto=format&fit=crop",
      "alt": "People on a sailboat on the sea at sunset",
      "caption": "A boat at sunset"
    },
    {
      "src": "https://images.unsplash.com/photo-1620993464273-0f640df30b0b?q=80&w=900&auto=format&fit=crop",
      "alt": "A white and black boat on a beach",
      "caption": "A boat on the beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1656750877648-e06f4ec0e37e?q=80&w=900&auto=format&fit=crop",
      "alt": "A lemur on Nosy Komba",
      "caption": "A lemur on Nosy Komba"
    },
    {
      "src": "https://images.unsplash.com/photo-1731939035328-8d0482c27a32?q=80&w=900&auto=format&fit=crop",
      "alt": "A lizard on a tree branch at Lokobe",
      "caption": "A chameleon at Lokobe"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1656750877648-e06f4ec0e37e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lemur on Nosy Komba",
      "kicker": "Nosy Be",
      "title": "A lemur on Nosy Komba"
    },
    {
      "src": "https://images.unsplash.com/photo-1731939035328-8d0482c27a32?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lizard on a tree branch at Lokobe",
      "kicker": "Nosy Be",
      "title": "A chameleon at Lokobe"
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
              href="/guides/madagascar"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Madagascar Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Madagascar Destination Guide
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
          <GuideTripCta country="Madagascar" links={d.links} />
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
              href="/guides/madagascar"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Madagascar Travel Guide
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
            href="/guides/madagascar"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Madagascar Travel Guide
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
