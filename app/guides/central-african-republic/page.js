import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Central African Republic Travel Guide: Dzanga-Sangha Gorillas & Forest Elephants | OSARE",
  description: "Plan a trip to the Central African Republic: Dzanga Bai forest elephants, western lowland gorillas, Boali Falls, Bangui and how to get there.",
  path: '/guides/central-african-republic',
})

const d = {
  "name": "Central African Republic",
  "shortName": "the Central African Republic",
  "intro": "A rainforest clearing where dozens of forest elephants gather, gorilla families you can walk to, and a country with almost no other visitors. The Central African Republic is Africa's best-kept wildlife secret.",
  "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1600",
  "heroAlt": "A forest elephant at Dzanga Sangha in the Central African Republic",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Central Africa, bordering Cameroon, Chad, Sudan, South Sudan, DR Congo and Congo"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Bangui, on the Ubangi River"
    },
    {
      "icon": "🐘",
      "title": "Top sight",
      "value": "Dzanga Bai, the forest elephant clearing"
    },
    {
      "icon": "🦍",
      "title": "Gorillas",
      "value": "Habituated western lowland gorillas at Bai Hokou"
    },
    {
      "icon": "🌳",
      "title": "Rainforest",
      "value": "Dzanga-Sangha, part of the Sangha Trinational"
    },
    {
      "icon": "💦",
      "title": "Waterfall",
      "value": "Boali Falls, about 50 m high, an hour from Bangui"
    },
    {
      "icon": "🛶",
      "title": "Culture",
      "value": "Time with the BaAka forest people"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "The drier months, roughly December to February"
    }
  ],
  "why": [
    "Dzanga-Sangha, in the far south-west, protects one of the last big stretches of Congo Basin rainforest. Its signature sight is Dzanga Bai, a mineral-rich clearing where forest elephants come out of the trees in large numbers, often with bongo antelope and other animals around them.",
    "The reserve is one of the few places on Earth where you can track habituated western lowland gorillas. More than 2,000 live in Dzanga-Sangha, and a primate habituation programme has been running at Bai Hokou for decades.",
    "You also meet the BaAka, the original forest people, who work as trackers and guides. And with so few visitors, you often have the viewing platform and the forest paths to yourself."
  ],
  "activitiesIntro": "Forest wildlife is the headline, with a big waterfall and a river capital as extras.",
  "activities": [
    {
      "icon": "🐘",
      "title": "Dzanga Bai",
      "text": "Watch forest elephants gather in the clearing from a viewing platform.",
      "color": "green"
    },
    {
      "icon": "🦍",
      "title": "Gorilla tracking",
      "text": "Walk with BaAka trackers to a habituated western lowland gorilla group at Bai Hokou.",
      "color": "green"
    },
    {
      "icon": "🐒",
      "title": "Mangabeys and monkeys",
      "text": "Follow habituated agile mangabeys and other forest primates.",
      "color": "amber"
    },
    {
      "icon": "🛶",
      "title": "Sangha River",
      "text": "Take a pirogue on the river near Bayanga.",
      "color": "blue"
    },
    {
      "icon": "🌿",
      "title": "BaAka culture",
      "text": "Join a forest walk and learn how the BaAka hunt, gather and use the forest.",
      "color": "amber"
    },
    {
      "icon": "💦",
      "title": "Boali Falls",
      "text": "See the 250 m wide curtain of water on the M'Bali River near Bangui.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Elephants, gorillas, rainforest and a big waterfall.",
  "highlights": [
    {
      "icon": "🐘",
      "title": "Forest elephants",
      "text": "Large groups gathering at Dzanga Bai."
    },
    {
      "icon": "🦍",
      "title": "Western lowland gorillas",
      "text": "Habituated groups you can visit on foot."
    },
    {
      "icon": "🐃",
      "title": "Bongo and forest buffalo",
      "text": "Shy forest antelope and buffalo around the bais."
    },
    {
      "icon": "🦜",
      "title": "African grey parrots",
      "text": "Large flocks that gather at forest clearings."
    },
    {
      "icon": "💦",
      "title": "Boali Falls",
      "text": "A 50 m drop, strongest in the rainy season."
    },
    {
      "icon": "🌅",
      "title": "Ubangi River",
      "text": "Sunset views over the river at Bangui."
    }
  ],
  "seasonsIntro": "Dzanga-Sangha is easiest in the drier months. The forest is wet for much of the year.",
  "seasons": [
    {
      "months": "December to February",
      "title": "Driest and best",
      "text": "The easiest months for forest walks and gorilla tracking."
    },
    {
      "months": "March to May",
      "title": "Rains return",
      "text": "Warmer and wetter. Forest paths get muddy."
    },
    {
      "months": "June to August",
      "title": "Wet, with breaks",
      "text": "Frequent rain. Boali Falls is at its fullest."
    },
    {
      "months": "September to November",
      "title": "Rainy",
      "text": "The wettest stretch, with high humidity in the forest."
    }
  ],
  "gettingIntro": "Everything starts in Bangui. The forest reserve is a long way south-west.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly to Bangui",
      "text": "Bangui M'Poko International Airport is the main entry point."
    },
    {
      "icon": "🚗",
      "title": "Bangui to Bayanga",
      "text": "Bayanga, the gateway to Dzanga-Sangha, is a long journey from Bangui. Your operator arranges the transfer."
    },
    {
      "icon": "🌿",
      "title": "In the reserve",
      "text": "Visitors are driven from the welcome centre to Bai Hokou (35 km) or Mongambe (16 km) on old logging roads."
    },
    {
      "icon": "🛂",
      "title": "Visa and permits",
      "text": "Arrange your visa and reserve permits ahead, ideally through your operator."
    }
  ],
  "itineraries": [
    {
      "title": "Bangui and Boali",
      "sub": "3 days",
      "days": [
        "Arrive in Bangui.",
        "Day trip to Boali Falls.",
        "Ubangi River and departure."
      ]
    },
    {
      "title": "Dzanga-Sangha Wildlife",
      "sub": "7 days",
      "days": [
        "Arrive in Bangui.",
        "Transfer to Bayanga.",
        "Dzanga Bai elephants.",
        "Gorilla tracking at Bai Hokou.",
        "BaAka forest walk.",
        "Sangha River by pirogue.",
        "Return to Bangui."
      ]
    },
    {
      "title": "Forest and Falls",
      "sub": "9 days",
      "days": [
        "Arrive in Bangui.",
        "Boali Falls.",
        "Transfer to Bayanga.",
        "Dzanga Bai.",
        "Bai Hokou gorillas.",
        "Mangabey tracking.",
        "BaAka forest walk.",
        "Return to Bangui.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Lodges are in Bayanga, simple hotels in Bangui.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Bangui hotels",
      "text": "A handful of hotels in the capital."
    },
    {
      "icon": "🛖",
      "title": "Bayanga lodges",
      "text": "Forest lodges and guesthouses near the reserve."
    },
    {
      "icon": "⛺",
      "title": "Forest camps",
      "text": "Simple camps at the gorilla and elephant sites."
    }
  ],
  "prep": [
    "Book through an operator. Independent travel here is very hard.",
    "Check current conditions with your operator before you travel.",
    "Get the vaccinations your doctor recommends, including yellow fever, and take malaria tablets.",
    "Bring light, quick-drying clothes in muted colours and waterproof boots.",
    "Carry cash in euros. Cards are not accepted outside a few hotels.",
    "Keep to the gorilla rules: a small group, a set distance and a short visit."
  ],
  "faqs": [
    {
      "q": "What is Dzanga Bai?",
      "a": "A mineral-rich forest clearing in Dzanga-Sangha where forest elephants gather in large numbers."
    },
    {
      "q": "Can I see gorillas in the Central African Republic?",
      "a": "Yes. Habituated western lowland gorillas can be visited at Bai Hokou in Dzanga-Sangha."
    },
    {
      "q": "How many gorillas live in Dzanga-Sangha?",
      "a": "More than 2,000 western lowland gorillas."
    },
    {
      "q": "Where is Boali Falls?",
      "a": "On the M'Bali River, about 62 km north-west of Bangui, roughly an hour by road."
    },
    {
      "q": "When should I go?",
      "a": "The drier months, roughly December to February, are easiest for forest walking."
    },
    {
      "q": "How do I get to Dzanga-Sangha?",
      "a": "Fly to Bangui and continue to Bayanga with your operator. It is a long journey."
    }
  ],
  "related": [
    {
      "href": "/guides/congo-drc",
      "label": "Congo-DRC Travel Guide",
      "text": "Gorillas, volcanoes and the Congo River."
    },
    {
      "href": "/guides/south-sudan",
      "label": "South Sudan Travel Guide",
      "text": "Wildlife migration and the Nile."
    },
    {
      "href": "/guides/sudan",
      "label": "Sudan Travel Guide",
      "text": "Pyramids, the Nile and the Red Sea."
    },
    {
      "href": "/guides/rwanda",
      "label": "Rwanda Travel Guide",
      "text": "Mountain gorillas and green hills."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1600",
      "alt": "A forest elephant at Dzanga Sangha in the Central African Republic",
      "caption": "Central African Republic"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Republique_Centrafricaine_-_Boali_-_Chutes_de_Boali.jpg?width=1200",
      "alt": "The Boali Falls on the Mbali River",
      "caption": "Boali Falls on the Mbali River. Photo: Sarkana, Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road through dense green rainforest",
      "caption": "Central African rainforest, photographed in Rwanda"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant at Dzanga Sangha",
      "caption": "A forest elephant at Dzanga Sangha. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
    }
  ],
  "gallery": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Republique_Centrafricaine_-_Boali_-_Chutes_de_Boali.jpg?width=1200",
      "alt": "The Boali Falls on the Mbali River",
      "caption": "Boali Falls on the Mbali River. Photo: Sarkana, Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=900&auto=format&fit=crop",
      "alt": "A road through dense green rainforest",
      "caption": "Central African rainforest, photographed in Rwanda"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant at Dzanga Sangha",
      "caption": "A forest elephant at Dzanga Sangha. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
    }
  ],
  "bands": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Republique_Centrafricaine_-_Boali_-_Chutes_de_Boali.jpg?width=1200",
      "alt": "The Boali Falls on the Mbali River",
      "kicker": "the Central African Republic",
      "title": "Boali Falls on the Mbali River. Photo: Sarkana, Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road through dense green rainforest",
      "kicker": "the Central African Republic",
      "title": "Central African rainforest, photographed in Rwanda"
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
              Central African Republic Destination Guide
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
          <GuideTripCta country="Central African Republic" links={d.links} />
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
