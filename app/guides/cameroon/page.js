import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Cameroon Travel Guide: Mount Cameroon, Lobé Falls, Waza & Kribi | OSARE",
  description: "Plan a trip to Cameroon: climb Mount Cameroon, see Lobé Falls drop into the Atlantic, Waza wildlife, Limbe and Kribi beaches and how to get there.",
  path: '/guides/cameroon',
})

const d = {
  "name": "Cameroon",
  "shortName": "Cameroon",
  "intro": "Africa in miniature: a volcano above the sea, a waterfall that drops straight into the Atlantic, black and golden beaches, lion and elephant country in the north and rainforest gorillas in the east.",
  "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Les_chutes_de_la_lob%C3%A9_kribi_cameroon1.jpg?width=1600",
  "heroAlt": "Lobé Falls dropping into the Atlantic Ocean near Kribi, Cameroon",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "West-Central Africa, on the Gulf of Guinea"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Yaoundé, with Douala as the main port and air hub"
    },
    {
      "icon": "🌋",
      "title": "Mount Cameroon",
      "value": "An active volcano, about 4,040 m, the highest peak in West and Central Africa"
    },
    {
      "icon": "💦",
      "title": "Lobé Falls",
      "value": "Near Kribi, among the few waterfalls that drop directly into the ocean"
    },
    {
      "icon": "🏖️",
      "title": "Beaches",
      "value": "Black volcanic sand at Limbe, golden sand at Kribi"
    },
    {
      "icon": "🦒",
      "title": "Waza",
      "value": "Savannah park in the far north, founded in 1934"
    },
    {
      "icon": "🗣️",
      "title": "Languages",
      "value": "French and English"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "November to February, with the dry season running to April or later in the north"
    }
  ],
  "why": [
    "Cameroon packs a lot into one country. On the coast you can climb Mount Cameroon, the highest volcano in the region, then spend the afternoon on the black sand beaches of Limbe. Further south, Kribi has golden beaches and the Lobé Falls, where the river drops directly into the Atlantic.",
    "Inland the country changes completely. The north has Waza National Park, with elephants, giraffes, lions and many birds, while the rainforest of the east protects western lowland gorillas at Lobéké. In between are the western highlands, with waterfalls, crater lakes and the royal town of Foumban.",
    "Almost nobody visits, so the beaches are empty and the falls, parks and markets are free of crowds. Cameroon is for travellers who want variety and are happy to travel with a local operator."
  ],
  "activitiesIntro": "A volcano, two coasts, savannah wildlife and highland culture.",
  "activities": [
    {
      "icon": "🌋",
      "title": "Climb Mount Cameroon",
      "text": "A multi-day trek from Buea through forest and grassland to the summit crater area.",
      "color": "amber"
    },
    {
      "icon": "💦",
      "title": "Lobé Falls",
      "text": "A half-day trip from Kribi to the falls that empty into the sea, with a beach picnic.",
      "color": "blue"
    },
    {
      "icon": "🏖️",
      "title": "Limbe and Kribi",
      "text": "Swim, eat grilled fish and watch fishing boats come in on two very different beaches.",
      "color": "blue"
    },
    {
      "icon": "🦒",
      "title": "Waza safari",
      "text": "Look for elephants, giraffes, lions and birds in the dry season.",
      "color": "green"
    },
    {
      "icon": "🦍",
      "title": "Gorillas at Lobéké",
      "text": "Track western lowland gorillas in the forests of the south-east.",
      "color": "green"
    },
    {
      "icon": "👑",
      "title": "Foumban",
      "text": "Visit the sultan's palace and the craft workshops of the western highlands.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Elephants_around_tree_in_Waza,_Cameroon.jpg?width=1200",
      "alt": "Elephants gathered around a tree in Waza National Park",
      "caption": "Elephants in Waza National Park. Photo: Amcaja, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limb%C3%A9_(Cameroun)_-_plage_volcanique.JPG?width=1200",
      "alt": "Black volcanic sand beach at Limbe",
      "caption": "Volcanic sand beach at Limbe. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Cameroon_craters.jpg?width=1200",
      "alt": "Volcanic craters on Mount Cameroon",
      "caption": "Craters on Mount Cameroon. Photo: Wikimedia Commons, CC BY-SA"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Volcano, waterfalls, beaches and wildlife.",
  "highlights": [
    {
      "icon": "🌋",
      "title": "Mount Cameroon",
      "text": "An active volcano rising straight from the coast."
    },
    {
      "icon": "💦",
      "title": "Lobé Falls",
      "text": "A river that drops into the Atlantic Ocean."
    },
    {
      "icon": "🌴",
      "title": "Limbe Botanic Garden",
      "text": "A garden founded in 1892 with views of the mountain."
    },
    {
      "icon": "🦒",
      "title": "Waza wildlife",
      "text": "Elephants, giraffes, lions and birds on open savannah."
    },
    {
      "icon": "🦍",
      "title": "Lobéké gorillas",
      "text": "Western lowland gorillas in the south-eastern rainforest."
    },
    {
      "icon": "🎭",
      "title": "Foumban crafts",
      "text": "Royal palace, bronze work, carving and weaving."
    }
  ],
  "seasonsIntro": "The dry months from November to February are best for most of the country. The south coast is wet for much of the year.",
  "seasons": [
    {
      "months": "November to February",
      "title": "Best overall",
      "text": "Clear skies, easier roads and good conditions for the Mount Cameroon trek and Waza."
    },
    {
      "months": "March to April",
      "title": "Hot and dry in the north",
      "text": "Waza animals gather at the water sources. The coast gets warmer and more humid."
    },
    {
      "months": "May to October",
      "title": "Rainy season",
      "text": "Heavy rain on the coast and in the highlands. Waterfalls are at their fullest."
    },
    {
      "months": "July to August",
      "title": "Wettest on the coast",
      "text": "Limbe and Buea see days of rain, so plan indoor time and a waterproof jacket."
    }
  ],
  "gettingIntro": "Fly into Douala or Yaoundé and continue by road or domestic flight.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly to Douala",
      "text": "Douala International Airport is the main air hub, with flights from Europe, West Africa and Nairobi."
    },
    {
      "icon": "✈️",
      "title": "Fly to Yaoundé",
      "text": "Yaoundé Nsimalen International Airport is about 20 km south of the capital."
    },
    {
      "icon": "🚗",
      "title": "Road transfers",
      "text": "Limbe and Buea are within a few hours of Douala. Kribi is about 3 to 4 hours south. Hire a driver through your operator."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "Most visitors need a visa. Confirm the current rules before you book."
    }
  ],
  "itineraries": [
    {
      "title": "Coast Weekend",
      "sub": "3 days",
      "days": [
        "Arrive in Douala and drive to Limbe.",
        "Botanic garden and black sand beach.",
        "Return to Douala."
      ]
    },
    {
      "title": "Volcano and Falls",
      "sub": "7 days",
      "days": [
        "Arrive in Douala.",
        "Drive to Buea.",
        "Mount Cameroon trek, day 1.",
        "Mount Cameroon trek, day 2.",
        "Down to Limbe.",
        "Drive to Kribi.",
        "Lobé Falls, then depart."
      ]
    },
    {
      "title": "North to South",
      "sub": "10 days",
      "days": [
        "Arrive in Douala.",
        "Fly north to Garoua.",
        "Waza National Park.",
        "Waza game drives.",
        "Return south.",
        "Yaoundé city tour.",
        "Foumban.",
        "Drive to Kribi.",
        "Lobé Falls and beach.",
        "Depart from Douala."
      ]
    }
  ],
  "stayIntro": "Beach hotels on the coast, simple hotels inland and lodges near the parks.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "Mid-range hotels in Douala and Yaoundé."
    },
    {
      "icon": "🏖️",
      "title": "Beach hotels",
      "text": "Resorts and guesthouses in Limbe and Kribi."
    },
    {
      "icon": "⛺",
      "title": "Park lodges",
      "text": "Basic lodges and camps near Waza and the trekking bases."
    }
  ],
  "prep": [
    "Check visa and yellow fever certificate rules before you book.",
    "Check current conditions with your operator before you travel, especially for the north and west.",
    "Take malaria tablets and the vaccinations your doctor recommends.",
    "Pack a waterproof jacket for the coast and warm layers for Mount Cameroon.",
    "Carry cash in CFA francs. Cards work only in a few hotels.",
    "Learn a few words of French. English is widely used in the south-west."
  ],
  "faqs": [
    {
      "q": "What is Cameroon known for?",
      "a": "Mount Cameroon, Lobé Falls, the beaches of Limbe and Kribi, Waza National Park and its mix of French and English culture."
    },
    {
      "q": "What are Lobé Falls?",
      "a": "A set of waterfalls near Kribi where the Lobé River drops directly into the Atlantic Ocean."
    },
    {
      "q": "How high is Mount Cameroon?",
      "a": "About 4,040 m. It is an active volcano and the highest peak in West and Central Africa."
    },
    {
      "q": "When is Waza National Park open?",
      "a": "Roughly November to June, with the best wildlife viewing in the dry months."
    },
    {
      "q": "What is the best time to visit Cameroon?",
      "a": "November to February for most of the country."
    },
    {
      "q": "Which languages are spoken?",
      "a": "French and English, along with many local languages."
    }
  ],
  "related": [
    {
      "href": "/guides/central-african-republic",
      "label": "Central African Republic",
      "text": "Forest elephants and lowland gorillas."
    },
    {
      "href": "/guides/congo-drc",
      "label": "Congo-DRC Travel Guide",
      "text": "Gorillas, volcanoes and the Congo River."
    },
    {
      "href": "/guides/rwanda",
      "label": "Rwanda Travel Guide",
      "text": "Mountain gorillas and green hills."
    },
    {
      "href": "/guides/sudan",
      "label": "Sudan Travel Guide",
      "text": "Pyramids, the Nile and the Red Sea."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Les_chutes_de_la_lob%C3%A9_kribi_cameroon1.jpg?width=1600",
      "alt": "Lobé Falls dropping into the Atlantic Ocean near Kribi, Cameroon",
      "caption": "Cameroon"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Elephants_around_tree_in_Waza,_Cameroon.jpg?width=1200",
      "alt": "Elephants gathered around a tree in Waza National Park",
      "caption": "Elephants in Waza National Park. Photo: Amcaja, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limb%C3%A9_(Cameroun)_-_plage_volcanique.JPG?width=1200",
      "alt": "Black volcanic sand beach at Limbe",
      "caption": "Volcanic sand beach at Limbe. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Cameroon_craters.jpg?width=1200",
      "alt": "Volcanic craters on Mount Cameroon",
      "caption": "Craters on Mount Cameroon. Photo: Wikimedia Commons, CC BY-SA"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Cameroon_view_from_Buea_(Soppo).jpg?width=1200",
      "alt": "Mount Cameroon seen from Buea",
      "caption": "Mount Cameroon from Buea. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Down_Beach_Limb%C3%A9_vue_a%C3%A9rienne_-_Ndongere_-_R%C3%A9gion_du_Sud-Ouest_-_Cameroun.jpg?width=1200",
      "alt": "Aerial view of Down Beach in Limbe",
      "caption": "Down Beach, Limbe, from above. Photo: Ndongere, Wikimedia Commons"
    }
  ],
  "gallery": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Elephants_around_tree_in_Waza,_Cameroon.jpg?width=1200",
      "alt": "Elephants gathered around a tree in Waza National Park",
      "caption": "Elephants in Waza National Park. Photo: Amcaja, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limb%C3%A9_(Cameroun)_-_plage_volcanique.JPG?width=1200",
      "alt": "Black volcanic sand beach at Limbe",
      "caption": "Volcanic sand beach at Limbe. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Cameroon_craters.jpg?width=1200",
      "alt": "Volcanic craters on Mount Cameroon",
      "caption": "Craters on Mount Cameroon. Photo: Wikimedia Commons, CC BY-SA"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Cameroon_view_from_Buea_(Soppo).jpg?width=1200",
      "alt": "Mount Cameroon seen from Buea",
      "caption": "Mount Cameroon from Buea. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Down_Beach_Limb%C3%A9_vue_a%C3%A9rienne_-_Ndongere_-_R%C3%A9gion_du_Sud-Ouest_-_Cameroun.jpg?width=1200",
      "alt": "Aerial view of Down Beach in Limbe",
      "caption": "Down Beach, Limbe, from above. Photo: Ndongere, Wikimedia Commons"
    }
  ],
  "bands": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Cameroon_view_from_Buea_(Soppo).jpg?width=1200",
      "alt": "Mount Cameroon seen from Buea",
      "kicker": "Cameroon",
      "title": "Mount Cameroon from Buea. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Down_Beach_Limb%C3%A9_vue_a%C3%A9rienne_-_Ndongere_-_R%C3%A9gion_du_Sud-Ouest_-_Cameroun.jpg?width=1200",
      "alt": "Aerial view of Down Beach in Limbe",
      "kicker": "Cameroon",
      "title": "Down Beach, Limbe, from above. Photo: Ndongere, Wikimedia Commons"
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
              Cameroon Destination Guide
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
          <GuideTripCta country="Cameroon" links={d.links} />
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
