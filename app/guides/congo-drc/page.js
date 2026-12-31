import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Congo (DRC) Travel Guide: Virunga, Gorillas, Bonobos & Visa Tips | OSARE",
  description: "Plan a trip to the Democratic Republic of the Congo: Nyiragongo volcano, gorilla trekking, bonobos near Kinshasa, visa and yellow fever requirements, best time and sample itineraries.",
  path: '/guides/congo-drc',
})

const d = {
  "name": "Democratic Republic of the Congo",
  "shortName": "Congo (DRC)",
  "intro": "The Democratic Republic of the Congo is Africa’s second-largest country, with the world’s second-largest rainforest, the mighty Congo River, active volcanoes with a lava lake, and some of the rarest apes on earth. It is not a first-time safari country. It is for travellers who want something different.",
  "heroImage": "https://images.unsplash.com/photo-1519900328905-8dfa1aa9a294?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Lava inside the Nyiragongo crater in Virunga National Park, DR Congo",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Central Africa, bordering Rwanda, Uganda, Tanzania, Zambia, Angola and others"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Kinshasa, on the Congo River"
    },
    {
      "icon": "🗣️",
      "title": "Languages",
      "value": "French (official), plus Lingala, Swahili, Kikongo and Tshiluba"
    },
    {
      "icon": "🌋",
      "title": "Top sight",
      "value": "Nyiragongo volcano and its lava lake in Virunga National Park"
    },
    {
      "icon": "🦍",
      "title": "Apes",
      "value": "Mountain gorillas, Grauer’s gorillas, chimpanzees and bonobos"
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "value": "e-visa applied for online, plus a yellow fever certificate"
    },
    {
      "icon": "✈️",
      "title": "Main airports",
      "value": "Kinshasa N’djili (FIH), Lubumbashi (FBM) and Goma (GOM)"
    },
    {
      "icon": "💵",
      "title": "Cash",
      "value": "Bring US dollars. ATMs can be unreliable outside the capital"
    }
  ],
  "why": [
    "Congo is where Africa’s wild side is least crowded. Virunga National Park, the continent’s oldest, holds both an active volcano with the world’s largest lava lake and mountain gorillas. Kahuzi-Biega near Bukavu is the only place where Grauer’s gorillas can be visited in the wild, and near Kinshasa a sanctuary lets you meet orphaned bonobos, found nowhere else in the world.",
    "Beyond the headline sights, there is the river. The Congo River begins at Boyoma Falls near Kisangani and runs through the heart of the continent, and river travel is still how many Congolese move. Upemba, Salonga and Garamba add lakes, forest and savannah for travellers who want to go deeper.",
    "It is also a country of music, markets and warm city life, especially Kinshasa, one of the largest French-speaking cities in the world."
  ],
  "activitiesIntro": "Most trips combine one or two big wildlife or volcano experiences with time in a city.",
  "activities": [
    {
      "icon": "🌋",
      "title": "Climb Nyiragongo",
      "text": "A steep overnight hike to a crater rim from which you look down on a lake of molten lava, in Virunga National Park near Goma.",
      "color": "amber"
    },
    {
      "icon": "🦍",
      "title": "Gorilla trekking",
      "text": "Mountain gorillas live on the Virunga volcano slopes and Grauer’s gorillas around Kahuzi-Biega. Group sizes and time with the animals are controlled by the parks.",
      "color": "green"
    },
    {
      "icon": "🐒",
      "title": "Meet the bonobos",
      "text": "Lola ya Bonobo sanctuary near Kinshasa is the world’s only sanctuary for orphaned bonobos and is open to guided visits.",
      "color": "green"
    },
    {
      "icon": "🚤",
      "title": "Congo River",
      "text": "From short boat trips at Kinshasa to long river journeys upstream, the river is one of the great travel experiences of Africa.",
      "color": "blue"
    },
    {
      "icon": "🌳",
      "title": "Rainforest and reserves",
      "text": "Salonga National Park and the Okapi Wildlife Reserve protect large tracts of Congo Basin forest, reached with specialist operators.",
      "color": "green"
    },
    {
      "icon": "🎶",
      "title": "Kinshasa life",
      "text": "Live music, markets, riverside restaurants and a big-city energy you will not find elsewhere in the region.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1519900328905-8dfa1aa9a294?q=80&w=800&auto=format&fit=crop",
      "alt": "Lava fountaining inside the Nyiragongo crater",
      "caption": "Nyiragongo crater, Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=800&auto=format&fit=crop",
      "alt": "A mountain gorilla in Virunga National Park",
      "caption": "A gorilla in Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1576526164505-9a2540866186?q=80&w=800&auto=format&fit=crop",
      "alt": "A gorilla mother with her baby near Mount Kahuzi",
      "caption": "Gorilla mother and baby, Mount Kahuzi"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The main destinations travellers ask about.",
  "highlights": [
    {
      "icon": "🌋",
      "title": "Virunga National Park",
      "text": "Africa’s oldest national park, with Nyiragongo, Nyamulagira and mountain gorillas."
    },
    {
      "icon": "🦍",
      "title": "Kahuzi-Biega National Park",
      "text": "Near Bukavu, named after two dormant volcanoes and home to Grauer’s gorillas."
    },
    {
      "icon": "🐒",
      "title": "Lola ya Bonobo",
      "text": "A forest sanctuary about 20 km from Kinshasa, next to the Petites Chutes de la Lukaya waterfalls."
    },
    {
      "icon": "🌊",
      "title": "Boyoma Falls, Kisangani",
      "text": "The series of rapids where the Congo River begins its great journey."
    },
    {
      "icon": "🦛",
      "title": "Upemba National Park",
      "text": "Lakes and river sections along the Lualaba, with hippos, crocodiles and water birds."
    },
    {
      "icon": "🦒",
      "title": "Garamba National Park",
      "text": "One of Africa’s oldest national parks and a UNESCO World Heritage site since 1980."
    }
  ],
  "seasonsIntro": "Congo is large, so seasons differ between the south, the centre and the east. In general, drier months are best for hiking and travel.",
  "seasons": [
    {
      "months": "June to August",
      "title": "Main dry season",
      "text": "Often the best time for the eastern volcanoes and forest treks, with firmer trails and clearer summit views."
    },
    {
      "months": "September to November",
      "title": "Rains return",
      "text": "More rain and cloud, but forests are green and quieter. Allow flexibility for hikes."
    },
    {
      "months": "December to February",
      "title": "Second dry spell in the east",
      "text": "A shorter drier period in the Kivu region with good chances of clear weather. The centre of the country stays wet."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "The wettest months across much of the country. Trails are slippery and roads can be hard going."
    }
  ],
  "gettingIntro": "Most international visitors fly into Kinshasa, while those heading to the east often cross from Rwanda.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly to Kinshasa",
      "text": "N’djili International Airport is the main gateway. Immigration commonly asks for a return or onward ticket, so keep a printed copy."
    },
    {
      "icon": "🚗",
      "title": "Cross from Rwanda to Goma",
      "text": "For Virunga, many travellers fly into Kigali, travel to Gisenyi on Lake Kivu and cross the border into Goma."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "Apply online for an e-visa before you travel and print it. Check the current fee and processing time on the official visa portal."
    },
    {
      "icon": "💉",
      "title": "Yellow fever certificate",
      "text": "A valid yellow fever vaccination certificate is required. Get vaccinated at least 10 days before you travel and carry the yellow card with your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Volcano Weekend",
      "sub": "3 days",
      "days": [
        "Arrive in Goma.",
        "Climb Nyiragongo and sleep on the crater rim.",
        "Descend and return to the border."
      ]
    },
    {
      "title": "Kinshasa and the Bonobos",
      "sub": "4 days",
      "days": [
        "Arrive in Kinshasa.",
        "Day trip to Lola ya Bonobo and the Lukaya waterfalls.",
        "Explore the city, markets and river.",
        "Depart."
      ]
    },
    {
      "title": "East Congo Adventure",
      "sub": "8 days",
      "days": [
        "Arrive in Kigali.",
        "Drive to Gisenyi and cross to Goma.",
        "Nyiragongo climb.",
        "Rest on Lake Kivu.",
        "Gorilla trek.",
        "Transfer towards Bukavu.",
        "Kahuzi-Biega visit.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Accommodation ranges from comfortable city hotels to basic cabins in the parks.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "Kinshasa and Goma have a good range of hotels, from mid-range to international standard."
    },
    {
      "icon": "⛺",
      "title": "Park cabins and camps",
      "text": "Parks offer simple cabins or camps near the trailheads, often included in the trek package."
    },
    {
      "icon": "🏡",
      "title": "Across the border",
      "text": "Many eastern trips use Gisenyi in Rwanda or Kigali as a comfortable base."
    }
  ],
  "prep": [
    "Apply for your e-visa before you travel and print the approval.",
    "Carry a valid yellow fever certificate. Entry can be refused without it.",
    "Bring enough US dollars in cash for your trip, as ATMs can be unreliable.",
    "Keep a printed return or onward flight booking ready for immigration.",
    "Ask your doctor about malaria prevention and other vaccinations.",
    "Go with an experienced local operator for park treks and remote travel."
  ],
  "faqs": [
    {
      "q": "Do I need a visa for Congo?",
      "a": "Yes. Most visitors apply for an e-visa online before travelling and carry a printout. Check the official portal for the current fee and rules."
    },
    {
      "q": "Do I need a yellow fever certificate?",
      "a": "Yes. A valid certificate is required for entry. Get vaccinated at least 10 days before you travel."
    },
    {
      "q": "Which currency should I bring?",
      "a": "US dollars in clean, recent notes are widely accepted. Congolese francs are used for small local purchases."
    },
    {
      "q": "What language is spoken?",
      "a": "French is the official language, and Lingala, Swahili, Kikongo and Tshiluba are widely spoken. In the east, Swahili is common."
    },
    {
      "q": "What is the best first trip?",
      "a": "Many travellers start with the Nyiragongo volcano hike or a visit to Lola ya Bonobo near Kinshasa."
    },
    {
      "q": "How much does it cost?",
      "a": "Costs vary a lot by route, park fees and how remote you go. Ask operators for current quotes."
    }
  ],
  "related": [
    {
      "href": "/guides/congo-drc/virunga",
      "label": "Virunga National Park",
      "text": "Nyiragongo lava lake and mountain gorillas."
    },
    {
      "href": "/guides/uganda/bwindi",
      "label": "Bwindi Impenetrable Forest",
      "text": "Mountain gorillas in Uganda."
    },
    {
      "href": "/guides/tanzania/mahale",
      "label": "Mahale Mountains",
      "text": "Chimpanzees on Lake Tanganyika."
    },
    {
      "href": "/guides/tanzania/gombe",
      "label": "Gombe Stream",
      "text": "Jane Goodall’s chimpanzee park."
    }
  ],
  "links": [
    {
      "label": "Virunga National Park (official)",
      "href": "https://virunga.org"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1519900328905-8dfa1aa9a294?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lava inside the Nyiragongo crater in Virunga National Park, DR Congo",
      "caption": "Democratic Republic of the Congo"
    },
    {
      "src": "https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain gorilla in Virunga National Park",
      "caption": "A gorilla in Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1576526164505-9a2540866186?q=80&w=1600&auto=format&fit=crop",
      "alt": "A gorilla mother with her baby near Mount Kahuzi",
      "caption": "Gorilla mother and baby, Mount Kahuzi"
    },
    {
      "src": "https://images.unsplash.com/photo-1587553891280-5b1c6bd79801?q=80&w=1600&auto=format&fit=crop",
      "alt": "A young mountain gorilla in the Virunga volcanoes",
      "caption": "A young mountain gorilla"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lake Kivu on the eastern border",
      "caption": "Lake Kivu, on the eastern border"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1519900328905-8dfa1aa9a294?q=80&w=900&auto=format&fit=crop",
      "alt": "Lava fountaining inside the Nyiragongo crater",
      "caption": "Nyiragongo crater, Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=900&auto=format&fit=crop",
      "alt": "A mountain gorilla in Virunga National Park",
      "caption": "A gorilla in Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1576526164505-9a2540866186?q=80&w=900&auto=format&fit=crop",
      "alt": "A gorilla mother with her baby near Mount Kahuzi",
      "caption": "Gorilla mother and baby, Mount Kahuzi"
    },
    {
      "src": "https://images.unsplash.com/photo-1587553891280-5b1c6bd79801?q=80&w=900&auto=format&fit=crop",
      "alt": "A young mountain gorilla in the Virunga volcanoes",
      "caption": "A young mountain gorilla"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=900&auto=format&fit=crop",
      "alt": "Lake Kivu on the eastern border",
      "caption": "Lake Kivu, on the eastern border"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1587553891280-5b1c6bd79801?q=80&w=1600&auto=format&fit=crop",
      "alt": "A young mountain gorilla in the Virunga volcanoes",
      "kicker": "Congo (DRC)",
      "title": "A young mountain gorilla"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lake Kivu on the eastern border",
      "kicker": "Congo (DRC)",
      "title": "Lake Kivu, on the eastern border"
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
              href="/safari"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Safari Packages
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Congo (DRC) Travel Guide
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
              href="/safari"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Safari Packages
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
            href="/safari"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Safari Packages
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
