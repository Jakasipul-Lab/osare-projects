import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Gabon Travel Guide: Loango, Surfing Hippos, Lopé & Pongara | OSARE",
  description: "Plan a trip to Gabon: Loango National Park's beach elephants and surfing hippos, Lopé mandrills, Pongara turtles, Libreville and how to get there.",
  path: '/guides/gabon',
})

const d = {
  "name": "Gabon",
  "shortName": "Gabon",
  "intro": "Rainforest that meets the ocean. Elephants walk along empty beaches, hippos play in the surf, mandrills gather in their hundreds and almost nobody is there to see it.",
  "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Gabon_Loango_National_Park_View_of_Lodge_from_water.jpeg?width=1600",
  "heroAlt": "A lodge seen from the water at Loango National Park, Gabon",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Central Africa, on the Atlantic coast, straddling the equator"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Libreville, on the Gabon Estuary"
    },
    {
      "icon": "🦛",
      "title": "Loango",
      "value": "About 1,550 km², known for surfing hippos and beach elephants"
    },
    {
      "icon": "🐒",
      "title": "Lopé",
      "value": "About 4,900 km², UNESCO site famous for mandrills"
    },
    {
      "icon": "🐢",
      "title": "Pongara",
      "value": "Near Libreville, with turtle nesting beaches"
    },
    {
      "icon": "🌳",
      "title": "National parks",
      "value": "13 national parks, created in 2002"
    },
    {
      "icon": "🗣️",
      "title": "Language",
      "value": "French, with CFA francs as currency"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to September, the main dry season"
    }
  ],
  "why": [
    "Gabon is often called Africa's last Eden. About 13 national parks protect rainforest, savannah and a long, empty Atlantic coastline, and a large share of the country is still untouched forest.",
    "Loango National Park is the headline. It is one of the few places on the planet where rainforest meets the ocean, so you can see forest elephants and buffalo on the beach, hippos running into the surf and humpback whales offshore in season.",
    "Further inland, Lopé offers savannah and forest with large troops of mandrills, while Pongara, a short boat ride from Libreville, has beaches where leatherback turtles nest. Few travellers come, so you see all of this without queues."
  ],
  "activitiesIntro": "Wildlife on the beach, in the forest and on the water.",
  "activities": [
    {
      "icon": "🦛",
      "title": "Surfing hippos at Loango",
      "text": "Walk or boat along the coast to look for hippos in the surf and elephants on the sand.",
      "color": "blue"
    },
    {
      "icon": "🦍",
      "title": "Gorillas and primates",
      "text": "Track western lowland gorillas and other primates in the forests of Loango.",
      "color": "green"
    },
    {
      "icon": "🐒",
      "title": "Mandrills at Lopé",
      "text": "Look for huge mandrill troops in the forest and savannah of Lopé.",
      "color": "amber"
    },
    {
      "icon": "🐢",
      "title": "Turtle nesting at Pongara",
      "text": "Visit the beaches between roughly November and March, when leatherbacks come ashore.",
      "color": "green"
    },
    {
      "icon": "🐋",
      "title": "Whale watching",
      "text": "Join a boat trip for humpback whales and dolphins in season.",
      "color": "blue"
    },
    {
      "icon": "🏛️",
      "title": "Libreville",
      "text": "Walk the seafront, the cathedral and the busy markets of the capital.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant in the Congo Basin forests",
      "caption": "A forest elephant at Dzanga Sangha, Central African Republic. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Libreville_beachfront_1.JPG?width=1200",
      "alt": "The beachfront at Libreville",
      "caption": "Libreville beachfront. Photo: Manuel Dohmen, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Libreville.jpg?width=1200",
      "alt": "Aerial view of the seafront boulevard in Libreville",
      "caption": "Seafront boulevard, Libreville. Photo: Delrick Trevor, Wikimedia Commons"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Beach elephants, surf, forest primates and turtles.",
  "highlights": [
    {
      "icon": "🐘",
      "title": "Beach elephants",
      "text": "Forest elephants walking along the shore at Loango."
    },
    {
      "icon": "🦛",
      "title": "Surfing hippos",
      "text": "Hippos that run into the Atlantic surf."
    },
    {
      "icon": "🐒",
      "title": "Mandrills",
      "text": "The world's largest monkeys, in big troops at Lopé."
    },
    {
      "icon": "🐢",
      "title": "Leatherback turtles",
      "text": "Nesting on Pongara's beaches between November and March."
    },
    {
      "icon": "🐋",
      "title": "Humpback whales",
      "text": "Passing the coast in season."
    },
    {
      "icon": "🌅",
      "title": "Libreville waterfront",
      "text": "Sunset on the estuary and fresh seafood."
    }
  ],
  "seasonsIntro": "Gabon has a dry and a wet season. June to September is the main dry season.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Main dry season",
      "text": "The best months for walking, game viewing and whale watching."
    },
    {
      "months": "October to November",
      "title": "Rains begin",
      "text": "Showers return, but wildlife viewing is still good."
    },
    {
      "months": "December to January",
      "title": "Short dry break",
      "text": "Good weather and turtle nesting at Pongara from November to March."
    },
    {
      "months": "February to April",
      "title": "Long wet season",
      "text": "The wettest months, with heavy rain and muddy forest tracks."
    }
  ],
  "gettingIntro": "Fly into Libreville, then continue to the parks by road, boat or light aircraft.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly to Libreville",
      "text": "Léon-Mba International Airport has flights from Paris and across Africa."
    },
    {
      "icon": "🚤",
      "title": "Pongara",
      "text": "Pongara is a short boat ride across the estuary from Libreville."
    },
    {
      "icon": "✈️",
      "title": "Loango",
      "text": "Loango is reached by flight to Port-Gentil or Omboué, then boat or road to the lodges."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "Most visitors need a visa. Confirm the current rules before you book."
    }
  ],
  "itineraries": [
    {
      "title": "Libreville and Pongara",
      "sub": "4 days",
      "days": [
        "Arrive in Libreville.",
        "Cross to Pongara National Park.",
        "Beach walk and turtle watching.",
        "Return and depart."
      ]
    },
    {
      "title": "Loango Wildlife",
      "sub": "7 days",
      "days": [
        "Arrive in Libreville.",
        "Fly to Port-Gentil and transfer to Loango.",
        "Beach walk for elephants.",
        "Boat trip and hippo viewing.",
        "Forest walk for gorillas.",
        "Whale or turtle watching.",
        "Return to Libreville."
      ]
    },
    {
      "title": "Coast and Forest",
      "sub": "10 days",
      "days": [
        "Arrive in Libreville.",
        "Pongara National Park.",
        "Return to Libreville.",
        "Travel to Loango.",
        "Beach elephants.",
        "Surfing hippos.",
        "Gorilla tracking.",
        "Travel to Lopé.",
        "Mandrills and savannah.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Eco-lodges in the parks and hotels in Libreville.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Libreville hotels",
      "text": "Mid-range and business hotels in the capital."
    },
    {
      "icon": "🛖",
      "title": "Eco-lodges",
      "text": "Lodges and tented camps in Loango, Pongara and Lopé."
    },
    {
      "icon": "🏖️",
      "title": "Beach camps",
      "text": "Simple camps near the nesting beaches."
    }
  ],
  "prep": [
    "Check visa rules and the yellow fever certificate requirement before you book.",
    "Check current conditions with your operator before you travel.",
    "Take malaria tablets and insect repellent.",
    "Bring light long sleeves, a rain jacket and sturdy shoes for forest walks.",
    "Carry cash in CFA francs or euros. Cards work mainly in Libreville.",
    "Book park transfers and lodges in advance. Many lodges are small."
  ],
  "faqs": [
    {
      "q": "What are the surfing hippos?",
      "a": "Hippos at Loango that run into the Atlantic surf along the park's beaches."
    },
    {
      "q": "Where can I see elephants on the beach?",
      "a": "At Loango National Park, where forest elephants walk along the shore."
    },
    {
      "q": "What is Gabon known for?",
      "a": "Rainforest national parks, beach elephants, surfing hippos, mandrills and nesting turtles."
    },
    {
      "q": "When is the best time to visit Gabon?",
      "a": "June to September, the main dry season."
    },
    {
      "q": "When do turtles nest at Pongara?",
      "a": "Roughly November to March."
    },
    {
      "q": "How do I get to Loango?",
      "a": "Fly to Libreville, then on to Port-Gentil or Omboué, followed by a boat or road transfer."
    }
  ],
  "related": [
    {
      "href": "/guides/cameroon",
      "label": "Cameroon Travel Guide",
      "text": "Volcano, waterfalls and beaches."
    },
    {
      "href": "/guides/congo-brazzaville",
      "label": "Congo-Brazzaville",
      "text": "Gorillas and the Congo River."
    },
    {
      "href": "/guides/equatorial-guinea",
      "label": "Equatorial Guinea",
      "text": "Island volcano and rainforest."
    },
    {
      "href": "/guides/central-african-republic",
      "label": "Central African Republic",
      "text": "Forest elephants and lowland gorillas."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gabon_Loango_National_Park_View_of_Lodge_from_water.jpeg?width=1600",
      "alt": "A lodge seen from the water at Loango National Park, Gabon",
      "caption": "Gabon"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant in the Congo Basin forests",
      "caption": "A forest elephant at Dzanga Sangha, Central African Republic. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Libreville_beachfront_1.JPG?width=1200",
      "alt": "The beachfront at Libreville",
      "caption": "Libreville beachfront. Photo: Manuel Dohmen, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Libreville.jpg?width=1200",
      "alt": "Aerial view of the seafront boulevard in Libreville",
      "caption": "Seafront boulevard, Libreville. Photo: Delrick Trevor, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cathedral_of_Saint-Marie,_Libreville.jpg?width=1200",
      "alt": "The Cathedral of Saint-Marie in Libreville",
      "caption": "Cathedral of Saint-Marie, Libreville. Photo: Wikimedia Commons, CC BY 2.0"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gabon_Loango_National_Park_View_of_Lodge_from_water.jpeg?width=1200",
      "alt": "A lodge seen from the water at Loango National Park",
      "caption": "Loango National Park. Photo: Kurt Dundy, Wikimedia Commons, CC BY 3.0"
    }
  ],
  "gallery": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant in the Congo Basin forests",
      "caption": "A forest elephant at Dzanga Sangha, Central African Republic. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Libreville_beachfront_1.JPG?width=1200",
      "alt": "The beachfront at Libreville",
      "caption": "Libreville beachfront. Photo: Manuel Dohmen, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Libreville.jpg?width=1200",
      "alt": "Aerial view of the seafront boulevard in Libreville",
      "caption": "Seafront boulevard, Libreville. Photo: Delrick Trevor, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cathedral_of_Saint-Marie,_Libreville.jpg?width=1200",
      "alt": "The Cathedral of Saint-Marie in Libreville",
      "caption": "Cathedral of Saint-Marie, Libreville. Photo: Wikimedia Commons, CC BY 2.0"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gabon_Loango_National_Park_View_of_Lodge_from_water.jpeg?width=1200",
      "alt": "A lodge seen from the water at Loango National Park",
      "caption": "Loango National Park. Photo: Kurt Dundy, Wikimedia Commons, CC BY 3.0"
    }
  ],
  "bands": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cathedral_of_Saint-Marie,_Libreville.jpg?width=1200",
      "alt": "The Cathedral of Saint-Marie in Libreville",
      "kicker": "Gabon",
      "title": "Cathedral of Saint-Marie, Libreville. Photo: Wikimedia Commons, CC BY 2.0"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gabon_Loango_National_Park_View_of_Lodge_from_water.jpeg?width=1200",
      "alt": "A lodge seen from the water at Loango National Park",
      "kicker": "Gabon",
      "title": "Loango National Park. Photo: Kurt Dundy, Wikimedia Commons, CC BY 3.0"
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
              ← All Travel Guides
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Gabon Destination Guide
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
          <GuideTripCta country="Gabon" links={d.links} />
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
              All Travel Guides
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
            ← Back to all travel guides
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
