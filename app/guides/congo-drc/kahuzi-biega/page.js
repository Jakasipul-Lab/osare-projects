import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kahuzi-Biega National Park Guide: Grauer\u2019s Gorilla Trekking Near Bukavu | OSARE",
  description: "Plan a Kahuzi-Biega gorilla trek near Bukavu, DR Congo: the only place to see Grauer\u2019s gorillas, best time, how to get there, itineraries and FAQs.",
  path: '/guides/congo-drc/kahuzi-biega',
})

const d = {
  "name": "Kahuzi-Biega National Park",
  "shortName": "Kahuzi-Biega",
  "intro": "Kahuzi-Biega is a UNESCO World Heritage forest park above Bukavu on the southern shore of Lake Kivu. It is named after two dormant volcanoes, and it is the only place in the world where visitors can see Grauer’s gorillas, the largest of all gorillas, in the wild.",
  "heroImage": "https://images.unsplash.com/photo-1576526164505-9a2540866186?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A gorilla mother with her baby near Mount Kahuzi, DR Congo",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "South Kivu Province, near Bukavu, eastern DR Congo"
    },
    {
      "icon": "🦍",
      "title": "Main attraction",
      "value": "Grauer’s (eastern lowland) gorilla trekking"
    },
    {
      "icon": "⛰️",
      "title": "Two volcanoes",
      "value": "Mount Kahuzi (over 3,000 m) and Mount Biega (over 2,700 m)"
    },
    {
      "icon": "📏",
      "title": "Park size",
      "value": "About 6,000 km²"
    },
    {
      "icon": "🏛️",
      "title": "Created",
      "value": "1970, and a World Heritage site since 1980"
    },
    {
      "icon": "🌳",
      "title": "Habitats",
      "value": "Lowland forest, mountain forest, bamboo and high grassland"
    },
    {
      "icon": "🏙️",
      "title": "Base town",
      "value": "Bukavu, on Lake Kivu"
    },
    {
      "icon": "🌐",
      "title": "Official site",
      "value": "kahuzibiega.com"
    }
  ],
  "why": [
    "Kahuzi-Biega is the only national park where tourists can visit Grauer’s gorillas, a subspecies found only in eastern Congo. They are larger than mountain gorillas and live in forest at lower altitude, so trekking here feels different from Rwanda or Uganda.",
    "The park is also one of the most biodiverse in the region. It protects an unusually wide range of habitats, from lowland rainforest through mountain forest and bamboo to high grassland on the slopes of Kahuzi and Biega. Chimpanzees, forest elephants, many monkeys, pangolins and grey parrots live here too.",
    "It is also a community story. Kahuzi-Biega is known for working with the Batwa people in its daily activities, and a visit supports local conservation work."
  ],
  "activitiesIntro": "Gorillas are the reason to come, and the forest and the lake round off the trip.",
  "activities": [
    {
      "icon": "🦍",
      "title": "Grauer’s gorilla trekking",
      "text": "Trackers lead small groups into the highland forest to find habituated gorilla families. The park’s official site describes meeting the gorillas as the unforgettable encounter. Groups, hours and prices are set by the park, so confirm them before you book.",
      "color": "green"
    },
    {
      "icon": "⛰️",
      "title": "Mount Kahuzi and Mount Biega",
      "text": "Guided hikes lead up the two dormant volcanoes for forest views over the park and the lake region. Ask the park what routes are currently offered.",
      "color": "amber"
    },
    {
      "icon": "🐒",
      "title": "Forest wildlife",
      "text": "Besides gorillas, the park holds chimpanzees, monkeys and a rich birdlife, including grey parrots.",
      "color": "green"
    },
    {
      "icon": "🌊",
      "title": "Lake Kivu and Bukavu",
      "text": "Bukavu spreads across hills above the lake, with colonial-era buildings, markets and sunset views over the water.",
      "color": "blue"
    },
    {
      "icon": "🤝",
      "title": "Batwa community visits",
      "text": "Ask about cultural experiences with Batwa communities connected to the park.",
      "color": "amber"
    },
    {
      "icon": "🥾",
      "title": "Forest walks",
      "text": "Guided walks through bamboo and mountain forest suit birdwatchers and photographers.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1576526164505-9a2540866186?q=80&w=800&auto=format&fit=crop",
      "alt": "A gorilla mother with her baby near Mount Kahuzi",
      "caption": "Gorilla mother and baby, Mount Kahuzi"
    },
    {
      "src": "https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=800&auto=format&fit=crop",
      "alt": "A mountain gorilla on green grass in Virunga, the neighbouring park",
      "caption": "A mountain gorilla in nearby Virunga"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A rare gorilla subspecies in a very varied forest.",
  "highlights": [
    {
      "icon": "🦍",
      "title": "Grauer’s gorillas",
      "text": "The largest gorillas in the world, found only in eastern DR Congo."
    },
    {
      "icon": "🐒",
      "title": "Chimpanzees and monkeys",
      "text": "Several primates share the forest with the gorillas."
    },
    {
      "icon": "🦜",
      "title": "Grey parrots",
      "text": "One of the rarer birds protected by the park."
    },
    {
      "icon": "🎋",
      "title": "Bamboo forest",
      "text": "Dense bamboo belts on the higher slopes."
    },
    {
      "icon": "🌄",
      "title": "Twin volcanoes",
      "text": "Kahuzi and Biega rise above the forest and dominate the skyline."
    },
    {
      "icon": "🌅",
      "title": "Lake Kivu sunsets",
      "text": "Views over the lake from the hills around Bukavu."
    }
  ],
  "seasonsIntro": "Gorilla trekking is possible all year, but dry months make the muddy forest paths easier.",
  "seasons": [
    {
      "months": "June to August",
      "title": "Main dry season",
      "text": "Drier trails and clearer skies. This is usually the best time to go."
    },
    {
      "months": "September to November",
      "title": "Rains return",
      "text": "More rain and mud. The forest is lush and quieter."
    },
    {
      "months": "December to February",
      "title": "Short dry spell",
      "text": "A drier period in many years, with decent trekking conditions."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "The wettest period. Trails are slippery, so allow extra time and wear good boots."
    }
  ],
  "gettingIntro": "Bukavu is the base for the park. Many travellers arrive from Rwanda.",
  "getting": [
    {
      "icon": "🚗",
      "title": "From Rwanda",
      "text": "Bukavu sits right across the Ruzizi River from Rusizi (Cyangugu) in southwest Rwanda. Travellers commonly fly into Kigali and continue by road to the border."
    },
    {
      "icon": "🛣️",
      "title": "Bukavu to the park",
      "text": "The park headquarters lie in the hills above Bukavu, with a short drive from town to the trailheads."
    },
    {
      "icon": "🛂",
      "title": "Visa and vaccine",
      "text": "Apply for an e-visa online and carry your yellow fever certificate with your passport. Tourist visas can also be arranged through trusted operators."
    },
    {
      "icon": "📅",
      "title": "Book ahead",
      "text": "Book through the official Kahuzi-Biega website or a trusted operator, so your trek date and visa are in order."
    }
  ],
  "itineraries": [
    {
      "title": "Gorilla Day",
      "sub": "2 days",
      "days": [
        "Arrive in Bukavu and prepare.",
        "Gorilla trek, then return to town."
      ]
    },
    {
      "title": "Kivu Gorilla Trip",
      "sub": "4 days",
      "days": [
        "Arrive in Bukavu.",
        "Gorilla trek in Kahuzi-Biega.",
        "Forest or volcano walk.",
        "Depart for Rwanda."
      ]
    },
    {
      "title": "Two Gorilla Species",
      "sub": "8 days",
      "days": [
        "Arrive in Kigali.",
        "Volcanoes National Park gorilla trek in Rwanda.",
        "Rest on Lake Kivu.",
        "Cross to Bukavu.",
        "Kahuzi-Biega gorilla trek.",
        "Forest walk.",
        "Return to Rwanda.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Most visitors sleep in Bukavu.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Bukavu hotels",
      "text": "Hotels and guesthouses along the lake shore and in the hills, with views over Lake Kivu."
    },
    {
      "icon": "🏡",
      "title": "Near the park",
      "text": "Simple lodging may be available close to the park headquarters. Ask the park when you book."
    },
    {
      "icon": "🇷🇼",
      "title": "Across the border",
      "text": "Rusizi in Rwanda offers more hotels if you prefer to cross each day."
    }
  ],
  "prep": [
    "Carry the original yellow fever certificate and your printed e-visa.",
    "Wear waterproof hiking boots, long trousers and a rain jacket. Forest trails are muddy.",
    "Bring a small daypack with water, snacks and a camera without flash.",
    "Tell your guide if you feel unwell, because gorillas can catch human illnesses.",
    "Keep your distance from the gorillas and follow your tracker’s instructions.",
    "Bring US dollars in cash for fees, tips and local costs."
  ],
  "faqs": [
    {
      "q": "What makes Kahuzi-Biega special?",
      "a": "It is the only place where tourists can visit Grauer’s gorillas, the largest gorilla subspecies, in the wild."
    },
    {
      "q": "Is it the same as Rwanda or Uganda gorilla trekking?",
      "a": "Similar, but different. These gorillas live in lowland and mid-altitude forest and are a different subspecies from mountain gorillas."
    },
    {
      "q": "How do I book?",
      "a": "Use the park’s official website, kahuzibiega.com, or a trusted operator who works with the park."
    },
    {
      "q": "How hard is the trek?",
      "a": "Forest paths can be steep and muddy. Reasonable fitness is needed, and your guide will set the pace."
    },
    {
      "q": "When is the best time to go?",
      "a": "The drier months from June to August are usually best, although trekking is possible all year."
    },
    {
      "q": "How much does it cost?",
      "a": "Fees are set by the park and change over time. Ask the park or your operator for the current price."
    }
  ],
  "related": [
    {
      "href": "/guides/congo-drc",
      "label": "Congo (DRC) Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/congo-drc/virunga",
      "label": "Virunga National Park",
      "text": "Nyiragongo lava lake and mountain gorillas."
    },
    {
      "href": "/guides/congo-drc/kinshasa",
      "label": "Kinshasa & Lola ya Bonobo",
      "text": "Meet orphaned bonobos near the capital."
    },
    {
      "href": "/guides/uganda/bwindi",
      "label": "Bwindi Impenetrable Forest",
      "text": "Mountain gorillas in Uganda."
    }
  ],
  "links": [
    {
      "label": "Kahuzi-Biega National Park (official)",
      "href": "https://www.kahuzibiega.com"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1576526164505-9a2540866186?q=80&w=1600&auto=format&fit=crop",
      "alt": "A gorilla mother with her baby near Mount Kahuzi, DR Congo",
      "caption": "Kahuzi-Biega National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain gorilla on green grass in Virunga, the neighbouring park",
      "caption": "A mountain gorilla in nearby Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1587553891280-5b1c6bd79801?q=80&w=1600&auto=format&fit=crop",
      "alt": "A young mountain gorilla in the Virunga volcanoes",
      "caption": "A young mountain gorilla, Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lake Kivu seen from the Kivu region",
      "caption": "Lake Kivu, close to Bukavu"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1576526164505-9a2540866186?q=80&w=900&auto=format&fit=crop",
      "alt": "A gorilla mother with her baby near Mount Kahuzi",
      "caption": "Gorilla mother and baby, Mount Kahuzi"
    },
    {
      "src": "https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=900&auto=format&fit=crop",
      "alt": "A mountain gorilla on green grass in Virunga, the neighbouring park",
      "caption": "A mountain gorilla in nearby Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1587553891280-5b1c6bd79801?q=80&w=900&auto=format&fit=crop",
      "alt": "A young mountain gorilla in the Virunga volcanoes",
      "caption": "A young mountain gorilla, Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=900&auto=format&fit=crop",
      "alt": "Lake Kivu seen from the Kivu region",
      "caption": "Lake Kivu, close to Bukavu"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1587553891280-5b1c6bd79801?q=80&w=1600&auto=format&fit=crop",
      "alt": "A young mountain gorilla in the Virunga volcanoes",
      "kicker": "Kahuzi-Biega",
      "title": "A young mountain gorilla, Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lake Kivu seen from the Kivu region",
      "kicker": "Kahuzi-Biega",
      "title": "Lake Kivu, close to Bukavu"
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
              href="/guides/congo-drc"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Congo (DRC) Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Congo (DRC) Destination Guide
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
          <GuideTripCta country="Congo (DRC)" links={d.links} />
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
              href="/guides/congo-drc"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Congo (DRC) Travel Guide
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


        <section className="border-t pt-8">
          <Link
            href="/guides/congo-drc"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Congo (DRC) Travel Guide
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
