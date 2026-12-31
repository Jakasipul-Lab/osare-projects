import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "South Luangwa National Park Zambia: Walking Safaris & Leopards Guide | OSARE",
  description: "Plan a trip to South Luangwa National Park, Zambia: the home of the walking safari, leopards, night drives, best time, camps and how to get there.",
  path: '/guides/zambia/south-luangwa-national-park',
})

const d = {
  "name": "South Luangwa National Park",
  "shortName": "South Luangwa",
  "intro": "South Luangwa is the birthplace of the walking safari and one of the best wildlife parks in Africa. Known as the Valley of the Leopard, it follows the Luangwa River through woodland and lagoons, with elephants, hippos, lions and many leopards.",
  "heroImage": "https://images.unsplash.com/photo-1552894957-99c6776fbbbc?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A leopard resting on a tree branch in South Luangwa",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Eastern Zambia, along the Luangwa River"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "About 9,050 km²"
    },
    {
      "icon": "🥾",
      "title": "Walking safari",
      "value": "Pioneered here by Norman Carr in 1950"
    },
    {
      "icon": "🐆",
      "title": "Leopards",
      "value": "One of the best places in Africa to see them"
    },
    {
      "icon": "🦒",
      "title": "Endemics",
      "value": "Thornicroft’s giraffe, Crawshay’s zebra and Cookson’s wildebeest"
    },
    {
      "icon": "🌙",
      "title": "Night drives",
      "value": "Run by lodges and operators, with a strong chance of nocturnal animals"
    },
    {
      "icon": "✈️",
      "title": "Access",
      "value": "Fly to Mfuwe, or a long drive from Lusaka"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "South Luangwa is a place where the wildlife comes to the river. In the dry season the Luangwa shrinks to lagoons, and elephants, buffalo, hippos, crocodiles and lions concentrate along its banks.",
    "It is also known for walking safaris. Walks range from a morning stroll to multi-day trails from camp to camp, always with an armed guide. Guiding standards here are very high.",
    "And it is the Valley of the Leopard. Night drives are allowed, so South Luangwa is one of the best places to see leopards and other night animals."
  ],
  "activitiesIntro": "Combine game drives, walks and a night drive.",
  "activities": [
    {
      "icon": "🥾",
      "title": "Walking safari",
      "text": "Walk with a guide from a camp to look at tracks, birds and big animals up close.",
      "color": "green"
    },
    {
      "icon": "🌙",
      "title": "Night drive",
      "text": "Look for leopards, hyenas, genets and civets with a spotlight.",
      "color": "amber"
    },
    {
      "icon": "🐘",
      "title": "Game drives",
      "text": "Drive along the river for elephants, giraffes, zebras and lions.",
      "color": "green"
    },
    {
      "icon": "🦛",
      "title": "Hippos and crocodiles",
      "text": "Watch large groups along the river and lagoons.",
      "color": "blue"
    },
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "Look for carmine bee-eaters in season and many river birds.",
      "color": "blue"
    },
    {
      "icon": "🏘️",
      "title": "Village visit",
      "text": "Learn about local life near the park.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1552894957-99c6776fbbbc?q=80&w=800&auto=format&fit=crop",
      "alt": "A leopard resting on a tree branch in South Luangwa",
      "caption": "A leopard in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=800&auto=format&fit=crop",
      "alt": "Elephants drinking from a muddy puddle in the savanna",
      "caption": "Elephants drinking in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977588280-68b340978556?q=80&w=800&auto=format&fit=crop",
      "alt": "A male lion gazing into the distance in South Luangwa",
      "caption": "A lion in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977518972-cb1edea13b7f?q=80&w=800&auto=format&fit=crop",
      "alt": "A hippo gazing from the shadows",
      "caption": "A hippo in South Luangwa"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Big cats, big herds and a wild river.",
  "highlights": [
    {
      "icon": "🐆",
      "title": "Leopards",
      "text": "Frequent sightings, especially at night."
    },
    {
      "icon": "🦁",
      "title": "Lions",
      "text": "Prides along the river."
    },
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "Large herds in the dry season."
    },
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "Groups in the river and lagoons."
    },
    {
      "icon": "🦒",
      "title": "Giraffes",
      "text": "Including the endemic Thornicroft’s giraffe."
    },
    {
      "icon": "🦓",
      "title": "Zebras",
      "text": "Including Crawshay’s zebra."
    }
  ],
  "seasonsIntro": "The dry season is the best time to go.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "The best time for wildlife. Animals gather at rivers and lagoons, the bush is thinner and days are warm and dry."
    },
    {
      "months": "November to December",
      "title": "Hot, first rains",
      "text": "Hot days as the rains begin. Green landscapes and good birding, but some roads and camps become hard to reach."
    },
    {
      "months": "January to April",
      "title": "Green season",
      "text": "Lush scenery, fewer visitors and lower prices. Many remote camps close and some roads can be difficult."
    },
    {
      "months": "Year-round",
      "title": "Victoria Falls",
      "text": "Water is highest after the rains and lower in the late dry season, so choose by what you want to see."
    }
  ],
  "gettingIntro": "Most visitors fly into Mfuwe.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly from Lusaka to Mfuwe, then transfer to your camp."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "A long drive from Lusaka. Many visitors prefer to fly."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "Camps arrange transfers, guides and park fees."
    },
    {
      "icon": "🏞️",
      "title": "Season",
      "text": "Some camps close during the rains."
    }
  ],
  "itineraries": [
    {
      "title": "Luangwa Taster",
      "sub": "3 days",
      "days": [
        "Fly to Mfuwe and take an afternoon game drive.",
        "Walking safari and night drive.",
        "Morning drive and fly out."
      ]
    },
    {
      "title": "Luangwa Safari",
      "sub": "5 days",
      "days": [
        "Arrive and settle in.",
        "Game drives.",
        "Walking safari.",
        "Night drive.",
        "Depart."
      ]
    },
    {
      "title": "Falls and Luangwa",
      "sub": "7 days",
      "days": [
        "Arrive in Livingstone.",
        "Victoria Falls.",
        "Devil’s Pool or a cruise.",
        "Fly to South Luangwa.",
        "Walking safari.",
        "Night drive.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Camps range from simple bush camps to comfortable lodges.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Bush camps",
      "text": "Small tented camps, many on the riverbank."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges near the Mfuwe gate."
    },
    {
      "icon": "🌿",
      "title": "Walking camps",
      "text": "Remote camps linked by walking trails."
    }
  ],
  "prep": [
    "Walk only with a licensed guide.",
    "Wear neutral colours and sturdy shoes.",
    "Bring binoculars and a zoom lens.",
    "Ask your doctor about malaria prevention.",
    "Pack light for small aircraft.",
    "Book early for July to October."
  ],
  "faqs": [
    {
      "q": "Why is South Luangwa famous?",
      "a": "It is the birthplace of the walking safari and one of the best places in Africa to see leopards."
    },
    {
      "q": "When is the best time to go?",
      "a": "May to October, when animals concentrate along the river."
    },
    {
      "q": "Can I do a night drive?",
      "a": "Yes, lodges and operators run them, and it is the best time for leopards."
    },
    {
      "q": "How big is the park?",
      "a": "About 9,050 km²."
    },
    {
      "q": "How do I get there?",
      "a": "Most visitors fly from Lusaka to Mfuwe."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/zambia",
      "label": "Zambia Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/zambia/livingstone-victoria-falls",
      "label": "Livingstone and Victoria Falls",
      "text": "Devil’s Pool, the Knife-Edge Bridge and the Zambezi."
    },
    {
      "href": "/guides/zambia/lower-zambezi-national-park",
      "label": "Lower Zambezi",
      "text": "Canoe safaris opposite Mana Pools."
    },
    {
      "href": "/guides/zambia/kafue-national-park",
      "label": "Kafue National Park",
      "text": "Zambia’s largest park and the Busanga Plains."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1552894957-99c6776fbbbc?q=80&w=1600&auto=format&fit=crop",
      "alt": "A leopard resting on a tree branch in South Luangwa",
      "caption": "South Luangwa National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=1600&auto=format&fit=crop",
      "alt": "Elephants drinking from a muddy puddle in the savanna",
      "caption": "Elephants drinking in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977588280-68b340978556?q=80&w=1600&auto=format&fit=crop",
      "alt": "A male lion gazing into the distance in South Luangwa",
      "caption": "A lion in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977518972-cb1edea13b7f?q=80&w=1600&auto=format&fit=crop",
      "alt": "A hippo gazing from the shadows",
      "caption": "A hippo in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A giraffe eating leaves in South Luangwa",
      "caption": "A giraffe in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746774413225-d9c79c0735fa?q=80&w=1600&auto=format&fit=crop",
      "alt": "Zebras grazing in a grassy field in South Luangwa",
      "caption": "Zebras in South Luangwa"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1552894957-99c6776fbbbc?q=80&w=900&auto=format&fit=crop",
      "alt": "A leopard resting on a tree branch in South Luangwa",
      "caption": "A leopard in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=900&auto=format&fit=crop",
      "alt": "Elephants drinking from a muddy puddle in the savanna",
      "caption": "Elephants drinking in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977588280-68b340978556?q=80&w=900&auto=format&fit=crop",
      "alt": "A male lion gazing into the distance in South Luangwa",
      "caption": "A lion in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977518972-cb1edea13b7f?q=80&w=900&auto=format&fit=crop",
      "alt": "A hippo gazing from the shadows",
      "caption": "A hippo in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=900&auto=format&fit=crop",
      "alt": "A giraffe eating leaves in South Luangwa",
      "caption": "A giraffe in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746774413225-d9c79c0735fa?q=80&w=900&auto=format&fit=crop",
      "alt": "Zebras grazing in a grassy field in South Luangwa",
      "caption": "Zebras in South Luangwa"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A giraffe eating leaves in South Luangwa",
      "kicker": "South Luangwa",
      "title": "A giraffe in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1746774413225-d9c79c0735fa?q=80&w=1600&auto=format&fit=crop",
      "alt": "Zebras grazing in a grassy field in South Luangwa",
      "kicker": "South Luangwa",
      "title": "Zebras in South Luangwa"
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
              href="/guides/zambia"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Zambia Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Zambia Destination Guide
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
          <GuideTripCta country="Zambia" links={d.links} />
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
              href="/guides/zambia"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Zambia Travel Guide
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
            href="/guides/zambia"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Zambia Travel Guide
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
