import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata, buildFAQSchema } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Gorilla Trekking Rwanda 2027: Permit Price, Volcanoes Park Guide',
  description:
    'Plan a gorilla trek in Volcanoes National Park, Rwanda: permit price for 2027, the November to May offer, how to get there from Kigali, what to wear and FAQs.',
  path: '/guides/rwanda/volcanoes',
})

const photo = (id, width) => `https://images.unsplash.com/${id}?q=80&w=${width}&auto=format&fit=crop`

// Banner photos at the top. They change by themselves.
const SLIDES = [
  { id: 'photo-1605559911928-e03606ea0dc0', alt: 'A gorilla lying on green grass in Rwanda', caption: 'Resting on the grass' },
  { id: 'photo-1722291731448-3afe029611a6', alt: 'A mountain gorilla in a field of grass in Rwanda', caption: 'Mountain gorilla in Rwanda' },
  { id: 'photo-1589442690840-1c2c880254ac', alt: 'A mountain gorilla on green grass in Rwanda', caption: 'A gorilla in the green' },
  { id: 'photo-1722293104193-0f8a6cffd7f6', alt: 'A young mountain gorilla on a green slope in Rwanda', caption: 'A young gorilla' },
  { id: 'photo-1722293094576-424bd9b4aef9', alt: 'A mountain gorilla chewing on a green plant in Rwanda', caption: 'Lunch time' },
].map((p) => ({ ...p, src: photo(p.id, 1800) }))

// All photos, shown as a row to slide at the bottom.
const GALLERY = [
  { id: 'photo-1722293104193-0f8a6cffd7f6', alt: 'A young mountain gorilla on a green slope in Rwanda', caption: 'A young gorilla' },
  { id: 'photo-1722291731448-3afe029611a6', alt: 'A mountain gorilla in a field of grass in Rwanda', caption: 'Mountain gorilla in Rwanda' },
  { id: 'photo-1722293094576-424bd9b4aef9', alt: 'A mountain gorilla chewing on a green plant in Rwanda', caption: 'Lunch time' },
  { id: 'photo-1605559911928-e03606ea0dc0', alt: 'A gorilla lying on green grass in Rwanda', caption: 'Resting on the grass' },
  { id: 'photo-1692019007242-36158877ec96', alt: 'A person walking through a green field near Ruhengeri, Rwanda', caption: 'Farmland near Musanze' },
  { id: 'photo-1722293118543-c4aa084f3c91', alt: 'A mountain gorilla in the grass in Rwanda', caption: 'Hiding in the grass' },
  { id: 'photo-1589442690840-1c2c880254ac', alt: 'A mountain gorilla on green grass in Rwanda', caption: 'A gorilla in the green' },
  { id: 'photo-1631774991422-ccc98283d33f', alt: 'A large gorilla statue on a green lawn in Musanze, Rwanda', caption: 'Gorilla statue, Musanze' },
]

// What visitors from outside Africa pay, per person.
const FEES = [
  { park: 'Gorilla permit, 2027', usd: 'USD 1,500', note: 'Park entry, ranger guide and one hour with a gorilla family.' },
  { park: 'Gorilla permit, November to May offer', usd: 'about USD 1,050', note: '30% off. Nights in Akagera or Nyungwe may be required, so ask for the current conditions.' },
  { park: 'Golden monkeys', usd: 'about USD 100', note: 'Track playful golden monkeys in the bamboo.' },
  { park: 'Mount Bisoke or Dian Fossey hike', usd: 'about USD 75', note: 'A crater lake hike, or the walk to Dian Fossey’s grave.' },
]

// Gorilla trips in Uganda, for travellers who compare both countries.
const UGANDA = [
  { name: 'Gorilla Encounters', text: 'Gorilla trekking trips.', href: '/safari/gorilla-encounters-gorilla-trekking-761c65ea' },
  { name: 'Brovad Tours and Travel', text: 'Uganda gorilla tours.', href: '/safari/brovad-tours-and-travel-uganda-gorilla-tours-822eff45' },
]

const d = {
  "intro": "Volcanoes National Park is where Rwanda’s mountain gorillas live, on the forested slopes of the Virunga volcanoes close to the Congolese and Ugandan borders. It is the country’s top attraction and one of the best places in the world to see mountain gorillas.",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "North-west Rwanda, near Musanze, about 3 hours from Kigali"
    },
    {
      "icon": "📏",
      "title": "Park size",
      "value": "About 160 km²"
    },
    {
      "icon": "⛰️",
      "title": "Elevation",
      "value": "2,400 m to 4,507 m"
    },
    {
      "icon": "🦍",
      "title": "Gorilla families",
      "value": "12 habituated families open to visitors"
    },
    {
      "icon": "🎟️",
      "title": "Permit",
      "value": "USD 1,500 per person per trek for visitors from outside Africa"
    },
    {
      "icon": "⏱️",
      "title": "Time with gorillas",
      "value": "One hour once the family is found"
    },
    {
      "icon": "🎂",
      "title": "Minimum age",
      "value": "15 years"
    },
    {
      "icon": "🚶",
      "title": "Trek length",
      "value": "From about 2 to 7 hours"
    }
  ],
  "why": [
    "There are few wildlife experiences like watching a wild mountain gorilla family up close: silverbacks resting, mothers carrying babies, young gorillas playing. Volcanoes National Park makes this possible with careful rules that protect the animals and fund conservation.",
    "Getting here is easy. Kigali is about three hours away by road, Musanze town has hotels and restaurants, and the park headquarters at Kinigi is a short drive from town. You can do a gorilla trek in a trip as short as three days.",
    "The park is also beautiful in its own right, with five volcanoes rising above bamboo forest and farmland, and a network of lava tubes at the Musanze Caves nearby."
  ],
  "activitiesIntro": "Gorilla trekking is the main activity. Other hikes and cultural visits fill a longer stay.",
  "activities": [
    {
      "icon": "🦍",
      "title": "Gorilla trekking",
      "text": "Groups of up to eight visitors are assigned to a gorilla family at the Kinigi briefing. Trekking starts early, takes from about 2 to 7 hours depending on where the gorillas have moved, and ends with an hour of viewing time. The permit includes park entry and ranger support."
    },
    {
      "icon": "🕳️",
      "title": "Musanze Caves",
      "text": "A network of lava tubes about 2 km long near the park entrance, formed by ancient volcanic activity."
    },
    {
      "icon": "🌋",
      "title": "Volcano hikes",
      "text": "Hike with a guide to the crater lake on Mount Bisoke, or to the place where Dian Fossey worked and is buried. Each hike costs about USD 75."
    },
    {
      "icon": "🥁",
      "title": "Cultural visits",
      "text": "Community experiences near the park share local music, crafts and farming life."
    },
    {
      "icon": "🎉",
      "title": "Kwita Izina",
      "text": "Rwanda’s annual gorilla-naming ceremony celebrates conservation through music, culture and community involvement."
    },
    {
      "icon": "🏨",
      "title": "Lodge life",
      "text": "Many lodges look straight onto the volcanoes, so even a rest day has a view."
    }
  ],
  "highlightsIntro": "Gorillas, volcanoes and forest within a short drive of each other.",
  "highlights": [
    {
      "icon": "🦍",
      "title": "Mountain gorillas",
      "text": "Habituated families of gorillas, each with its own silverback."
    },
    {
      "icon": "🌋",
      "title": "Five volcanoes",
      "text": "The Virunga peaks rise to 4,507 m above the park."
    },
    {
      "icon": "🎋",
      "title": "Bamboo forest",
      "text": "Dense bamboo on the lower slopes, a favourite gorilla food."
    },
    {
      "icon": "🐒",
      "title": "Golden monkeys",
      "text": "Lively golden monkeys live in the bamboo. Tracking costs about USD 100."
    },
    {
      "icon": "🕳️",
      "title": "Lava tubes",
      "text": "The Musanze Caves lie close to the park entrance."
    },
    {
      "icon": "🌄",
      "title": "Farmland views",
      "text": "Terraced fields and green hills stretch below the forest edge."
    }
  ],
  "seasonsIntro": "Trekking runs all year. Dry months are more comfortable, but gorillas are seen in every season.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Long dry season",
      "text": "The most popular and driest months. Book permits early."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "Showers and fewer visitors, with greener forest."
    },
    {
      "months": "December to February",
      "title": "Short dry season",
      "text": "Another good window with drier trails."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "The wettest period, with muddy trails and the fewest visitors."
    }
  ],
  "gettingIntro": "Volcanoes National Park is a comfortable day’s travel from Kigali.",
  "getting": [
    {
      "icon": "🚗",
      "title": "Drive from Kigali",
      "text": "The park lies in north-west Rwanda, around three hours from Kigali by road. Many travellers hire a car with a driver."
    },
    {
      "icon": "🚌",
      "title": "Public minibus to Musanze",
      "text": "You can take a public minibus taxi to Musanze and then hire a vehicle to Kinigi, where the trek begins."
    },
    {
      "icon": "🎟️",
      "title": "Book the permit",
      "text": "Permits are issued by the Rwanda Development Board, either directly online or through an operator. Book early for peak months."
    },
    {
      "icon": "⏰",
      "title": "Be at Kinigi early",
      "text": "Arrive around 6:30 to 7:00 am at the park headquarters for registration and the briefing. Bring your passport and permit."
    }
  ],
  "itineraries": [
    {
      "title": "Express Gorilla Trek",
      "sub": "3 days",
      "days": [
        "Arrive in Kigali and drive to Musanze.",
        "Gorilla trek and afternoon rest.",
        "Drive back to Kigali and depart."
      ]
    },
    {
      "title": "Gorillas and Caves",
      "sub": "4 days",
      "days": [
        "Arrive and drive to Musanze.",
        "Gorilla trek.",
        "Musanze Caves and a cultural visit.",
        "Return to Kigali."
      ]
    },
    {
      "title": "Volcanoes and Lake Kivu",
      "sub": "6 days",
      "days": [
        "Arrive in Kigali.",
        "Drive to Musanze.",
        "Gorilla trek.",
        "Volcano hike or golden monkeys.",
        "Drive to Lake Kivu.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Musanze and the lodges around the park cover all budgets.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Musanze town",
      "text": "Hotels and guesthouses at lower prices, with restaurants close by."
    },
    {
      "icon": "🏔️",
      "title": "Lodges near the park",
      "text": "Mid-range and luxury lodges around Kinigi with volcano views."
    },
    {
      "icon": "🏡",
      "title": "Budget options",
      "text": "Basic guesthouses and community stays are available. Ask your operator."
    }
  ],
  "prep": [
    "Bring your passport on the day of the trek. It is checked at registration.",
    "Wear waterproof boots, long trousers, long sleeves and gardening gloves for stinging nettles.",
    "Pack a rain jacket, water, snacks and a camera without flash.",
    "Visitors must be at least 15 years old.",
    "Keep your distance from the gorillas and follow your guide’s instructions.",
    "Tell the rangers if you are ill, because gorillas can catch human illnesses."
  ],
  "faqs": [
    {
      "q": "How much is the gorilla permit?",
      "a": "USD 1,500 per person per trek for visitors from outside Africa. From November to May a 30% offer brings it to about USD 1,050. Nights in Akagera or Nyungwe may be required, so ask your operator for the current conditions."
    },
    {
      "q": "How long do I spend with the gorillas?",
      "a": "One hour once the family is found."
    },
    {
      "q": "How difficult is the trek?",
      "a": "Treks run from about 2 to 7 hours depending on where the gorillas are. You can ask for a family that is easier or harder to reach."
    },
    {
      "q": "How many people can visit a family?",
      "a": "Up to eight visitors per gorilla family per day."
    },
    {
      "q": "What is the minimum age?",
      "a": "You must be at least 15 years old."
    },
    {
      "q": "Can I hire a porter?",
      "a": "Yes. Porters can carry your bag and help you on steep sections, and they support local families."
    }
  ],
  "related": [
    {
      "href": "/guides/rwanda",
      "label": "Rwanda Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/uganda/bwindi",
      "label": "Bwindi Impenetrable Forest",
      "text": "Gorilla trekking in Uganda."
    },
    {
      "href": "/guides/congo-drc/virunga",
      "label": "Virunga National Park",
      "text": "Nyiragongo lava lake and gorillas."
    },
    {
      "href": "/guides/congo-drc/kahuzi-biega",
      "label": "Kahuzi-Biega",
      "text": "Grauer’s gorillas near Bukavu."
    }
  ],
  "links": [
    {
      "label": "Rwanda Development Board gorilla tracking",
      "href": "https://visitrwandabookings.rdb.rw/rdbportal/web/rdb/mountain-gorilla-tracking"
    }
  ]
}

export default function Page() {
  const faqSchema = buildFAQSchema(d.faqs.map((f) => ({ question: f.q, answer: f.a })))

  return (
    <main className="min-h-screen bg-orange-50 text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Banner */}
      <HeroSlider slides={SLIDES}>
        <div className="mx-auto w-full max-w-7xl px-6 pb-8 pt-32">
          <Link href="/guides/rwanda" className="text-sm font-semibold text-amber-300 hover:underline">
            ← Rwanda Travel Guide
          </Link>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            🇷🇼 Volcanoes National Park
          </p>
          <h1 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-7xl">Gorilla Trekking in Rwanda</h1>
          <p className="mt-5 max-w-3xl text-lg font-medium leading-8 text-white sm:text-xl">
            Walk through the bamboo with a ranger and spend one hour with a wild mountain gorilla
            family, about three hours from Kigali.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#trips-stays"
              className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 shadow-lg hover:bg-amber-300"
            >
              See Trips & Stays
            </a>
            <a
              href="#permit"
              className="rounded-xl border border-white/50 bg-white/15 px-6 py-3 text-center font-semibold hover:bg-white/25"
            >
              Permit prices
            </a>
          </div>
        </div>
      </HeroSlider>

      {/* Trips, stays and trip request, near the top */}
      <div id="trips-stays" className="scroll-mt-16 pt-10">
        <GuideTripCta country="Rwanda" links={d.links} wide />
      </div>

      {/* Permit prices */}
      <Band id="permit" colors="from-amber-400 via-orange-500 to-rose-600">
        <BandTitle title="🎟️ What the gorilla permit costs" text="For visitors from outside Africa. Transport, room and tips are extra." />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEES.map((f) => (
            <div key={f.park} className="rounded-3xl bg-white p-6 text-gray-900 shadow-lg">
              <h3 className="font-bold">{f.park}</h3>
              <p className="mt-2 text-2xl font-extrabold text-orange-700">{f.usd}</p>
              <p className="mt-2 leading-6 text-gray-800">{f.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-lg font-semibold [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">
          Permits are limited each day. Book early for June to September and December to February.
        </p>
      </Band>

      {/* At a glance */}
      <Section title="📌 The park at a glance" label="bg-amber-600">
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {d.facts.map((f, i) => (
            <div key={f.title} className={`rounded-2xl p-5 ${TINTS[i % TINTS.length]}`}>
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 font-extrabold">{f.title}</h3>
              <p className="mt-1 leading-6 text-gray-800">{f.value}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why visit */}
      <Section title="🌍 Why come here" label="bg-rose-600">
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-8 text-gray-800">
            <p className="font-semibold">{d.intro}</p>
            {d.why.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <img
            src={photo('photo-1722291731448-3afe029611a6', 1200)}
            alt="A mountain gorilla in a field of grass in Rwanda"
            loading="lazy"
            className="h-80 w-full rounded-3xl object-cover shadow-lg saturate-[1.2] lg:h-full"
          />
        </div>
      </Section>

      {/* What to do */}
      <Band id="things-to-do" colors="from-sky-600 via-cyan-600 to-teal-600">
        <BandTitle title="🧭 What to do" text={d.activitiesIntro} />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {d.activities.map((a) => (
            <WhiteCard key={a.title} icon={a.icon} title={a.title} text={a.text} />
          ))}
        </div>
      </Band>

      {/* Highlights */}
      <Section title="🌋 What you can see" label="bg-violet-600" text={d.highlightsIntro}>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {d.highlights.map((h, i) => (
            <div key={h.title} className={`rounded-2xl p-6 ${TINTS[i % TINTS.length]}`}>
              <div className="text-3xl">{h.icon}</div>
              <h3 className="mt-3 text-lg font-extrabold">{h.title}</h3>
              <p className="mt-2 leading-7 text-gray-800">{h.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Big photo */}
      <section className="relative isolate flex min-h-[70vh] items-end overflow-hidden bg-green-950 text-white">
        <img
          src={photo('photo-1722293104193-0f8a6cffd7f6', 1800)}
          alt="A young mountain gorilla on a green slope in Rwanda"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover saturate-[1.2]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#064e3b]/90 via-[#064e3b]/20 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6 py-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">One hour, once found</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-5xl">The hour you will talk about for years</h2>
          <Link
            href="/request-a-trip?destination=Rwanda"
            className="mt-6 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 hover:bg-amber-300"
          >
            Request a gorilla trip
          </Link>
        </div>
      </section>

      {/* Seasons */}
      <Section title="🗓️ Best time to visit" label="bg-orange-600" text={d.seasonsIntro}>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {d.seasons.map((x, i) => (
            <div key={x.months} className={`rounded-2xl p-6 ${TINTS[i % TINTS.length]}`}>
              <p className="font-extrabold">{x.months}</p>
              <h3 className="mt-1 text-lg font-bold">{x.title}</h3>
              <p className="mt-2 leading-7 text-gray-800">{x.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Itineraries */}
      <Band id="itineraries" colors="from-emerald-700 via-green-600 to-lime-700">
        <BandTitle
          title="🗺️ Sample itineraries"
          text="Ideas to adapt with your operator. Flight days and weather can change the order."
        />
        <div className="mt-8 grid items-start gap-5 lg:grid-cols-3">
          {d.itineraries.map((it) => (
            <div key={it.title} className="rounded-3xl bg-white p-6 text-gray-900 shadow-lg">
              <h3 className="text-xl font-extrabold">{it.title}</h3>
              <p className="mt-1 font-bold text-orange-700">{it.sub}</p>
              <ol className="mt-4 space-y-3">
                {it.days.map((day, i) => (
                  <li key={day} className="flex gap-3 leading-6 text-gray-800">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{day}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Band>

      {/* Getting there */}
      <Section title="🚙 How to get there" label="bg-sky-700" text={d.gettingIntro}>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {d.getting.map((g, i) => (
            <div key={g.title} className={`rounded-2xl p-6 ${TINTS[(i + 1) % TINTS.length]}`}>
              <div className="text-3xl">{g.icon}</div>
              <h3 className="mt-3 text-lg font-extrabold">{g.title}</h3>
              <p className="mt-2 leading-7 text-gray-800">{g.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Where to stay */}
      <Section title="🏕️ Where to stay" label="bg-emerald-700" text={d.stayIntro}>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {d.stay.map((x, i) => (
            <div key={x.title} className={`rounded-2xl p-6 ${TINTS[(i + 2) % TINTS.length]}`}>
              <div className="text-3xl">{x.icon}</div>
              <h3 className="mt-3 text-lg font-extrabold">{x.title}</h3>
              <p className="mt-2 leading-7 text-gray-800">{x.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Packing */}
      <Section title="🎒 Packing and preparation" label="bg-amber-600">
        <ul className="mt-6 grid gap-3 rounded-3xl bg-amber-100 p-6 sm:grid-cols-2">
          {d.prep.map((t) => (
            <li key={t} className="flex gap-3 leading-7 text-gray-800">
              <span className="font-bold text-emerald-700">✔</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Questions */}
      <Section id="faq" title="❓ Common questions" label="bg-violet-600">
        <div className="mt-6 space-y-3">
          {d.faqs.map((f) => (
            <details key={f.q} className="rounded-2xl bg-violet-100 p-5">
              <summary className="cursor-pointer font-bold">{f.q}</summary>
              <p className="mt-3 leading-7 text-gray-800">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Compare with Uganda and read on */}
      <Section title="🦍 Compare and read on" label="bg-emerald-700" text="A gorilla permit in Uganda costs USD 800. These operators run gorilla trips there.">
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {UGANDA.map((u) => (
            <Link key={u.href} href={u.href} className="rounded-2xl bg-amber-200 p-6 transition hover:-translate-y-1">
              <h3 className="text-lg font-extrabold">{u.name}</h3>
              <p className="mt-1 text-gray-800">{u.text}</p>
              <p className="mt-3 font-bold text-emerald-800">View offer →</p>
            </Link>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {d.related.map((r, i) => (
            <Link key={r.href} href={r.href} className={`rounded-2xl p-6 transition hover:-translate-y-1 ${TINTS[(i + 1) % TINTS.length]}`}>
              <h3 className="font-extrabold">{r.label}</h3>
              <p className="mt-1 leading-6 text-gray-800">{r.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* All photos */}
      <Band id="photos" colors="from-violet-700 via-fuchsia-700 to-orange-600">
        <BandTitle title="📸 Gorilla country in pictures" text="Slide to see them all." />
        <div className="mt-8">
          <SwipeStrip label="Rwanda gorilla photos">
            {GALLERY.map((p) => (
              <figure key={p.id} className="w-full overflow-hidden rounded-3xl bg-white text-gray-900 shadow-lg">
                <img
                  src={photo(p.id, 900)}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover saturate-[1.2]"
                />
                <figcaption className="p-4 font-bold">{p.caption}</figcaption>
              </figure>
            ))}
          </SwipeStrip>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/request-a-trip?destination=Rwanda"
            className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300"
          >
            Request a gorilla trip
          </Link>
          <Link
            href="/guides"
            className="rounded-xl border border-white/50 bg-white/15 px-6 py-3 text-center font-semibold hover:bg-white/25"
          >
            More travel guides
          </Link>
        </div>
      </Band>
    </main>
  )
}

// Soft colours for the small cards.
const TINTS = ['bg-amber-200', 'bg-sky-200', 'bg-rose-200', 'bg-emerald-200']

function Band({ id, colors, children }) {
  return (
    <section id={id} className={`scroll-mt-16 bg-gradient-to-br text-white ${colors}`}>
      <div className="mx-auto max-w-7xl px-6 py-14">{children}</div>
    </section>
  )
}

function BandTitle({ title, text }) {
  return (
    <div className="[text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">
      <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {text ? <p className="mt-3 max-w-3xl text-lg font-semibold">{text}</p> : null}
    </div>
  )
}

function Section({ id, title, label, text, children }) {
  return (
    <section id={id} className="mx-auto max-w-7xl scroll-mt-16 px-6 py-10">
      <h2 className={`inline-block rounded-xl px-5 py-2 text-xl font-extrabold text-white shadow sm:text-3xl ${label}`}>
        {title}
      </h2>
      {text ? <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-800">{text}</p> : null}
      {children}
    </section>
  )
}

function WhiteCard({ icon, title, text }) {
  return (
    <article className="rounded-3xl bg-white p-6 text-gray-900 shadow-lg">
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-3 text-xl font-extrabold">{title}</h3>
      <p className="mt-2 leading-7 text-gray-800">{text}</p>
    </article>
  )
}
