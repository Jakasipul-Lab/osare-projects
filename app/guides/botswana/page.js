import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Botswana Travel Guide: Okavango Delta, Chobe, Moremi & Kalahari | OSARE",
  description: "Plan a trip to Botswana: the Okavango Delta, Chobe elephants, Moremi, Makgadikgadi pans and the Central Kalahari, with best time, entry rules and itineraries.",
  path: '/guides/botswana',
})

const d = {
  "name": "Botswana",
  "shortName": "Botswana",
  "intro": "Botswana is known for some of the best wildlife viewing in Africa and for its focus on low-impact safaris. It has the Okavango Delta, a UNESCO inland delta, Chobe National Park with huge elephant herds, the salt pans of Makgadikgadi and the vast Central Kalahari.",
  "heroImage": "https://images.unsplash.com/photo-1759215290828-1386d7997e3e?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Elephants and antelope beside a wide river in Chobe National Park",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Southern Africa, bordering Namibia, Zambia, Zimbabwe and South Africa"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Gaborone"
    },
    {
      "icon": "🌊",
      "title": "Icon",
      "value": "The Okavango Delta, a UNESCO site since 2014"
    },
    {
      "icon": "🐘",
      "title": "Elephants",
      "value": "Botswana has one of the largest elephant populations in the world"
    },
    {
      "icon": "🧂",
      "title": "Salt pans",
      "value": "Makgadikgadi forms some of the largest salt flats on Earth"
    },
    {
      "icon": "🏜️",
      "title": "Wilderness",
      "value": "Central Kalahari covers 52,800 km²"
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "value": "Citizens of many countries, including the UK, US and South Africa, can visit for up to 90 days without a visa. Others apply for an e-visa online at evisa.gov.bw. Check what applies to your passport."
    },
    {
      "icon": "💵",
      "title": "Currency",
      "value": "Pula (BWP)"
    }
  ],
  "why": [
    "Botswana protects huge areas of wilderness and keeps visitor numbers low, so safaris feel wild and private. Many areas allow walking, night drives and off-road driving that national parks elsewhere do not.",
    "Within one trip you can see the elephants of Chobe, the channels of the Okavango Delta by mokoro canoe, the zebra migrations in the pans and the black-maned lions of the Kalahari.",
    "It pairs easily with Victoria Falls, which is about an hour’s drive from Chobe."
  ],
  "activitiesIntro": "Most trips combine Chobe, the Delta and one desert area.",
  "activities": [
    {
      "icon": "🐘",
      "title": "Chobe river safari",
      "text": "Take a boat and game drive for elephants along the Chobe River.",
      "color": "green"
    },
    {
      "icon": "🛶",
      "title": "Mokoro in the Delta",
      "text": "Glide through channels in a traditional dugout canoe.",
      "color": "blue"
    },
    {
      "icon": "🐆",
      "title": "Big cats and wild dogs",
      "text": "Look for predators in Moremi and the Delta concessions.",
      "color": "amber"
    },
    {
      "icon": "🦓",
      "title": "Zebra migration",
      "text": "See herds in Nxai Pan and Makgadikgadi in the rains.",
      "color": "green"
    },
    {
      "icon": "🏜️",
      "title": "Kalahari wilderness",
      "text": "Explore Deception Valley and the Central Kalahari.",
      "color": "amber"
    },
    {
      "icon": "🌌",
      "title": "Stargazing",
      "text": "Enjoy huge, dark skies in the pans and the desert.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "🐘",
      "title": "Chobe",
      "text": "Elephants and river safaris."
    },
    {
      "icon": "🌊",
      "title": "Okavango Delta",
      "text": "Channels, islands and wildlife."
    },
    {
      "icon": "🐆",
      "title": "Moremi",
      "text": "Predators and wild dogs."
    },
    {
      "icon": "🧂",
      "title": "Makgadikgadi and Nxai",
      "text": "Salt pans and baobabs."
    },
    {
      "icon": "🏜️",
      "title": "Central Kalahari",
      "text": "A vast desert reserve."
    },
    {
      "icon": "🏙️",
      "title": "Maun",
      "text": "The gateway to the Delta."
    }
  ],
  "seasonsIntro": "The dry months from May to October are the best time for most trips.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "The best time for wildlife. Animals gather at rivers and the delta, and days are dry and mild."
    },
    {
      "months": "June to August",
      "title": "Delta flood peak",
      "text": "The Okavango flood arrives in the dry season, so the water is highest while the land is driest."
    },
    {
      "months": "November to March",
      "title": "Green season",
      "text": "Hot and wet with fresh grass, birds, newborn animals and the zebra migrations in the pans. Some roads are hard to drive."
    },
    {
      "months": "April",
      "title": "Shoulder",
      "text": "Rainfall eases and the landscape is still green."
    }
  ],
  "gettingIntro": "Most visitors fly into Maun or Kasane.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Maun is the gateway to the Delta and Kasane to Chobe. Light aircraft link the camps."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Citizens of many countries, including the UK, US and South Africa, can visit for up to 90 days without a visa. Others apply for an e-visa online at evisa.gov.bw. Check what applies to your passport."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Self-drive trips need a 4x4 and good planning, especially in sandy areas and the wet season."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "Many camps arrange transfers, guides and fees."
    }
  ],
  "itineraries": [
    {
      "title": "Chobe and the Falls",
      "sub": "5 days",
      "days": [
        "Arrive in Kasane.",
        "Chobe boat and game drive.",
        "Chobe game drive.",
        "Victoria Falls day trip.",
        "Depart."
      ]
    },
    {
      "title": "Delta and Chobe",
      "sub": "8 days",
      "days": [
        "Arrive in Maun.",
        "Fly to the Delta.",
        "Mokoro and walks.",
        "Game drives.",
        "Fly to Kasane.",
        "Chobe river safari.",
        "Chobe game drive.",
        "Depart."
      ]
    },
    {
      "title": "Botswana Highlights",
      "sub": "12 days",
      "days": [
        "Arrive in Maun.",
        "Okavango Delta.",
        "Delta.",
        "Moremi.",
        "Moremi.",
        "Travel to Makgadikgadi.",
        "Pans.",
        "Pans.",
        "Fly to Kasane.",
        "Chobe.",
        "Chobe.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Botswana is known for small, high-quality camps.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Tented camps",
      "text": "Small camps in private concessions."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges in Maun and Kasane."
    },
    {
      "icon": "🚤",
      "title": "River lodges",
      "text": "Lodges on the Chobe River."
    }
  ],
  "prep": [
    "Check what visa rule applies to your passport.",
    "Pack neutral colours and layers for cold mornings.",
    "Ask your doctor about malaria prevention.",
    "Pack light for small aircraft.",
    "Carry some pula for small purchases.",
    "Book camps early for July to October."
  ],
  "faqs": [
    {
      "q": "When is the best time to visit Botswana?",
      "a": "May to October for wildlife. The Delta flood peaks from June to August."
    },
    {
      "q": "Do I need a visa?",
      "a": "Citizens of many countries, including the UK, US and South Africa, can visit for up to 90 days without a visa. Others apply for an e-visa online at evisa.gov.bw. Check what applies to your passport."
    },
    {
      "q": "How many days do I need?",
      "a": "Five days covers one area, and eight to twelve days covers the main highlights."
    },
    {
      "q": "Can I combine it with Victoria Falls?",
      "a": "Yes. Chobe is about an hour from Victoria Falls."
    },
    {
      "q": "What currency is used?",
      "a": "The pula. Some hotels accept US dollars."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/botswana/chobe-national-park",
      "label": "Chobe National Park",
      "text": "The elephant capital of Africa."
    },
    {
      "href": "/guides/botswana/okavango-delta",
      "label": "Okavango Delta",
      "text": "A UNESCO inland delta explored by mokoro."
    },
    {
      "href": "/guides/botswana/moremi-game-reserve",
      "label": "Moremi Game Reserve",
      "text": "Big cats and wild dogs on the delta’s eastern edge."
    },
    {
      "href": "/guides/botswana/makgadikgadi-nxai-pans",
      "label": "Makgadikgadi and Nxai Pans",
      "text": "Salt pans, baobabs and zebra migrations."
    }
  ],
  "links": [],
  "areas": [
    {
      "icon": "🐘",
      "title": "Chobe National Park",
      "best": "Best: May to October",
      "paras": [
        "Chobe is in the north, around the town of Kasane, and is famous for elephants. In the dry months the animals come down to the Chobe River to drink, and a boat safari puts you at eye level with herds crossing, bathing and feeding on the bank.",
        "Most visitors combine a morning game drive with an afternoon on the river. Besides elephants you can expect buffalo, hippos, crocodiles, giraffes and many birds. Lions and leopards are also seen, and the quieter Savuti and Linyanti areas reward a longer stay.",
        "Chobe suits first-time safari visitors and anyone adding Botswana to Victoria Falls, since Kasane is the usual base for both. It also works for short trips of two to three nights."
      ]
    },
    {
      "icon": "🌊",
      "title": "Okavango Delta",
      "best": "Best: June to October",
      "paras": [
        "The Okavango is an inland delta: a river that spreads across the Kalahari sand instead of reaching the sea. It became a UNESCO World Heritage site in 2014. Its channels, lagoons and islands are home to elephants, hippos, red lechwe, buffalo and hundreds of bird species.",
        "The flood water arrives in the dry season, so the channels are fullest from about June to August, when the surrounding land is dry and animals gather. Many camps offer mokoro trips, which are quiet rides in a traditional dugout canoe, plus walking safaris with a guide and game drives on the islands.",
        "Most camps are small and reached by light aircraft from Maun, so the Delta costs more than other areas. Book early for July to October."
      ]
    },
    {
      "icon": "🐆",
      "title": "Moremi Game Reserve",
      "best": "Best: May to October",
      "paras": [
        "Moremi covers the eastern side of the Okavango Delta and joins wet and dry habitat in one reserve. That mix gives varied wildlife: lions, leopards, elephants, giraffes, hippos and a good chance of seeing African wild dogs.",
        "Unlike the more restricted camps, Moremi is open to self-drive visitors with a suitable 4x4, and there are public campsites as well as lodges. Roads can be hard after rain, so plan carefully in the green season.",
        "It suits travellers who want big cats and classic game drives combined with Delta scenery."
      ]
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?q=80&w=1600&auto=format&fit=crop",
      "alt": "People poling a boat through a grassy wetland",
      "kicker": "Botswana",
      "title": "A mokoro trip in the Okavango Delta"
    },
    {
      "src": "https://images.unsplash.com/photo-1671931637697-7059ebc6cff1?q=80&w=1600&auto=format&fit=crop",
      "alt": "A herd of elephants next to a body of water",
      "kicker": "Botswana",
      "title": "Elephants at Chobe"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1759215290828-1386d7997e3e?q=80&w=1800&auto=format&fit=crop",
      "alt": "Elephants and antelope beside a wide river in Chobe National Park",
      "caption": "Chobe National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1590214780567-b48c7c927b7c?q=80&w=1800&auto=format&fit=crop",
      "alt": "Two hippos wading through a shallow river",
      "caption": "Hippos in the Okavango Delta"
    },
    {
      "src": "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?q=80&w=1800&auto=format&fit=crop",
      "alt": "People poling a boat through a grassy wetland",
      "caption": "A mokoro trip in the Okavango Delta"
    },
    {
      "src": "https://images.unsplash.com/photo-1671931637697-7059ebc6cff1?q=80&w=1800&auto=format&fit=crop",
      "alt": "A herd of elephants next to a body of water",
      "caption": "Elephants at Chobe"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1759215290828-1386d7997e3e?q=80&w=900&auto=format&fit=crop",
      "alt": "Elephants and antelope beside a wide river",
      "caption": "Elephants at Chobe National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1590214780567-b48c7c927b7c?q=80&w=900&auto=format&fit=crop",
      "alt": "Two hippos wading through a shallow river",
      "caption": "Hippos in the Okavango Delta"
    },
    {
      "src": "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?q=80&w=900&auto=format&fit=crop",
      "alt": "People poling a boat through a grassy wetland",
      "caption": "A mokoro trip in the Okavango Delta"
    },
    {
      "src": "https://images.unsplash.com/photo-1671931637697-7059ebc6cff1?q=80&w=900&auto=format&fit=crop",
      "alt": "A herd of elephants next to a body of water",
      "caption": "Elephants at Chobe"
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
              Botswana Travel Guide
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
          <GuideTripCta country="Botswana" links={d.links} />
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

        {/* Areas in detail */}
        <section className="mb-14">
          <SectionHeading
            icon="🗺️"
            title="The Main Safari Areas"
            description="What each area is like, when to go and who it suits."
          />

          <div className="mt-6 space-y-6">
            {d.areas.map((a) => (
              <article
                key={a.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{a.icon}</span>
                  <h3 className="text-2xl font-bold text-gray-900">{a.title}</h3>
                </div>
                <p className="mt-2 text-sm font-bold uppercase tracking-wide text-amber-800">
                  {a.best}
                </p>
                <div className="mt-4 space-y-4 leading-8 text-gray-700">
                  {a.paras.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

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
