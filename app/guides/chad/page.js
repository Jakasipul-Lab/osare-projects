import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Chad Travel Guide: Zakouma, Ennedi Plateau & Lakes of Ounianga | OSARE",
  description: "Plan a trip to Chad: Zakouma National Park wildlife, the Ennedi Plateau, the Lakes of Ounianga, N'Djamena, best time and how to get there.",
  path: '/guides/chad',
})

const d = {
  "name": "Chad",
  "shortName": "Chad",
  "intro": "Desert lakes, sandstone arches, rock art and one of Africa's great wildlife comebacks. Chad is the Sahara and the savannah in one country, with almost no other visitors.",
  "heroImage": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Sahara desert landscape in the Sahel, photographed in Sudan",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "North-central Africa, from the Sahara to the savannah"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "N'Djamena, the main air gateway"
    },
    {
      "icon": "🦒",
      "title": "Zakouma",
      "value": "About 3,000 km² in the south-east, Chad's oldest national park"
    },
    {
      "icon": "🏜️",
      "title": "Ennedi Plateau",
      "value": "A UNESCO site of sandstone arches and rock art"
    },
    {
      "icon": "💧",
      "title": "Ounianga Lakes",
      "value": "18 interconnected desert lakes, UNESCO since 2012"
    },
    {
      "icon": "🐊",
      "title": "Guelta d'Archei",
      "value": "A desert pool with relict crocodiles"
    },
    {
      "icon": "🗣️",
      "title": "Languages",
      "value": "French and Arabic"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "November to May, with February and March a good balance"
    }
  ],
  "why": [
    "Chad has two very different faces. In the south-east, Zakouma National Park is a 3,000 km² Sudano-Sahelian ecosystem managed by African Parks, with elephants, Kordofan giraffes, lions and thousands of waterbirds in the dry season.",
    "In the north, the Ennedi Plateau is a UNESCO World Heritage landscape of red sandstone arches, canyons and rock art, and the Guelta d'Archei holds one of the last colonies of Saharan crocodiles. The Aloba Arch has a span of about 76 m, among the longest natural arches known.",
    "Near Ennedi, the Lakes of Ounianga are 18 interconnected lakes in the middle of the Sahara. It is real expedition travel, done with a specialist operator, and the reward is empty landscapes."
  ],
  "activitiesIntro": "Wildlife safaris in the south, desert expeditions in the north.",
  "activities": [
    {
      "icon": "🦒",
      "title": "Zakouma safari",
      "text": "Look for elephants, giraffes, lions and birds from the park's camps.",
      "color": "green"
    },
    {
      "icon": "🏜️",
      "title": "Ennedi expedition",
      "text": "Drive through sandstone canyons and rock formations.",
      "color": "amber"
    },
    {
      "icon": "🌉",
      "title": "Aloba Arch",
      "text": "See one of the longest natural arches in the world.",
      "color": "amber"
    },
    {
      "icon": "💧",
      "title": "Lakes of Ounianga",
      "text": "Visit lakes of sweet and salt water in the middle of the desert.",
      "color": "blue"
    },
    {
      "icon": "🐊",
      "title": "Guelta d'Archei",
      "text": "Look for Saharan crocodiles at a desert waterhole.",
      "color": "blue"
    },
    {
      "icon": "🎨",
      "title": "Rock art",
      "text": "Visit paintings of cattle and people in the Ennedi shelters.",
      "color": "green"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Wildlife, arches, lakes and rock art.",
  "highlights": [
    {
      "icon": "🦒",
      "title": "Zakouma wildlife",
      "text": "Elephants, giraffes and big herds in the dry season."
    },
    {
      "icon": "🌉",
      "title": "Natural arches",
      "text": "Huge sandstone arches in the Ennedi."
    },
    {
      "icon": "💧",
      "title": "Desert lakes",
      "text": "Ounianga's lakes in a sand basin."
    },
    {
      "icon": "🐊",
      "title": "Saharan crocodiles",
      "text": "One of the last groups, at Guelta d'Archei."
    },
    {
      "icon": "🎨",
      "title": "Rock art",
      "text": "Ancient paintings of cattle and people."
    },
    {
      "icon": "🌅",
      "title": "Desert sunsets",
      "text": "Red rock glowing at dusk."
    }
  ],
  "seasonsIntro": "The dry season from November to May is the time to go. Zakouma is open only in the dry months.",
  "seasons": [
    {
      "months": "November to December",
      "title": "Cooler and green",
      "text": "Zakouma reopens, the land is still green and temperatures are comfortable."
    },
    {
      "months": "January to February",
      "title": "Prime season",
      "text": "Clear skies and excellent wildlife viewing. Dust from the harmattan can haze the sky."
    },
    {
      "months": "March to May",
      "title": "Hot",
      "text": "Very hot in the afternoon. Animals gather at the water. Ennedi is best early in the period."
    },
    {
      "months": "June to October",
      "title": "Rainy season",
      "text": "Roads are impassable in many places and Zakouma is closed."
    }
  ],
  "gettingIntro": "Everything starts in N'Djamena. Zakouma is reached by charter flight; Ennedi by 4x4 expedition.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly to N'Djamena",
      "text": "N'Djamena International Airport receives flights from Paris, Addis Ababa and Gulf hubs."
    },
    {
      "icon": "🛩️",
      "title": "To Zakouma",
      "text": "A charter flight from N'Djamena is the easy way. The road is about 860 km."
    },
    {
      "icon": "🚙",
      "title": "To Ennedi",
      "text": "Expeditions use 4x4 vehicles with a driver and camping gear from Fada."
    },
    {
      "icon": "🛂",
      "title": "Visa and permits",
      "text": "A visa and special permits for the north are needed. Your operator arranges them."
    }
  ],
  "itineraries": [
    {
      "title": "Zakouma Safari",
      "sub": "7 days",
      "days": [
        "Arrive in N'Djamena.",
        "Charter flight to Zakouma.",
        "Morning and evening game drives.",
        "Walking and bird watching.",
        "Full day game drive.",
        "Return flight to N'Djamena.",
        "Depart."
      ]
    },
    {
      "title": "Ennedi Expedition",
      "sub": "9 days",
      "days": [
        "Arrive in N'Djamena.",
        "Fly to Fada.",
        "Aloba Arch.",
        "Guelta d'Archei.",
        "Rock art shelters.",
        "Sandstone canyons.",
        "Return to Fada.",
        "Fly to N'Djamena.",
        "Depart."
      ]
    },
    {
      "title": "Sahara and Savannah",
      "sub": "14 days",
      "days": [
        "Arrive in N'Djamena.",
        "Fly to Fada.",
        "Ennedi canyons.",
        "Aloba Arch.",
        "Guelta d'Archei.",
        "Drive to Ounianga.",
        "Lakes of Ounianga.",
        "Lakes, day 2.",
        "Return to Fada.",
        "Fly to N'Djamena.",
        "Charter flight to Zakouma.",
        "Game drives.",
        "Game drives.",
        "Fly back and depart."
      ]
    }
  ],
  "stayIntro": "Hotels in N'Djamena, safari camps at Zakouma and tented camps in the desert.",
  "stay": [
    {
      "icon": "🏨",
      "title": "N'Djamena hotels",
      "text": "A few international-standard hotels."
    },
    {
      "icon": "⛺",
      "title": "Zakouma camps",
      "text": "Tented camps inside the park."
    },
    {
      "icon": "🏕️",
      "title": "Desert camping",
      "text": "Simple camping on expeditions in Ennedi."
    }
  ],
  "prep": [
    "Book through an operator. Independent travel is very hard.",
    "Check current conditions with your operator before you travel.",
    "Pack for heat, dust and cold desert nights: a scarf, sunglasses and layers.",
    "Bring sun protection, rehydration salts and a good first-aid kit.",
    "Carry cash in euros. Cards are rare outside N'Djamena.",
    "Dress modestly and ask before photographing people."
  ],
  "faqs": [
    {
      "q": "What is Chad known for?",
      "a": "Zakouma National Park, the Ennedi Plateau, the Lakes of Ounianga and Lake Chad."
    },
    {
      "q": "When does Zakouma open?",
      "a": "In the dry season, roughly November to June."
    },
    {
      "q": "What are the Lakes of Ounianga?",
      "a": "A UNESCO World Heritage site of 18 interconnected lakes in the Sahara."
    },
    {
      "q": "What is the Guelta d'Archei?",
      "a": "A desert waterhole in the Ennedi Plateau, home to one of the last groups of Saharan crocodiles."
    },
    {
      "q": "When is the best time to visit Chad?",
      "a": "November to May, with February and March a good balance of heat and wildlife."
    },
    {
      "q": "How do I get to Zakouma?",
      "a": "By charter flight from N'Djamena, or an 860 km road journey."
    }
  ],
  "related": [
    {
      "href": "/guides/sudan",
      "label": "Sudan Travel Guide",
      "text": "Pyramids, the Nile and the Red Sea."
    },
    {
      "href": "/guides/cameroon",
      "label": "Cameroon Travel Guide",
      "text": "Waza safari in the far north."
    },
    {
      "href": "/guides/central-african-republic",
      "label": "Central African Republic",
      "text": "Forest elephants and lowland gorillas."
    },
    {
      "href": "/guides/south-sudan",
      "label": "South Sudan Travel Guide",
      "text": "Wildlife migration and the Nile."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=1600&auto=format&fit=crop",
      "alt": "Sahara desert landscape in the Sahel, photographed in Sudan",
      "caption": "Chad"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant in Central Africa",
      "caption": "A forest elephant in Central Africa. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1572797014531-848668d68478?q=80&w=1600&auto=format&fit=crop",
      "alt": "Desert landscape in the Sahara",
      "caption": "Sahara desert, photographed in Sudan"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=900&auto=format&fit=crop",
      "alt": "Sahara desert pyramids and sand",
      "caption": "Sahara desert, photographed in Sudan"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant in Central Africa",
      "caption": "A forest elephant in Central Africa. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1572797014531-848668d68478?q=80&w=900&auto=format&fit=crop",
      "alt": "Desert landscape in the Sahara",
      "caption": "Sahara desert, photographed in Sudan"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=1600&auto=format&fit=crop",
      "alt": "Sahara desert pyramids and sand",
      "kicker": "Chad",
      "title": "Sahara desert, photographed in Sudan"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=1200",
      "alt": "A forest elephant in Central Africa",
      "kicker": "Chad",
      "title": "A forest elephant in Central Africa. Photo: U.S. Fish and Wildlife Service, Wikimedia Commons"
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
              Chad Destination Guide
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
          <GuideTripCta country="Chad" links={d.links} />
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
