import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Zambia Travel Guide: Victoria Falls, South Luangwa, Lower Zambezi & Kafue | OSARE",
  description: "Plan a trip to Zambia: Victoria Falls and Devil\u2019s Pool, South Luangwa walking safaris, Lower Zambezi canoeing, Kafue and the Kasanka bat migration, with best time, visas and itineraries.",
  path: '/guides/zambia',
})

const d = {
  "name": "Zambia",
  "shortName": "Zambia",
  "intro": "Zambia is one of Africa’s great safari countries. It is the home of the walking safari in South Luangwa, with canoe trips on the Lower Zambezi, the huge and quiet Kafue National Park, and the Zambian side of Victoria Falls with Devil’s Pool, plus one of the biggest mammal gatherings on Earth: millions of fruit bats at Kasanka.",
  "heroImage": "https://images.unsplash.com/photo-1666732566977-8805c13a6ce2?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Victoria Falls on the Zambezi, Zambia",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Southern Africa, bordering Zimbabwe, Botswana, Namibia, Angola, DR Congo, Tanzania, Malawi and Mozambique"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Lusaka"
    },
    {
      "icon": "💦",
      "title": "Icon",
      "value": "Victoria Falls and Devil’s Pool"
    },
    {
      "icon": "🥾",
      "title": "Speciality",
      "value": "Walking safaris, born in South Luangwa"
    },
    {
      "icon": "🐆",
      "title": "Valley of the Leopard",
      "value": "South Luangwa is one of the best places in Africa to see leopards"
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "value": "Many nationalities get a visa on arrival or online; KAZA Univisa for Zambia and Zimbabwe"
    },
    {
      "icon": "💵",
      "title": "Money",
      "value": "Kwacha; US dollars are widely accepted for tourism"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Zambia gives you real wilderness without the crowds. Its parks are large and quiet, camps are small, and the guiding is among the best in Africa. South Luangwa is known as the birthplace of the walking safari, and the Lower Zambezi offers canoeing beside elephants.",
    "It also shares Victoria Falls with Zimbabwe. The Zambian side has the Knife-Edge Bridge and, in the low-water months, a swim in Devil’s Pool on the very edge of the falls.",
    "Many travellers combine the falls at Livingstone with South Luangwa or the Lower Zambezi, and add Kafue or the Kasanka bat migration for something different."
  ],
  "activitiesIntro": "Most trips mix Victoria Falls with one or two safari areas.",
  "activities": [
    {
      "icon": "💦",
      "title": "See Victoria Falls",
      "text": "Walk to the Knife-Edge Bridge and, in the low-water months, swim in Devil’s Pool.",
      "color": "blue"
    },
    {
      "icon": "🥾",
      "title": "Walking safari",
      "text": "Walk with an expert guide in South Luangwa, where the walking safari began.",
      "color": "green"
    },
    {
      "icon": "🛶",
      "title": "Canoe the Zambezi",
      "text": "Paddle past hippos and elephants in the Lower Zambezi.",
      "color": "blue"
    },
    {
      "icon": "🌙",
      "title": "Night drives",
      "text": "Look for leopards and other night animals in South Luangwa.",
      "color": "amber"
    },
    {
      "icon": "🦁",
      "title": "Kafue wilderness",
      "text": "Explore Zambia’s largest park and the Busanga Plains with few other visitors.",
      "color": "green"
    },
    {
      "icon": "🦇",
      "title": "Bat migration",
      "text": "Watch millions of fruit bats leave their roost at dusk in Kasanka.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1666732566977-8805c13a6ce2?q=80&w=800&auto=format&fit=crop",
      "alt": "Victoria Falls on the Zambezi",
      "caption": "Victoria Falls, shared by Zambia and Zimbabwe"
    },
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=800&auto=format&fit=crop",
      "alt": "Elephants drinking at a waterhole in the savanna",
      "caption": "Elephants in South Luangwa"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "💦",
      "title": "Livingstone and Victoria Falls",
      "text": "Devil’s Pool and the Knife-Edge Bridge."
    },
    {
      "icon": "🐆",
      "title": "South Luangwa",
      "text": "Walking safaris and leopards."
    },
    {
      "icon": "🛶",
      "title": "Lower Zambezi",
      "text": "Canoe safaris on the Zambezi."
    },
    {
      "icon": "🦁",
      "title": "Kafue National Park",
      "text": "Zambia’s largest park."
    },
    {
      "icon": "🦇",
      "title": "Kasanka",
      "text": "The great fruit bat migration."
    },
    {
      "icon": "🏙️",
      "title": "Lusaka",
      "text": "The capital and main gateway."
    }
  ],
  "seasonsIntro": "The dry months from May to October are best for wildlife.",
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
  "gettingIntro": "Most visitors fly into Livingstone or Lusaka.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Livingstone Airport serves Victoria Falls and Lusaka has the main international airport. Small aircraft link the parks."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "Many nationalities can get a visa on arrival or apply online. The KAZA Univisa costs US$50, is valid 30 days and covers Zambia and Zimbabwe. Check what applies to your passport."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Roads link Lusaka, Livingstone and the main parks. Many visitors prefer a driver-guide or a fly-in safari."
    },
    {
      "icon": "🛩️",
      "title": "Fly-in camps",
      "text": "Light aircraft reach remote camps in South Luangwa, the Lower Zambezi and Kafue."
    }
  ],
  "itineraries": [
    {
      "title": "Falls and Safari",
      "sub": "6 days",
      "days": [
        "Arrive in Livingstone.",
        "Victoria Falls and the Knife-Edge Bridge.",
        "Zambezi cruise or Devil’s Pool.",
        "Fly to South Luangwa.",
        "Game drives and a walking safari.",
        "Fly out."
      ]
    },
    {
      "title": "Zambia Highlights",
      "sub": "9 days",
      "days": [
        "Arrive in Livingstone.",
        "Victoria Falls.",
        "Fly to the Lower Zambezi.",
        "Canoe safari.",
        "Game drive.",
        "Fly to South Luangwa.",
        "Walking safari.",
        "Night drive.",
        "Depart from Lusaka."
      ]
    },
    {
      "title": "Wild Zambia",
      "sub": "12 days",
      "days": [
        "Arrive in Livingstone.",
        "Victoria Falls.",
        "Fly to Kafue.",
        "Kafue game drives.",
        "Busanga Plains.",
        "Fly to the Lower Zambezi.",
        "Canoeing.",
        "Fly to South Luangwa.",
        "Walking safari.",
        "Night drive.",
        "Game drives.",
        "Depart from Lusaka."
      ]
    }
  ],
  "stayIntro": "Zambia is known for small, high-quality safari camps.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Bush camps",
      "text": "Small tented camps with expert guides."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges in Livingstone and near the park gates."
    },
    {
      "icon": "🚤",
      "title": "River camps",
      "text": "Camps on the Zambezi with boat and canoe trips."
    }
  ],
  "prep": [
    "Carry some US dollars in small notes, plus kwacha for local costs.",
    "Check which visa applies to your passport before you fly.",
    "Pack neutral colours, a hat and sun protection.",
    "Ask your doctor about malaria prevention.",
    "Pack light for small aircraft.",
    "Book camps early for July to October."
  ],
  "faqs": [
    {
      "q": "When is the best time to visit Zambia?",
      "a": "May to October for wildlife. Victoria Falls is highest after the rains and Devil’s Pool is open in the low-water months."
    },
    {
      "q": "Do I need a visa?",
      "a": "Many nationalities can get one on arrival or online. The KAZA Univisa covers Zambia and Zimbabwe for US$50."
    },
    {
      "q": "What is Zambia best known for?",
      "a": "Walking safaris in South Luangwa, canoe safaris on the Zambezi, Victoria Falls and wild, uncrowded parks."
    },
    {
      "q": "How many days do I need?",
      "a": "Three days covers Victoria Falls. A week adds one safari park, and ten days or more can add two or three."
    },
    {
      "q": "Can I visit Zambia and Zimbabwe together?",
      "a": "Yes. The KAZA Univisa allows multiple entries between the two countries for 30 days."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/zambia/livingstone-victoria-falls",
      "label": "Livingstone and Victoria Falls",
      "text": "Devil’s Pool, the Knife-Edge Bridge and the Zambezi."
    },
    {
      "href": "/guides/zambia/south-luangwa-national-park",
      "label": "South Luangwa",
      "text": "The home of the walking safari."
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
      "src": "https://images.unsplash.com/photo-1666732566977-8805c13a6ce2?q=80&w=1600&auto=format&fit=crop",
      "alt": "Victoria Falls on the Zambezi, Zambia",
      "caption": "Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=1600&auto=format&fit=crop",
      "alt": "Elephants drinking at a waterhole in the savanna",
      "caption": "Elephants in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1552894957-99c6776fbbbc?q=80&w=1600&auto=format&fit=crop",
      "alt": "A leopard resting on a tree branch in South Luangwa",
      "caption": "A leopard in South Luangwa National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A giraffe eating leaves",
      "caption": "Giraffes in South Luangwa"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1666732566977-8805c13a6ce2?q=80&w=900&auto=format&fit=crop",
      "alt": "Victoria Falls on the Zambezi",
      "caption": "Victoria Falls, shared by Zambia and Zimbabwe"
    },
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=900&auto=format&fit=crop",
      "alt": "Elephants drinking at a waterhole in the savanna",
      "caption": "Elephants in South Luangwa"
    },
    {
      "src": "https://images.unsplash.com/photo-1552894957-99c6776fbbbc?q=80&w=900&auto=format&fit=crop",
      "alt": "A leopard resting on a tree branch in South Luangwa",
      "caption": "A leopard in South Luangwa National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=900&auto=format&fit=crop",
      "alt": "A giraffe eating leaves",
      "caption": "Giraffes in South Luangwa"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1552894957-99c6776fbbbc?q=80&w=1600&auto=format&fit=crop",
      "alt": "A leopard resting on a tree branch in South Luangwa",
      "kicker": "Zambia",
      "title": "A leopard in South Luangwa National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A giraffe eating leaves",
      "kicker": "Zambia",
      "title": "Giraffes in South Luangwa"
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
              Zambia Travel Guide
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
