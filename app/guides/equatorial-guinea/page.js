import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Equatorial Guinea Travel Guide: Bioko, Malabo, Monte Alén & Corisco | OSARE",
  description: "Plan a trip to Equatorial Guinea: Bioko island and Pico Basilé, Malabo's cathedral, Monte Alén rainforest, Bata, Corisco and how to get there.",
  path: '/guides/equatorial-guinea',
})

const d = {
  "name": "Equatorial Guinea",
  "shortName": "Equatorial Guinea",
  "intro": "A volcanic island with black beaches and cloud forest, a mainland of rainforest and rivers, and Spanish colonial architecture in a country few travellers have ever heard of.",
  "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Limbe_view_with_Bioko.jpg?width=1600",
  "heroAlt": "The sea at Limbe with Bioko island in the distance",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Central Africa, on the Gulf of Guinea"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Malabo, on Bioko island"
    },
    {
      "icon": "🌋",
      "title": "Pico Basilé",
      "value": "3,011 m, the highest peak, on Bioko"
    },
    {
      "icon": "🌳",
      "title": "Monte Alén",
      "value": "About 1,400 km² of rainforest on the mainland"
    },
    {
      "icon": "🏝️",
      "title": "Islands",
      "value": "Bioko, Corisco, Annobón and the Elobey islands"
    },
    {
      "icon": "🏙️",
      "title": "Bata",
      "value": "The largest city, on the mainland coast"
    },
    {
      "icon": "🗣️",
      "title": "Language",
      "value": "Spanish, with French and Portuguese also official"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "December to February and June to August"
    }
  ],
  "why": [
    "Equatorial Guinea is a small country in two parts. Bioko, an island off the coast of Cameroon, has volcanic peaks, black and white sand beaches and forest. The mainland, Río Muni, is a land of rainforest, rivers and quiet coast.",
    "On Bioko you can climb or drive toward Pico Basilé, the tallest peak in the country, whose views reach Mount Cameroon on a clear day. Malabo has Spanish colonial buildings and a neo-Gothic cathedral. In the dry season, turtles nest on the southern beaches near Ureca.",
    "On the mainland, Monte Alén National Park protects elephants, leopards and many birds on forest trails, and Bata is the base for beach and river trips. Corisco island has quiet white sand and traditional villages."
  ],
  "activitiesIntro": "Island volcano, colonial streets, rainforest trails and beaches.",
  "activities": [
    {
      "icon": "🌋",
      "title": "Pico Basilé",
      "text": "Drive or hike up Bioko's highest peak for views over the island.",
      "color": "amber"
    },
    {
      "icon": "🏛️",
      "title": "Malabo",
      "text": "Walk past the Spanish-era cathedral and the old town.",
      "color": "amber"
    },
    {
      "icon": "🐢",
      "title": "Ureca beaches",
      "text": "Visit the southern beaches in the dry season for turtle nesting.",
      "color": "green"
    },
    {
      "icon": "🌳",
      "title": "Monte Alén",
      "text": "Follow forest trails for elephants, primates and birds.",
      "color": "green"
    },
    {
      "icon": "🏖️",
      "title": "Bata and the coast",
      "text": "Relax at the mainland beaches and visit the market.",
      "color": "blue"
    },
    {
      "icon": "🏝️",
      "title": "Corisco island",
      "text": "Reach a quiet island with white sand and traditional communities.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limb%C3%A9_(Cameroun)_-_plage_volcanique.JPG?width=1200",
      "alt": "Black volcanic sand beach at Limbe",
      "caption": "Volcanic sand at Limbe, Cameroon, the coast across from Bioko. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Cameroon_craters.jpg?width=1200",
      "alt": "Volcanic craters on Mount Cameroon",
      "caption": "Mount Cameroon, on the same volcanic line as Bioko. Photo: Wikimedia Commons, CC BY-SA"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Volcano views, colonial buildings, forest and quiet beaches.",
  "highlights": [
    {
      "icon": "🌋",
      "title": "Pico Basilé",
      "text": "The country's highest peak, often wrapped in cloud."
    },
    {
      "icon": "⛪",
      "title": "Santa Isabel Cathedral",
      "text": "A neo-Gothic landmark in Malabo."
    },
    {
      "icon": "🐢",
      "title": "Turtle beaches",
      "text": "Nesting turtles at Ureca in the dry season."
    },
    {
      "icon": "🐘",
      "title": "Monte Alén wildlife",
      "text": "Elephants, leopards and many bird species."
    },
    {
      "icon": "🏖️",
      "title": "Arena Blanca",
      "text": "A white sand beach on Bioko."
    },
    {
      "icon": "🏝️",
      "title": "Corisco",
      "text": "A quiet island in the bay."
    }
  ],
  "seasonsIntro": "The dry seasons are different on Bioko, the mainland and Annobón, so plan around where you go.",
  "seasons": [
    {
      "months": "December to February",
      "title": "Dry on Bioko and the mainland",
      "text": "One of the two best windows for Malabo, Bata and Monte Alén."
    },
    {
      "months": "March to May",
      "title": "Rains",
      "text": "Wet and humid across most of the country."
    },
    {
      "months": "June to August",
      "title": "Second dry window",
      "text": "Drier and more reliable weather, especially on Bioko."
    },
    {
      "months": "September to November",
      "title": "Rainy",
      "text": "Frequent rain. Clouds often cover Pico Basilé."
    }
  ],
  "gettingIntro": "Fly to Malabo or Bata, then travel by road, boat or domestic flight.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly to Malabo",
      "text": "Malabo is the main way into the country."
    },
    {
      "icon": "✈️",
      "title": "Malabo to Bata",
      "text": "Domestic flights link the island and the mainland several times a day."
    },
    {
      "icon": "🚤",
      "title": "Islands",
      "text": "Corisco and the Elobey islands are reached by boat from the mainland."
    },
    {
      "icon": "🛂",
      "title": "Visa and paperwork",
      "text": "Visas and local permits take time. Start early and use an operator."
    }
  ],
  "itineraries": [
    {
      "title": "Malabo Weekend",
      "sub": "3 days",
      "days": [
        "Arrive in Malabo.",
        "Cathedral, old town and seafront.",
        "Drive toward Pico Basilé, then depart."
      ]
    },
    {
      "title": "Bioko Explorer",
      "sub": "6 days",
      "days": [
        "Arrive in Malabo.",
        "Pico Basilé.",
        "Drive south to Ureca.",
        "Beach and turtle watching.",
        "Arena Blanca beach.",
        "Return to Malabo."
      ]
    },
    {
      "title": "Island and Forest",
      "sub": "9 days",
      "days": [
        "Arrive in Malabo.",
        "Pico Basilé.",
        "Southern beaches.",
        "Return to Malabo.",
        "Fly to Bata.",
        "Drive to Monte Alén.",
        "Forest trails.",
        "Bata coast.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Hotels in Malabo and Bata, simple lodges near the park.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Malabo hotels",
      "text": "Business and mid-range hotels in the capital."
    },
    {
      "icon": "🏨",
      "title": "Bata hotels",
      "text": "Hotels along the mainland coast."
    },
    {
      "icon": "🛖",
      "title": "Forest lodges",
      "text": "Simple lodging near Monte Alén."
    }
  ],
  "prep": [
    "Start the visa process early. Paperwork takes time.",
    "Check current conditions with your operator before you travel.",
    "Ask before photographing government buildings or officials.",
    "Carry your passport and copies. You may be asked to show them often.",
    "Take malaria tablets and bring a rain jacket.",
    "Bring euros or CFA francs. Cards work only in a few hotels."
  ],
  "faqs": [
    {
      "q": "Where is Equatorial Guinea?",
      "a": "On the Gulf of Guinea, between Cameroon and Gabon, with the island of Bioko off the coast."
    },
    {
      "q": "What is Pico Basilé?",
      "a": "The highest mountain in Equatorial Guinea, at about 3,011 m, on Bioko island."
    },
    {
      "q": "What language is spoken?",
      "a": "Spanish is the main official language, along with French and Portuguese."
    },
    {
      "q": "What can I see on the mainland?",
      "a": "Monte Alén National Park, Bata and the quiet coast."
    },
    {
      "q": "When is the best time to go?",
      "a": "December to February and June to August."
    },
    {
      "q": "How do I get around?",
      "a": "By domestic flights, road transfers with a driver and boats to the small islands."
    }
  ],
  "related": [
    {
      "href": "/guides/cameroon",
      "label": "Cameroon Travel Guide",
      "text": "Volcano, waterfalls and beaches."
    },
    {
      "href": "/guides/gabon",
      "label": "Gabon Travel Guide",
      "text": "Beach elephants and surfing hippos."
    },
    {
      "href": "/guides/congo-brazzaville",
      "label": "Congo-Brazzaville",
      "text": "Gorillas and the Congo River."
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
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limbe_view_with_Bioko.jpg?width=1600",
      "alt": "The sea at Limbe with Bioko island in the distance",
      "caption": "Equatorial Guinea"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limb%C3%A9_(Cameroun)_-_plage_volcanique.JPG?width=1200",
      "alt": "Black volcanic sand beach at Limbe",
      "caption": "Volcanic sand at Limbe, Cameroon, the coast across from Bioko. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Cameroon_craters.jpg?width=1200",
      "alt": "Volcanic craters on Mount Cameroon",
      "caption": "Mount Cameroon, on the same volcanic line as Bioko. Photo: Wikimedia Commons, CC BY-SA"
    },
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road through dense green rainforest",
      "caption": "Central African rainforest, photographed in Rwanda"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limbe_view_with_Bioko.jpg?width=1200",
      "alt": "The sea at Limbe with Bioko island in the distance",
      "caption": "Bioko seen across the water from Limbe, Cameroon. Photo: Wikimedia Commons, CC BY-SA"
    }
  ],
  "gallery": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limb%C3%A9_(Cameroun)_-_plage_volcanique.JPG?width=1200",
      "alt": "Black volcanic sand beach at Limbe",
      "caption": "Volcanic sand at Limbe, Cameroon, the coast across from Bioko. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Cameroon_craters.jpg?width=1200",
      "alt": "Volcanic craters on Mount Cameroon",
      "caption": "Mount Cameroon, on the same volcanic line as Bioko. Photo: Wikimedia Commons, CC BY-SA"
    },
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=900&auto=format&fit=crop",
      "alt": "A road through dense green rainforest",
      "caption": "Central African rainforest, photographed in Rwanda"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limbe_view_with_Bioko.jpg?width=1200",
      "alt": "The sea at Limbe with Bioko island in the distance",
      "caption": "Bioko seen across the water from Limbe, Cameroon. Photo: Wikimedia Commons, CC BY-SA"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road through dense green rainforest",
      "kicker": "Equatorial Guinea",
      "title": "Central African rainforest, photographed in Rwanda"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Limbe_view_with_Bioko.jpg?width=1200",
      "alt": "The sea at Limbe with Bioko island in the distance",
      "kicker": "Equatorial Guinea",
      "title": "Bioko seen across the water from Limbe, Cameroon. Photo: Wikimedia Commons, CC BY-SA"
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
              Equatorial Guinea Destination Guide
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
          <GuideTripCta country="Equatorial Guinea" links={d.links} />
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
