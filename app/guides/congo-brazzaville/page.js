import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Congo-Brazzaville Travel Guide: Odzala Gorillas, Brazzaville & Pointe-Noire | OSARE",
  description: "Plan a trip to the Republic of the Congo: Odzala-Kokoua gorillas, Nouabalé-Ndoki, Brazzaville, Pointe-Noire's beaches and how to get there.",
  path: '/guides/congo-brazzaville',
})

const d = {
  "name": "Congo-Brazzaville",
  "shortName": "Congo-Brazzaville",
  "intro": "A rainforest country on the Congo River with western lowland gorillas, forest elephants and a lively music capital. Odzala-Kokoua is one of the great Central African wildlife destinations.",
  "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1600",
  "heroAlt": "A forest elephant in the Congo Basin rainforest",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Central Africa, on the west bank of the Congo River"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Brazzaville, a UNESCO City of Music"
    },
    {
      "icon": "🦍",
      "title": "Odzala-Kokoua",
      "value": "13,500 km² of rainforest with western lowland gorillas"
    },
    {
      "icon": "🌳",
      "title": "Nouabalé-Ndoki",
      "value": "A remote, intact forest in the far north"
    },
    {
      "icon": "🏖️",
      "title": "Pointe-Noire",
      "value": "Atlantic port city with the Côte Sauvage beach"
    },
    {
      "icon": "🌉",
      "title": "Brazzaville",
      "value": "Green-roofed basilica and a lively riverfront"
    },
    {
      "icon": "🗣️",
      "title": "Language",
      "value": "French, with CFA francs as currency"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to September"
    }
  ],
  "why": [
    "The Republic of the Congo, often called Congo-Brazzaville, is mostly forest. Odzala-Kokoua National Park covers about 13,500 km² of primary rainforest and is home to a healthy population of western lowland gorillas, forest elephants and chimpanzees.",
    "In the far north, Nouabalé-Ndoki is one of the most intact forest ecosystems in the Congo Basin. Closer to the capital, the Lésio-Louna reserve offers a short trip to see primates.",
    "The cities have their own pull. Brazzaville sits on the Congo River opposite Kinshasa, with a famous basilica and a strong music scene, while Pointe-Noire on the Atlantic is the home of La Sape, the fashion culture of the Sapeurs, and has beaches and a gorge nearby."
  ],
  "activitiesIntro": "Forest wildlife in the north, culture and beaches in the cities.",
  "activities": [
    {
      "icon": "🦍",
      "title": "Gorilla tracking at Odzala",
      "text": "Walk to habituated western lowland gorilla families in the forest.",
      "color": "green"
    },
    {
      "icon": "🐘",
      "title": "Forest clearings",
      "text": "Watch elephants, buffalo and antelope at the bais, the forest clearings.",
      "color": "green"
    },
    {
      "icon": "🌳",
      "title": "Nouabalé-Ndoki",
      "text": "Take a research-style trip into one of the Congo Basin's most intact forests.",
      "color": "amber"
    },
    {
      "icon": "🏛️",
      "title": "Brazzaville",
      "text": "Visit the Basilique Sainte-Anne, the riverfront and the music clubs.",
      "color": "amber"
    },
    {
      "icon": "🏖️",
      "title": "Pointe-Noire",
      "text": "Spend a day on the Côte Sauvage beach and see the Diosso Gorge nearby.",
      "color": "blue"
    },
    {
      "icon": "🐒",
      "title": "Lésio-Louna",
      "text": "A short trip north of Brazzaville to meet primates.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=800&auto=format&fit=crop",
      "alt": "A road through dense green rainforest",
      "caption": "Central African rainforest, photographed in Rwanda"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Brazzaville,_Republic_of_the_Congo.jpg?width=1200",
      "alt": "A satellite photo of Brazzaville on the Congo River",
      "caption": "Brazzaville on the Congo River, seen from space. Photo: NASA astronaut, Wikimedia Commons"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Gorillas, forest elephants, the river and the coast.",
  "highlights": [
    {
      "icon": "🦍",
      "title": "Lowland gorillas",
      "text": "Habituated groups in Odzala-Kokoua."
    },
    {
      "icon": "🐘",
      "title": "Forest elephants",
      "text": "Gathering at forest clearings."
    },
    {
      "icon": "⛪",
      "title": "Basilique Sainte-Anne",
      "text": "Brazzaville's landmark with a green roof."
    },
    {
      "icon": "🌊",
      "title": "The Congo River",
      "text": "Wide river views at Brazzaville."
    },
    {
      "icon": "🏖️",
      "title": "Côte Sauvage",
      "text": "Pointe-Noire's beach on the Atlantic."
    },
    {
      "icon": "👔",
      "title": "La Sape",
      "text": "The elegant dress culture of the Sapeurs."
    }
  ],
  "seasonsIntro": "Weather varies between north and south. June to September is the drier period.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Drier months",
      "text": "The easiest period for travel and forest walking."
    },
    {
      "months": "October to November",
      "title": "Rains return",
      "text": "More showers in the forest and on the coast."
    },
    {
      "months": "December to February",
      "title": "Short dry spell",
      "text": "A second, shorter dry period in many areas."
    },
    {
      "months": "March to May",
      "title": "Wet season",
      "text": "Heavy rain and muddy roads in the interior."
    }
  ],
  "gettingIntro": "Fly into Brazzaville or Pointe-Noire. The forest parks use charter flights.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly to Brazzaville",
      "text": "Maya-Maya Airport is the main entry point."
    },
    {
      "icon": "✈️",
      "title": "Fly to Pointe-Noire",
      "text": "Agostinho-Neto International Airport serves the coast."
    },
    {
      "icon": "🛩️",
      "title": "To Odzala",
      "text": "Visitors usually take a charter flight from Brazzaville to the lodges in Odzala-Kokoua."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "A visa and sometimes a letter of invitation are required. Your operator can arrange both."
    }
  ],
  "itineraries": [
    {
      "title": "Brazzaville Weekend",
      "sub": "3 days",
      "days": [
        "Arrive in Brazzaville.",
        "Basilica, markets and the riverfront.",
        "Music evening, then depart."
      ]
    },
    {
      "title": "Odzala Gorilla Trip",
      "sub": "7 days",
      "days": [
        "Arrive in Brazzaville.",
        "Charter flight to Odzala-Kokoua.",
        "Gorilla tracking.",
        "Forest clearing and elephants.",
        "Forest walk.",
        "Fly back to Brazzaville.",
        "Depart."
      ]
    },
    {
      "title": "Coast and Forest",
      "sub": "10 days",
      "days": [
        "Arrive in Brazzaville.",
        "Charter flight to Odzala.",
        "Gorilla tracking.",
        "Second gorilla day.",
        "Return to Brazzaville.",
        "Train or flight to Pointe-Noire.",
        "Côte Sauvage beach.",
        "Diosso Gorge.",
        "Free day in Pointe-Noire.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Lodges in the forest, hotels in the two cities.",
  "stay": [
    {
      "icon": "🛖",
      "title": "Forest lodges",
      "text": "Small, remote lodges in Odzala-Kokoua."
    },
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "Hotels in Brazzaville and Pointe-Noire."
    },
    {
      "icon": "🏖️",
      "title": "Beach hotels",
      "text": "Seafront hotels near the Côte Sauvage."
    }
  ],
  "prep": [
    "Ask your operator to arrange the visa and any invitation letter.",
    "Check current conditions with your operator before you travel.",
    "Get a yellow fever certificate and take malaria tablets.",
    "Pack light, quick-drying clothes and waterproof boots for the forest.",
    "Carry cash in CFA francs or euros. Cards work mostly in the two cities.",
    "Keep gorilla visits short and follow the guides' distance rules."
  ],
  "faqs": [
    {
      "q": "What is Congo-Brazzaville known for?",
      "a": "Odzala-Kokoua and Nouabalé-Ndoki national parks, western lowland gorillas, Brazzaville and the Congo River."
    },
    {
      "q": "Is this the same as DR Congo?",
      "a": "No. The Republic of the Congo (Brazzaville) is a separate country on the west bank of the river, across from the Democratic Republic of the Congo (Kinshasa)."
    },
    {
      "q": "Where can I see gorillas?",
      "a": "In Odzala-Kokoua National Park, with habituated western lowland gorilla families."
    },
    {
      "q": "How do I get to Odzala?",
      "a": "By charter flight from Brazzaville."
    },
    {
      "q": "When is the best time to go?",
      "a": "June to September, when it is drier."
    },
    {
      "q": "What is La Sape?",
      "a": "A fashion culture of elegantly dressed men called Sapeurs, strongest in Brazzaville and Pointe-Noire."
    }
  ],
  "related": [
    {
      "href": "/guides/congo-drc",
      "label": "Congo-DRC Travel Guide",
      "text": "Gorillas, volcanoes and the Congo River."
    },
    {
      "href": "/guides/gabon",
      "label": "Gabon Travel Guide",
      "text": "Beach elephants and surfing hippos."
    },
    {
      "href": "/guides/central-african-republic",
      "label": "Central African Republic",
      "text": "Forest elephants and lowland gorillas."
    },
    {
      "href": "/guides/cameroon",
      "label": "Cameroon Travel Guide",
      "text": "Volcano, waterfalls and beaches."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1600",
      "alt": "A forest elephant in the Congo Basin rainforest",
      "caption": "Congo-Brazzaville"
    },
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road through dense green rainforest",
      "caption": "Central African rainforest, photographed in Rwanda"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Brazzaville,_Republic_of_the_Congo.jpg?width=1200",
      "alt": "A satellite photo of Brazzaville on the Congo River",
      "caption": "Brazzaville on the Congo River, seen from space. Photo: NASA astronaut, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Congo_River_View_from_the_Top.jpg?width=1200",
      "alt": "A view over the Congo River",
      "caption": "The Congo River. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant at Dzanga Sangha",
      "caption": "A forest elephant at Dzanga Sangha, Central African Republic. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=900&auto=format&fit=crop",
      "alt": "A road through dense green rainforest",
      "caption": "Central African rainforest, photographed in Rwanda"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Brazzaville,_Republic_of_the_Congo.jpg?width=1200",
      "alt": "A satellite photo of Brazzaville on the Congo River",
      "caption": "Brazzaville on the Congo River, seen from space. Photo: NASA astronaut, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Congo_River_View_from_the_Top.jpg?width=1200",
      "alt": "A view over the Congo River",
      "caption": "The Congo River. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant at Dzanga Sangha",
      "caption": "A forest elephant at Dzanga Sangha, Central African Republic. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
    }
  ],
  "bands": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Congo_River_View_from_the_Top.jpg?width=1200",
      "alt": "A view over the Congo River",
      "kicker": "Congo-Brazzaville",
      "title": "The Congo River. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant at Dzanga Sangha",
      "kicker": "Congo-Brazzaville",
      "title": "A forest elephant at Dzanga Sangha, Central African Republic. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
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
              Congo-Brazzaville Destination Guide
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
          <GuideTripCta country="Congo-Brazzaville" links={d.links} />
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
