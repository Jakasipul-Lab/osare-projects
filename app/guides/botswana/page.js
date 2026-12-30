import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import BotswanaBestTime from '@/components/BotswanaBestTime'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Botswana Safari Guide: Okavango, Chobe, Park Fees & Best Time',
  description: 'Plan a Botswana safari: Okavango Delta, Chobe elephants, Moremi and the Kalahari, with park fees, the best months, visa rules and sample itineraries.',
  path: '/guides/botswana',
})

const photo = (id, width) => `https://images.unsplash.com/${id}?q=80&w=${width}&auto=format&fit=crop`

// Banner photos at the top. They change by themselves.
const SLIDES = [
  { id: 'photo-1759215290828-1386d7997e3e', alt: 'Elephants and antelope beside a wide river in Chobe National Park', caption: 'Chobe National Park', href: '/guides/botswana/chobe-national-park' },
  { id: 'photo-1759252973843-957dc1b5e0e5', alt: 'People poling a boat through a grassy wetland in the Okavango Delta', caption: 'Okavango Delta by mokoro', href: '/guides/botswana/okavango-delta' },
  { id: 'photo-1593507105697-ec89b79ca16e', alt: 'A lion in Botswana', caption: 'Lion country', href: '/guides/botswana/central-kalahari-game-reserve' },
  { id: 'photo-1590214780567-b48c7c927b7c', alt: 'Two hippos wading through a shallow river', caption: 'Hippos in the Delta', href: '/guides/botswana/moremi-game-reserve' },
  { id: 'photo-1503854144276-e720c3e0ac2c', alt: 'A herd of zebras', caption: 'Zebras of the pans', href: '/guides/botswana/makgadikgadi-nxai-pans' },
].map((p) => ({ ...p, src: photo(p.id, 1800) }))

// The five Botswana guides, shown near the top.
const PLACES = [
  { id: 'photo-1759215290881-cc6a8ccbb37e', alt: 'A herd of elephants walking along a riverbank', href: '/guides/botswana/chobe-national-park', title: 'Chobe', text: 'Elephant herds and boat safaris on the river.', label: 'bg-emerald-600' },
  { id: 'photo-1759252973843-957dc1b5e0e5', alt: 'People poling a boat through a grassy wetland', href: '/guides/botswana/okavango-delta', title: 'Okavango Delta', text: 'Glide past islands in a mokoro canoe.', label: 'bg-sky-600' },
  { id: 'photo-1516799175873-1d0a42e4a668', alt: 'A leopard on a tree', href: '/guides/botswana/moremi-game-reserve', title: 'Moremi', text: 'Leopards, lions and wild dogs.', label: 'bg-rose-600' },
  { id: 'photo-1503854144276-e720c3e0ac2c', alt: 'A herd of zebras', href: '/guides/botswana/makgadikgadi-nxai-pans', title: 'Makgadikgadi & Nxai Pans', text: 'White salt pans, baobabs and zebra herds.', label: 'bg-violet-600' },
  { id: 'photo-1593507105697-ec89b79ca16e', alt: 'A lion in Botswana', href: '/guides/botswana/central-kalahari-game-reserve', title: 'Central Kalahari', text: 'Black-maned lions in open desert.', label: 'bg-orange-600' },
]

// All photos, shown as a row to slide at the bottom.
const GALLERY = [
  { id: 'photo-1671931637697-7059ebc6cff1', alt: 'A herd of elephants next to water', caption: 'Elephants at the water' },
  { id: 'photo-1516799175873-1d0a42e4a668', alt: 'A leopard on a tree', caption: 'A leopard resting in a tree' },
  { id: 'photo-1759252973843-957dc1b5e0e5', alt: 'People poling a boat through a grassy wetland', caption: 'A mokoro trip in the Delta' },
  { id: 'photo-1503656142023-618e7d1f435a', alt: 'Two zebras on a grass field', caption: 'Zebras on the grassland' },
  { id: 'photo-1704236153953-5d4a7ad5a456', alt: 'A flock of birds on the shore of a lake', caption: 'Birds at a waterhole' },
  { id: 'photo-1759215290963-bc053d521edc', alt: 'Elephants walking along a riverbank in an arid landscape', caption: 'Dry-season riverbank' },
  { id: 'photo-1590214780567-b48c7c927b7c', alt: 'Two hippos wading through a shallow river', caption: 'Hippos in shallow water' },
  { id: 'photo-1593507105697-ec89b79ca16e', alt: 'A lion in Botswana', caption: 'A lion in Botswana' },
  { id: 'photo-1652778287834-d626affb8eff', alt: 'A lone tree reflected in calm lake water', caption: 'A lone tree in still water' },
  { id: 'photo-1759215290881-cc6a8ccbb37e', alt: 'A herd of elephants walking along a riverbank', caption: 'Elephants by the river' },
  { id: 'photo-1503854144276-e720c3e0ac2c', alt: 'A herd of zebras', caption: 'A zebra herd' },
  { id: 'photo-1759215290828-1386d7997e3e', alt: 'Elephants and antelope by a wide river', caption: 'Elephants and antelope' },
]

// Park fees per adult per day, for visitors from abroad.
const FEES = [
  { park: 'Chobe and Moremi', usd: 'about USD 20', pula: 'P270 per adult, per day' },
  { park: 'Chobe and Moremi with a licensed Botswana operator', usd: 'about USD 14', pula: 'P190 per adult, per day' },
  { park: 'Makgadikgadi, Nxai Pan and Central Kalahari', usd: 'about USD 14', pula: 'P190 per adult, per day' },
]

const d = {
  "intro": "Botswana is known for some of the best wildlife viewing in Africa and for its focus on low-impact safaris. It has the Okavango Delta, a UNESCO inland delta, Chobe National Park with huge elephant herds, the salt pans of Makgadikgadi and the vast Central Kalahari.",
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
      "text": "Take a boat and game drive for elephants along the Chobe River."
    },
    {
      "icon": "🛶",
      "title": "Mokoro in the Delta",
      "text": "Glide through channels in a traditional dugout canoe."
    },
    {
      "icon": "🐆",
      "title": "Big cats and wild dogs",
      "text": "Look for predators in Moremi and the Delta concessions."
    },
    {
      "icon": "🦓",
      "title": "Zebra migration",
      "text": "See herds in Nxai Pan and Makgadikgadi in the rains."
    },
    {
      "icon": "🏜️",
      "title": "Kalahari wilderness",
      "text": "Explore Deception Valley and the Central Kalahari."
    },
    {
      "icon": "🌌",
      "title": "Stargazing",
      "text": "Enjoy huge, dark skies in the pans and the desert."
    }
  ],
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
      "q": "How much are the park fees?",
      "a": "Adults from abroad pay P270 per day in Chobe and Moremi, about USD 20. Clients of a licensed Botswana tour operator pay P190. A higher fee was planned for April 2026 but was postponed, so check the current rate before you travel."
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
  "links": []
}

export default function Page() {
  return (
    <main className="min-h-screen bg-orange-50 text-gray-900">
      {/* Banner */}
      <HeroSlider slides={SLIDES}>
        <div className="mx-auto w-full max-w-7xl px-6 pb-8 pt-32">
          <Link href="/guides" className="text-sm font-semibold text-amber-300 hover:underline">
            ← Travel Guides
          </Link>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            🇧🇼 Elephants, water and wild desert
          </p>
          <h1 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-7xl">Botswana Safari Guide</h1>
          <p className="mt-5 max-w-3xl text-lg font-medium leading-8 text-white sm:text-xl">
            Watch huge elephant herds in Chobe, float through the Okavango Delta and sleep under
            the stars of the Kalahari.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#places"
              className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 shadow-lg hover:bg-amber-300"
            >
              See the top places
            </a>
            <a
              href="#plan"
              className="rounded-xl border border-white/50 bg-white/15 px-6 py-3 text-center font-semibold hover:bg-white/25"
            >
              Plan this trip
            </a>
          </div>
        </div>
      </HeroSlider>

      {/* Top places, near the top */}
      <Band id="places" colors="from-amber-400 via-orange-500 to-rose-600">
        <BandTitle title="🐘 Top places in Botswana" text="Tap a photo to open the full guide." />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PLACES.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white text-gray-900 shadow-lg transition hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={photo(p.id, 900)}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover saturate-[1.2] transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-extrabold">{p.title}</h3>
                <p className="mt-2 flex-1 leading-6 text-gray-700">{p.text}</p>
                <span className={`mt-4 rounded-xl px-4 py-3 text-center font-bold text-white ${p.label}`}>
                  Read the guide →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Band>

      {/* Trip request, near the top */}
      <section id="plan" className="scroll-mt-16 bg-gradient-to-r from-emerald-800 to-green-600 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold">Want to see Botswana?</h2>
            <p className="mt-2 text-lg font-medium">Tell us what you want to see. Asking is free.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/request-a-trip?destination=Botswana"
              className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300"
            >
              Request a Botswana trip
            </Link>
            <a
              href={`https://wa.me/254758378729?text=${encodeURIComponent('Hello OSARE, I am planning a trip to Botswana.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/60 bg-white/15 px-6 py-3 text-center font-bold hover:bg-white/25"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <Section title="📌 Botswana at a glance" label="bg-amber-600">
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
      <Section title="🌍 Why visit Botswana" label="bg-rose-600">
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-8 text-gray-800">
            <p className="font-semibold">{d.intro}</p>
            {d.why.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <img
            src={photo('photo-1671931637697-7059ebc6cff1', 1200)}
            alt="A herd of elephants next to water"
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
      <Section title="🦁 Sights to include" label="bg-violet-600" text={d.highlightsIntro}>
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
      <section className="relative isolate flex min-h-[60vh] items-end overflow-hidden bg-sky-900 text-white">
        <img
          src={photo('photo-1759252973843-957dc1b5e0e5', 1800)}
          alt="People poling a boat through a grassy wetland in the Okavango Delta"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover saturate-[1.2]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0c4a6e]/90 via-[#0c4a6e]/25 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6 py-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">Okavango Delta</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-5xl">A river that never reaches the sea</h2>
          <Link
            href="/guides/botswana/okavango-delta"
            className="mt-6 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 hover:bg-amber-300"
          >
            Explore the Delta
          </Link>
        </div>
      </section>

      {/* Park fees */}
      <Section id="park-fees" title="💵 Park fees" label="bg-emerald-700" text="What visitors from abroad pay to enter. Guided trips often include it, so ask.">
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {FEES.map((f, i) => (
            <div key={f.park} className={`rounded-2xl p-6 ${TINTS[(i + 3) % TINTS.length]}`}>
              <h3 className="font-bold">{f.park}</h3>
              <p className="mt-2 text-2xl font-extrabold">{f.usd}</p>
              <p className="mt-1 text-gray-800">{f.pula}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl leading-7 text-gray-800">
          Vehicles and camping cost extra. A rise planned for April 2026 was postponed, so check the
          current rate before you travel.
        </p>
      </Section>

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

      {/* Month by month table */}
      <div className="mx-auto max-w-7xl px-6">
        <BotswanaBestTime />
      </div>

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

      {/* Explore boxes and business invite */}
      <div className="pt-6">
        <GuideTripCta country="Botswana" links={d.links} wide />
      </div>

      {/* All photos */}
      <Band id="photos" colors="from-violet-700 via-fuchsia-700 to-orange-600">
        <BandTitle title="📸 Botswana in pictures" text="Slide to see them all." />
        <div className="mt-8">
          <SwipeStrip label="Botswana photos">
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
            href="/request-a-trip?destination=Botswana"
            className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300"
          >
            Request a Botswana trip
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
