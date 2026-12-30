import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata, buildFAQSchema } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Rwanda Travel Guide 2027: Gorilla Permit Price, Visa & Safari | OSARE',
  description:
    'Plan a Rwanda trip: gorilla permit price for 2027, visa on arrival, best time, Akagera safari, Nyungwe, Lake Kivu and Kigali, with sample itineraries.',
  path: '/guides/rwanda',
})

// Photos: free Unsplash License, all taken in Rwanda or on the Lake Kivu border.
const photo = (id, width) =>
  `https://images.unsplash.com/${id}?q=80&w=${width}&auto=format&fit=crop`

// Banner photos at the top. They change by themselves.
const SLIDES = [
  { id: 'photo-1605559911928-e03606ea0dc0', alt: 'A gorilla lying on green grass in Rwanda', caption: 'Volcanoes National Park', href: '/guides/rwanda/volcanoes' },
  { id: 'photo-1665070385454-5e0c4421a38c', alt: 'A giraffe and a vehicle on a dirt road in Akagera National Park', caption: 'Akagera National Park', href: '/guides/rwanda/akagera' },
  { id: 'photo-1514548383638-cef9251a73ec', alt: 'Lake Kivu on the Rwandan border', caption: 'Lake Kivu' },
  { id: 'photo-1687986261123-b17f08f2796c', alt: 'Sunset over the tall buildings of Kigali', caption: 'Kigali', href: '/guides/rwanda/kigali' },
  { id: 'photo-1489640818597-89b1edc97db5', alt: 'A road beside the forest in Nyungwe, Rwanda', caption: 'Nyungwe Forest', href: '/guides/rwanda/nyungwe' },
  { id: 'photo-1511283878565-0833bf39de9d', alt: 'Silhouetted trees in a misty field under an orange sky near Kigali', caption: 'Sunrise near Kigali' },
].map((p) => ({ ...p, src: photo(p.id, 1800) }))

// All photos, shown as a row to slide at the bottom.
const GALLERY = [
  { id: 'photo-1665069674630-bdbf943f7a6a', alt: 'A group of elephants walking down a dirt road in Akagera National Park', caption: 'Elephants on the road in Akagera' },
  { id: 'photo-1605559911928-e03606ea0dc0', alt: 'A gorilla lying on green grass in Rwanda', caption: 'A gorilla in Rwanda' },
  { id: 'photo-1511283878565-0833bf39de9d', alt: 'Silhouetted trees in a misty field under an orange sky near Kigali', caption: 'Sunrise over misty fields' },
  { id: 'photo-1664793484534-497c51a08efb', alt: 'Zebras on the grassland of Akagera National Park', caption: 'Zebras in Akagera' },
  { id: 'photo-1687986261123-b17f08f2796c', alt: 'Sunset over the tall buildings of Kigali', caption: 'Sunset over Kigali' },
  { id: 'photo-1692019007242-36158877ec96', alt: 'A person walking through a green field near Ruhengeri, Rwanda', caption: 'Green farmland near Ruhengeri (Musanze)' },
  { id: 'photo-1514548383638-cef9251a73ec', alt: 'Lake Kivu on the Rwandan border', caption: 'Lake Kivu' },
  { id: 'photo-1665070385454-5e0c4421a38c', alt: 'A giraffe and a vehicle on a dirt road in Akagera National Park', caption: 'Giraffe crossing in Akagera' },
  { id: 'photo-1489640818597-89b1edc97db5', alt: 'A road beside the forest in Nyungwe, Rwanda', caption: 'The road through Nyungwe' },
  { id: 'photo-1786795468102-84cd1ac41cd8', alt: 'An aerial view of Nyandungu Eco-Park in Kigali with paths and ponds', caption: 'Nyandungu Eco-Park, Kigali' },
  { id: 'photo-1689013398932-b576a11e07a1', alt: 'A view over Kigali from a hilltop', caption: 'Kigali from a hilltop' },
]

const DESTINATIONS = [
  { title: 'Volcanoes National Park', tag: 'Gorillas', text: 'Rwanda’s mountain gorilla families and the volcano hikes, about three hours from Kigali.', href: '/guides/rwanda/volcanoes', id: 'photo-1605559911928-e03606ea0dc0', alt: 'A gorilla lying on green grass in Rwanda' },
  { title: 'Akagera National Park', tag: 'Big Five safari', text: 'Savannah, lakes and boat trips in the east, with lions, elephants, giraffes and rhinos.', href: '/guides/rwanda/akagera', id: 'photo-1664793484534-497c51a08efb', alt: 'Zebras on the grassland of Akagera National Park' },
  { title: 'Nyungwe Forest', tag: 'Chimpanzees', text: 'One of Africa’s oldest rainforests, with chimpanzees, colobus monkeys and a canopy walkway.', href: '/guides/rwanda/nyungwe', id: 'photo-1489640818597-89b1edc97db5', alt: 'A road beside the forest in Nyungwe, Rwanda' },
  { title: 'Kigali', tag: 'Capital city', text: 'Museums, craft markets, cafés and hilltop views in a clean and orderly capital.', href: '/guides/rwanda/kigali', id: 'photo-1689013398932-b576a11e07a1', alt: 'A view over Kigali from a hilltop' },
]

const ACTIVITIES = [
  {
    "icon": "🦍",
    "title": "Gorilla trekking",
    "text": "Volcanoes National Park near Musanze has habituated gorilla families that visitors can trek to. Permits are issued by the Rwanda Development Board and cost USD 1,500 per person per trek for foreign non-residents, which includes one hour with the gorillas."
  },
  {
    "icon": "🐒",
    "title": "Chimpanzees and canopy walk",
    "text": "Nyungwe Forest in the southwest is one of Africa’s oldest rainforests, with chimpanzee trekking, colobus monkeys and a high canopy walkway."
  },
  {
    "icon": "🦁",
    "title": "Savannah safari",
    "text": "Akagera National Park in the east has lions, elephants, giraffes, zebras, hippos and rhinos, along with boat trips on its lakes."
  },
  {
    "icon": "🌊",
    "title": "Lake Kivu",
    "text": "Beaches, kayaking and relaxed lakeside towns such as Gisenyi (Rubavu) and Kibuye make a calm end to a trek-heavy trip."
  },
  {
    "icon": "🏙️",
    "title": "Kigali",
    "text": "Museums, craft markets, cafés and viewpoints in a clean and walkable capital."
  },
  {
    "icon": "🥾",
    "title": "Volcano hikes",
    "text": "Beyond gorillas, the Virunga volcanoes offer hikes to crater lakes and summits with local guides."
  }
]

const SEASONS = [
  {
    "months": "June to September",
    "title": "Long dry season",
    "text": "The most popular time for trekking, with drier trails and clearer views. Book permits early."
  },
  {
    "months": "October to November",
    "title": "Short rains",
    "text": "Showers and green scenery, with fewer visitors."
  },
  {
    "months": "December to February",
    "title": "Short dry season",
    "text": "A second good window for gorillas and hiking."
  },
  {
    "months": "March to May",
    "title": "Long rains",
    "text": "The wettest period. Trails are muddy, but crowds are smallest."
  }
]

const ITINERARIES = [
  {
    "title": "Gorilla Quick Trip",
    "sub": "3 days",
    "days": [
      "Arrive in Kigali and drive to Musanze.",
      "Gorilla trek in Volcanoes National Park.",
      "Return to Kigali and depart."
    ]
  },
  {
    "title": "Gorillas and Kigali",
    "sub": "5 days",
    "days": [
      "Arrive in Kigali.",
      "Kigali city tour.",
      "Drive to Musanze.",
      "Gorilla trek.",
      "Return and depart."
    ]
  },
  {
    "title": "Rwanda Highlights",
    "sub": "9 days",
    "days": [
      "Arrive in Kigali.",
      "Drive to Akagera.",
      "Akagera game drives and boat trip.",
      "Return to Kigali.",
      "Drive to Musanze.",
      "Gorilla trek.",
      "Drive to Lake Kivu.",
      "Lake Kivu rest day.",
      "Nyungwe or return and depart."
    ]
  }
]

const STAYS = [
  {
    "icon": "🏨",
    "title": "Kigali hotels",
    "text": "From simple guesthouses to international-standard hotels in the capital."
  },
  {
    "icon": "🏔️",
    "title": "Musanze lodges",
    "text": "Lodges near the park range from mid-range to very high-end."
  },
  {
    "icon": "🏖️",
    "title": "Lake Kivu resorts",
    "text": "Lakeside hotels at Gisenyi and Kibuye, good for resting between treks."
  }
]

const PACKING = [
  "Book your gorilla permit well ahead, especially for June to September and December to February.",
  "Pack waterproof hiking boots, gloves for the nettles, long sleeves and a rain jacket.",
  "Visitors must be at least 15 years old to trek gorillas.",
  "Carry your passport and, if required, your yellow fever certificate.",
  "Plastic bags are banned in Rwanda, so avoid bringing them.",
  "Tell your guide if you feel unwell on the day of a trek."
]

const FAQS = [
  {
    "q": "How much is a gorilla permit in Rwanda in 2027?",
    "a": "USD 1,500 per person per trek for visitors from outside Africa, issued through the Rwanda Development Board. From November to May a 30% discount, about USD 1,050, has been offered to visitors who also book nights in Akagera or Nyungwe. Ask your operator for the current conditions when you book."
  },
  {
    "q": "Do I need a visa for Rwanda?",
    "a": "Visitors from all countries can get a visa on arrival. It costs USD 50 for a single entry of up to 30 days. Citizens of African Union, Commonwealth and La Francophonie countries do not pay the fee for a 30-day visit. The East Africa Tourist Visa costs USD 100 and covers Rwanda, Kenya and Uganda."
  },
  {
    "q": "How many days do I need?",
    "a": "Three days is enough for gorillas only. Five to nine days lets you add Kigali, Akagera, Lake Kivu or Nyungwe."
  },
  {
    "q": "What is the best time to go?",
    "a": "June to September and December to February are the main dry seasons, with drier trails and clearer views."
  },
  {
    "q": "Is it better to see gorillas in Rwanda or Uganda?",
    "a": "Both are excellent. Rwanda is quicker to reach, about three hours by road from Kigali to the park, but the permit costs USD 1,500. Uganda charges USD 800, with a longer journey to Bwindi. Many trips combine both countries."
  },
  {
    "q": "How old must I be to trek gorillas?",
    "a": "At least 15 years old."
  },
  {
    "q": "Is Rwanda safe for tourists?",
    "a": "Rwanda is known for being clean, orderly and welcoming, and travellers generally find it easy to get around."
  }
]

const RELATED = [
  {
    "href": "/guides/uganda/bwindi",
    "label": "Bwindi Impenetrable Forest",
    "text": "Mountain gorillas in Uganda."
  },
  {
    "href": "/guides/congo-drc/virunga",
    "label": "Virunga National Park",
    "text": "Nyiragongo lava lake across the border."
  },
  {
    "href": "/guides/congo-drc",
    "label": "Congo (DRC) Travel Guide",
    "text": "Volcanoes, apes and the Congo River."
  }
]

const LINKS = [
  { label: 'Visit Rwanda (official tourism site)', href: 'https://visitrwanda.com' },
  { label: 'Rwanda Immigration: visas', href: 'https://www.migration.gov.rw' },
]

export default function RwandaGuidePage() {
  const faqSchema = buildFAQSchema(FAQS.map((f) => ({ question: f.q, answer: f.a })))

  return (
    <main className="bg-orange-50 text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* HERO */}
      <HeroSlider slides={SLIDES}>
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-8 pt-32">
          <div className="max-w-4xl">
            <div className="mb-4 flex flex-wrap gap-3 text-sm font-semibold">
              <span className="rounded-full bg-white/15 px-4 py-2 backdrop-blur">🇷🇼 RWANDA</span>
              <span className="rounded-full bg-emerald-500 px-4 py-2 text-white">🦍 GORILLA TREKKING</span>
            </div>

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Land of a Thousand Hills
            </p>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              Rwanda Travel Guide
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-green-50 sm:text-xl">
              Meet mountain gorillas in the volcanoes, walk above the rainforest in Nyungwe, watch
              lions in Akagera and end the day beside Lake Kivu. Rwanda is small, so you can do it
              all in one trip.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#trips-stays"
                className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 shadow-lg transition hover:bg-amber-300"
              >
                See Trips & Stays
              </a>
              <a
                href="#gorillas"
                className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-center font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Gorilla Permit Prices
              </a>
              <a
                href="#itineraries"
                className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-center font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Sample Itineraries
              </a>
            </div>
          </div>
        </div>
      </HeroSlider>

      {/* QUICK FACTS */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <FactCard color="bg-amber-200" title="Capital" value="Kigali" icon="🏙️" />
          <FactCard color="bg-sky-200" title="Entry" value="Visa on arrival" icon="🛂" />
          <FactCard color="bg-rose-200" title="Currency" value="Rwandan Franc (RWF)" icon="💰" />
          <FactCard color="bg-emerald-200" title="Languages" value="Kinyarwanda, English, French, Swahili" icon="🗣️" />
        </div>
      </section>

      {/* TRIPS & STAYS (near the top) */}
      <div id="trips-stays" className="scroll-mt-6">
        <GuideTripCta country="Rwanda" wide links={LINKS} />
      </div>

      {/* WELCOME */}
      <section className="mx-auto max-w-7xl px-6 pb-14">
        <div className="rounded-3xl bg-amber-200 p-8 lg:p-10">
          <p className="text-sm font-bold uppercase tracking-wider text-green-800">Welcome to Rwanda</p>
          <h2 className="mt-2 text-3xl font-bold text-green-950">A small country with very big moments</h2>
          <div className="mt-5 max-w-4xl space-y-5 text-lg leading-8 text-gray-700">
            <p>Rwanda packs a lot into a small area. In a single week you can track mountain gorillas in the volcanoes, walk among chimpanzees and colobus monkeys in Nyungwe, watch lions, giraffes and hippos in Akagera and relax on the shores of Lake Kivu.</p>
            <p>It is also easy to travel in. Visas are available on arrival for visitors from all countries, roads are good, Kigali is orderly and welcoming, and distances are short, so you can combine several parks without long transfers.</p>
          </div>
        </div>
      </section>

      {/* CINEMA BAND: AKAGERA */}
      <CinemaBand
        src={photo('photo-1665070385454-5e0c4421a38c', 1800)}
        alt="A giraffe and a vehicle on a dirt road in Akagera National Park"
        kicker="Akagera"
        title="Rwanda’s own savannah safari"
        href="/guides/rwanda/akagera"
        link="Explore Akagera"
      />

      {/* DESTINATIONS */}
      <section className="bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600">
        <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-wider text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">Where to go</p>
        <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">Rwanda’s top destinations</h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {DESTINATIONS.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group relative isolate flex h-80 items-end overflow-hidden rounded-3xl bg-green-950 text-white shadow-sm"
            >
              <img
                src={photo(p.id, 1000)}
                alt={p.alt}
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover saturate-[1.2] transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#064e3b]/95 via-[#064e3b]/30 to-transparent" />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">{p.tag}</p>
                <h3 className="mt-1 text-2xl font-extrabold">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-green-50">{p.text}</p>
                <p className="mt-3 text-sm font-bold text-amber-300">Read the guide →</p>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>

      {/* GORILLAS */}
      <section id="gorillas" className="scroll-mt-6 bg-gradient-to-br from-emerald-800 via-green-700 to-lime-700 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">Gorilla trekking</p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">What the gorilla permit costs in 2027</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-white">
              The permit is sold per person per trek. It covers park entry, a ranger guide and up to
              one hour with a gorilla family. Transport, your room and tips are extra. Permits are
              limited each day, so book early for June to September and December to February.
            </p>
            <Link
              href="/guides/rwanda/volcanoes"
              className="mt-6 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 transition hover:bg-amber-300"
            >
              Plan your gorilla trek →
            </Link>
          </div>

          <div className="space-y-4">
            <PriceRow label="Rwanda, standard permit" note="Visitors from outside Africa" price="USD 1,500" />
            <PriceRow label="Rwanda, November to May offer" note="30% off when you also book nights in Akagera or Nyungwe. Ask for the current conditions." price="USD 1,050" />
            <PriceRow label="Uganda, standard permit" note="Bwindi, for comparison. USD 600 in April, May and November." price="USD 800" />
          </div>
        </div>
      </section>

      {/* THINGS TO DO */}
      <section className="bg-gradient-to-br from-sky-600 via-cyan-600 to-teal-600">
        <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-wider text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">Things to do</p>
        <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">More than gorillas</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIVITIES.map((a) => (
            <TextCard key={a.title} icon={a.icon} title={a.title} text={a.text} />
          ))}
        </div>
        </div>
      </section>

      {/* CINEMA BAND: LAKE KIVU */}
      <CinemaBand
        src={photo('photo-1514548383638-cef9251a73ec', 1800)}
        alt="Lake Kivu on the Rwandan border"
        kicker="Lake Kivu"
        title="Rest by the water after the trek"
        href="/guides/rwanda/nyungwe"
        link="See the south-west"
      />

      {/* BEST TIME */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-wider text-green-800">Best time to visit</p>
          <h2 className="mt-2 text-3xl font-bold text-green-950">Two dry seasons, two rainy seasons</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SEASONS.map((s, i) => (
              <div key={s.months} className={`rounded-2xl p-6 ${TINTS[i % TINTS.length]}`}>
                <p className="text-sm font-bold uppercase tracking-wide text-gray-900">{s.months}</p>
                <h3 className="mt-1 text-lg font-bold text-green-950">{s.title}</h3>
                <p className="mt-2 leading-7 text-gray-800">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ITINERARIES */}
      <section id="itineraries" className="scroll-mt-6 bg-gradient-to-br from-emerald-700 via-green-600 to-lime-700">
        <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-wider text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">Sample itineraries</p>
        <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">Three, five or nine days</h2>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
          {ITINERARIES.map((it) => (
            <div key={it.title} className="rounded-3xl border border-green-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-wide text-amber-700">{it.sub}</p>
              <h3 className="mt-1 text-xl font-bold text-green-950">{it.title}</h3>
              <ol className="mt-5 space-y-3">
                {it.days.map((day, i) => (
                  <li key={day} className="flex gap-3 leading-6 text-gray-700">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-green-700 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{day}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* GETTING THERE */}
      <section className="bg-sky-100">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-wider text-green-800">Getting there</p>
          <h2 className="mt-2 text-3xl font-bold text-green-950">Flights, visas and health</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <TextCard icon="✈️" title="Fly into Kigali" text="Kigali International Airport has direct and connecting flights from Europe, the Middle East and across Africa." />
            <TextCard icon="🛂" title="Visa on arrival" text="Visitors from all countries can get a visa on arrival: USD 50 for a single entry or USD 70 for multiple entries. Citizens of African Union, Commonwealth and La Francophonie countries do not pay the fee for a 30-day visit." />
            <TextCard icon="🌐" title="East Africa Tourist Visa" text="One visa for Rwanda, Kenya and Uganda. It costs USD 100 and is valid for 90 days. If Rwanda issues it, make Rwanda your first stop." />
            <TextCard icon="💉" title="Yellow fever certificate" text="Travellers arriving from countries with a yellow fever risk must show a valid vaccination certificate." />
          </div>
        </div>
      </section>

      {/* STAY AND PACKING */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-green-700">Where to stay</p>
          <h2 className="mt-2 text-3xl font-bold text-green-950">From guesthouses to grand lodges</h2>
          <div className="mt-6 space-y-4">
            {STAYS.map((s) => (
              <TextCard key={s.title} icon={s.icon} title={s.title} text={s.text} />
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-green-700">Before you go</p>
          <h2 className="mt-2 text-3xl font-bold text-green-950">Packing and preparation</h2>
          <ul className="mt-6 space-y-4 rounded-2xl border border-green-100 bg-white p-7 shadow-sm">
            {PACKING.map((t) => (
              <li key={t} className="flex gap-3 leading-7 text-gray-700">
                <span className="text-green-700">✔</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-6 pb-16">
        <h2 className="text-3xl font-bold text-green-950">Rwanda travel questions</h2>
        <div className="mt-6 space-y-3">
          {FAQS.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* ALL PHOTOS */}
      <section id="photos" className="scroll-mt-6 bg-gradient-to-br from-violet-700 via-fuchsia-700 to-orange-600 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl [text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">📸 Rwanda in pictures</h2>
          <p className="mt-3 text-lg font-semibold">Slide to see them all.</p>
          <div className="mt-8">
            <SwipeStrip label="Rwanda photos">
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
          <h2 className="mt-10 text-2xl font-extrabold sm:text-3xl">Ready for Rwanda?</h2>
          <p className="mt-2 text-lg">Send one free request and we put you in touch with an operator.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/request-a-trip?destination=Rwanda"
              className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300"
            >
              Request a Rwanda trip
            </Link>
            <a
              href="#trips-stays"
              className="rounded-xl border border-white/50 bg-white/15 px-6 py-3 text-center font-semibold hover:bg-white/25"
            >
              See Trips & Stays
            </a>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-2xl font-bold text-green-950">Combine Rwanda with its neighbours</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RELATED.map((r) => (
            <Link key={r.href} href={r.href} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <h3 className="font-bold text-green-800">{r.label}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{r.text}</p>
            </Link>
          ))}
        </div>
        <Link href="/guides" className="mt-10 inline-block font-semibold text-green-700 hover:underline">
          ← Back to Travel Guides
        </Link>
      </section>
    </main>
  )
}

// Soft colours for the small cards.
const TINTS = ['bg-amber-200', 'bg-sky-200', 'bg-rose-200', 'bg-emerald-200']

function FactCard({ title, value, icon, color }) {
  return (
    <div className={`rounded-2xl p-5 ${color}`}>
      <div className="text-2xl">{icon}</div>

      <h3 className="mt-3 text-sm font-semibold uppercase tracking-wide text-gray-700">
        {title}
      </h3>

      <p className="mt-1 font-bold text-green-950">
        {value}
      </p>
    </div>
  )
}

function CinemaBand({ src, alt, kicker, title, href, link }) {
  return (
    <section className="relative isolate flex h-[60vh] min-h-[380px] items-end overflow-hidden bg-green-950">
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 -z-10 h-full w-full object-cover saturate-[1.2]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#064e3b]/90 via-[#064e3b]/20 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-12 text-white">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
          {kicker}
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-5xl">
          {title}
        </h2>
        <Link
          href={href}
          className="mt-5 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 transition hover:bg-amber-300"
        >
          {link} →
        </Link>
      </div>
    </section>
  )
}

function FaqItem({ q, a }) {
  return (
    <details className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <summary className="cursor-pointer list-none text-lg font-bold text-green-950">
        {q}
      </summary>
      <p className="mt-3 leading-7 text-gray-700">
        {a}
      </p>
    </details>
  )
}

function TextCard({ icon, title, text }) {
  return (
    <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-3 text-lg font-bold text-green-950">{title}</h3>
      <p className="mt-2 leading-7 text-gray-700">{text}</p>
    </div>
  )
}

function PriceRow({ label, note, price }) {
  return (
    <div className="flex items-center justify-between gap-5 rounded-2xl bg-white p-6 text-gray-900 shadow-lg">
      <div>
        <p className="font-bold">{label}</p>
        <p className="mt-1 text-sm leading-6 text-gray-700">{note}</p>
      </div>
      <p className="flex-none text-xl font-extrabold text-orange-700 sm:text-2xl">{price}</p>
    </div>
  )
}
