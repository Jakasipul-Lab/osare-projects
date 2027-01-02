import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import GuidePhotos from '../../GuidePhotos'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Bwindi Gorilla Trekking: Permit Prices, Sectors & Best Time | OSARE",
  description: "Gorilla trekking in Bwindi, Uganda: permits cost USD 800 (USD 600 in April, May and November), the four sectors, best time, how fit you need to be and how to get there.",
  path: '/guides/uganda/bwindi',
})

const d = {
  "name": "Bwindi Impenetrable National Park",
  "shortName": "Bwindi",
  "intro": "Bwindi is Uganda’s leading gorilla trekking destination. The forest is divided into four trekking sectors, and the sector on your permit decides where you stay and how you travel.",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "South-western Uganda"
    },
    {
      "icon": "🚗",
      "title": "From Kampala",
      "value": "A full day by road, around 8 to 9 hours"
    },
    {
      "icon": "🦍",
      "title": "Main activity",
      "value": "Gorilla trekking"
    },
    {
      "icon": "🧭",
      "title": "Trekking sectors",
      "value": "Buhoma, Ruhija, Rushaga, Nkuringo"
    }
  ],
  "why": [
    "Bwindi Impenetrable National Park is an ancient rainforest on steep hills in the far south west of Uganda. It is a UNESCO World Heritage Site, and it protects about half of the world’s remaining mountain gorillas, which makes it one of the most important conservation areas in Africa.",
    "The forest is thick, green and very steep, which is how it earned its name. Gorillas live in family groups, and some of these groups have been gradually habituated to the presence of people, so rangers can take small groups of visitors to meet them.",
    "A gorilla trek is usually the high point of a trip to Uganda. After a ranger briefing in the morning, you walk into the forest with a guide and trackers, find the family, and spend one hour sitting quietly within a few metres of these huge, gentle animals."
  ],
  "activitiesIntro": "Gorilla trekking is the main reason to visit, but the forest offers more.",
  "activities": [
    {
      "icon": "🦍",
      "title": "Gorilla trekking",
      "text": "Treks start in the morning after a ranger briefing, and a permit gives you one hour with a habituated gorilla family. Trails are generally moderately to highly challenging, depending on where the family is that day.",
      "color": "green"
    },
    {
      "icon": "⏱️",
      "title": "Gorilla habituation experience",
      "text": "A longer encounter of about four hours, spent with trackers and researchers and a semi-habituated gorilla group. From January 2027 the permit is USD 1,800 for foreign non-residents.",
      "color": "amber"
    },
    {
      "icon": "🪘",
      "title": "Batwa cultural visits",
      "text": "Community visits give insight into the forest people who lived in this area, and are offered near the trekking sectors.",
      "color": "purple"
    },
    {
      "icon": "🌿",
      "title": "Forest nature walks",
      "text": "Guided walks in the forest and around the sector are an option for travellers who want more time in the forest.",
      "color": "blue"
    }
  ],
  "highlightsTitle": "Why Bwindi Is on So Many Lists",
  "highlightsIntro": "Why Bwindi is on so many travellers’ lists.",
  "highlights": [
    {
      "icon": "🦍",
      "title": "Mountain gorillas",
      "text": "Spend one hour with a habituated gorilla family. For most people it is the most memorable wildlife encounter of their life."
    },
    {
      "icon": "🌳",
      "title": "Ancient rainforest",
      "text": "One of the oldest and most biologically rich forests in Africa, with hundreds of bird, butterfly and tree species."
    },
    {
      "icon": "🪘",
      "title": "Batwa culture",
      "text": "Visit the Batwa, the original forest people, to learn how they lived and what the forest means to them."
    }
  ],
  "seasonsIntro": "Gorilla trekking is possible all year, but it is easiest in the dry months. Permits sell out early in these months, so book well ahead.",
  "seasons": [
    {
      "months": "June to August",
      "title": "Drier months",
      "text": "Easier walking on the trails. Book permits well ahead."
    },
    {
      "months": "December to February",
      "title": "Drier months",
      "text": "The other easy period for trekking. Permits sell out early."
    },
    {
      "months": "April, May and November",
      "title": "Lower permit price",
      "text": "Permits cost USD 600 instead of USD 800 for foreign non-residents. Trekking is still possible."
    }
  ],
  "gettingIntro": "Most visitors drive from Kampala in a 4x4, or fly to an airstrip near the sector on their permit.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road from Kampala",
      "text": "A journey of a full day, around 8 to 9 hours, in a 4x4."
    },
    {
      "icon": "🧭",
      "title": "To Buhoma and Ruhija",
      "text": "These sectors are reached from the north and east."
    },
    {
      "icon": "🏔️",
      "title": "To Rushaga and Nkuringo",
      "text": "These sectors are reached through Kisoro in the south."
    },
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Kihihi airstrip is closest to Buhoma and Ruhija, and Kisoro is closest to Rushaga and Nkuringo. From either airstrip, expect a drive of roughly 1.5 hours to the trekking sector."
    }
  ],
  "itineraries": [
    {
      "title": "A Sample 3 Day Gorilla Trip",
      "sub": "3 days. A short plan if you fly into Entebbe. Most operators will build it around your permit date.",
      "days": [
        "Day 1: Travel to Bwindi. Fly or drive from Kampala to the sector on your permit, and settle into a lodge near the trailhead.",
        "Day 2: Gorilla trek. Join the ranger briefing in the morning, trek into the forest, spend one hour with the gorillas and return to the lodge in the afternoon.",
        "Day 3: Return. Optionally visit a Batwa community or take a nature walk, then travel back to Kampala or on to Queen Elizabeth National Park."
      ]
    }
  ],
  "stayIntro": "Lodges and camps are spread around the four sectors, from simple budget camps to luxury lodges with forest views. Book a lodge in the same sector as your permit, because the sectors are far apart.",
  "stay": [
    {
      "icon": "🌳",
      "title": "Buhoma",
      "text": "The original and most accessible sector, with the most established tourism infrastructure."
    },
    {
      "icon": "🦍",
      "title": "Rushaga",
      "text": "Offers the most variety of gorilla groups."
    },
    {
      "icon": "🌿",
      "title": "Ruhija",
      "text": "The largest sector, with a quieter, more remote feel."
    },
    {
      "icon": "⛰️",
      "title": "Nkuringo",
      "text": "A quieter, more remote experience in the south."
    }
  ],
  "prep": [
    "The gorilla permit is the main cost, sold per person per trek. For 2027 it is USD 800 for foreign non-residents and USD 700 for foreign residents, with a lower rate of USD 600 and USD 500 in April, May and November.",
    "The four-hour habituation permit is USD 1,800 for foreign non-residents. Prices are set by the Uganda Wildlife Authority and can change, so confirm with your operator.",
    "Allow for transport, accommodation and a tip for the rangers and porters.",
    "Your permit is for one specific sector. Book a lodge in the same sector, because the sectors are far apart and not connected by quick roads.",
    "Buhoma is the original and most accessible sector, with the most established tourism infrastructure.",
    "Ruhija is the largest sector, and Rushaga offers the most variety of gorilla groups.",
    "Hiring a porter is worth it. It helps local families and makes the steep trail easier.",
    "You must be at least 15 years old to trek, and anyone who is ill should not go, to protect the gorillas.",
    "See the main Uganda guide for visas and health rules."
  ],
  "faqs": [
    {
      "q": "How much is a gorilla permit in Bwindi in 2027?",
      "a": "USD 800 per person for foreign non-residents, or USD 600 in April, May and November. The longer habituation experience is USD 1,800. Prices are set by the Uganda Wildlife Authority, so confirm the current rate when you book."
    },
    {
      "q": "How fit do I need to be for gorilla trekking?",
      "a": "A moderate level of fitness is enough. Treks can last from one to several hours each way on steep, muddy trails. You can hire a porter to carry your bag and help you on difficult sections."
    },
    {
      "q": "How long do you spend with the gorillas?",
      "a": "One hour once you find the family. The total trek time depends on where the gorillas are that day."
    },
    {
      "q": "What is the best time to go to Bwindi?",
      "a": "The drier months, June to August and December to February, are the easiest for walking, but trekking is possible all year."
    },
    {
      "q": "How do I choose a sector?",
      "a": "Buhoma is the easiest to reach and has the most facilities. Rushaga has the most gorilla families. Ruhija and Nkuringo offer quieter, more remote experiences. Your operator can match the sector to your fitness and itinerary."
    },
    {
      "q": "How far ahead should I book my permit?",
      "a": "Several months ahead for the dry seasons, because permits are limited each day and sell out."
    }
  ],
  "related": [
    {
      "href": "/guides/uganda/queen-elizabeth",
      "label": "Queen Elizabeth National Park",
      "text": "Savannah, lions and boat safaris."
    },
    {
      "href": "/guides/uganda/kibale",
      "label": "Kibale Forest (chimpanzees)",
      "text": "Chimpanzee tracking."
    },
    {
      "href": "/guides/uganda/murchison-falls",
      "label": "Murchison Falls",
      "text": "The Nile and big game."
    },
    {
      "href": "/guides/uganda/kampala",
      "label": "Kampala",
      "text": "The capital and starting point."
    },
    {
      "href": "/guides/uganda",
      "label": "Uganda Travel Guide",
      "text": "All destinations in Uganda."
    }
  ],
  "links": [
    {
      "label": "Uganda Wildlife Authority",
      "href": "https://ugandawildlife.org"
    },
    {
      "label": "Uganda Tourism Board",
      "href": "https://www.visituganda.com"
    },
    {
      "label": "Uganda e-Visa (Immigration)",
      "href": "https://visas.immigration.go.ug"
    }
  ],
  "vendors": [
    {
      "name": "Brovad Tours and Travel",
      "text": "Uganda gorilla tours.",
      "href": "/safari/brovad-tours-and-travel-uganda-gorilla-tours-822eff45"
    },
    {
      "name": "Gorilla Encounters",
      "text": "Gorilla trekking trips.",
      "href": "/safari/gorilla-encounters-gorilla-trekking-761c65ea"
    },
    {
      "name": "Umurage Eco Safaris",
      "text": "Gorilla trekking and day tours in Rwanda.",
      "href": "/safari/umurage-eco-safaris-rwanda-gorilla-trekking-and-day-tours-309ea479"
    },
    {
      "name": "KRB Safaris",
      "text": "2 day gorilla trek to Bwindi from Kigali.",
      "href": "/safari/krb-safaris-ltd-2-day-gorilla-trek-in-uganda-from-kigali-9f35eafe"
    }
  ],
  "wildlife": [
    "Mountain gorilla",
    "Chimpanzee",
    "L’Hoest’s monkey",
    "Black and white colobus",
    "Blue monkey",
    "Red-tailed monkey",
    "Forest elephant",
    "African green broadbill",
    "Hornbills",
    "Turacos",
    "Butterflies"
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1672932238132-3cf53963c73c?q=80&w=1600&auto=format&fit=crop",
      "alt": "Mountain gorilla in Bwindi Impenetrable Forest",
      "caption": "Mountain gorilla in Bwindi"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mountain_gorilla_(Gorilla_beringei_beringei)_female_eating_root.jpg?width=1600",
      "alt": "A female mountain gorilla eating a root in the Buhoma sector of Bwindi",
      "caption": "A female gorilla of the Mubare group, Buhoma sector. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/063_Mist_rising_from_the_Bwindi_Impenetrable_Forest_National_Park_Photo_by_Giles_Laurent.jpg?width=1600",
      "alt": "Mist rising from the Bwindi Impenetrable Forest",
      "caption": "Mist over the Bwindi forest. Photo: Giles Laurent, Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1669830512962-6624050ffd6a?q=80&w=1600&auto=format&fit=crop",
      "alt": "A gorilla in the forest",
      "caption": "Gorilla in the forest"
    }
  ],
  "bands": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/064_Mountain_gorilla_climbing_a_tree_at_Bwindi_Impenetrable_Forest_National_Park_(crop)_Photo_by_Giles_Laurent.jpg?width=1600",
      "alt": "A mountain gorilla climbing a tree in Bwindi",
      "kicker": "Mountain gorillas",
      "title": "One hour with a gorilla family"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/063_Mist_rising_from_the_Bwindi_Impenetrable_Forest_National_Park_Photo_by_Giles_Laurent.jpg?width=1600",
      "alt": "Mist rising over the forested hills of Bwindi",
      "kicker": "The forest",
      "title": "An ancient rainforest on steep hills"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mountain_gorilla_(Gorilla_beringei_beringei)_female_eating_root.jpg?width=1600",
      "alt": "A female mountain gorilla eating a root in Bwindi",
      "kicker": "On foot",
      "title": "Trek into the forest to find a gorilla family"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/067_Mountain_gorilla_at_Bwindi_Impenetrable_Forest_National_Park_Photo_by_Giles_Laurent.jpg?width=1600",
      "alt": "A mountain gorilla in Bwindi Impenetrable Forest",
      "kicker": "Plan ahead",
      "title": "Permits sell out, so book early"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1672932238132-3cf53963c73c?q=80&w=1200&auto=format&fit=crop",
      "alt": "Mountain gorilla in Bwindi forest",
      "caption": "Mountain gorilla in Bwindi"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mountain_gorilla_(Gorilla_beringei_beringei)_female_eating_root.jpg?width=1200",
      "alt": "A female gorilla eating a root in Bwindi",
      "caption": "Female gorilla, Mubare group, Buhoma. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mountain_gorilla_(Gorilla_beringei_beringei)_2-year-old_a.jpg?width=1200",
      "alt": "A two-year-old mountain gorilla in the Buhoma sector",
      "caption": "A young gorilla, Mubare group, Buhoma. Photo: Charles J. Sharp, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/067_Mountain_gorilla_at_Bwindi_Impenetrable_Forest_National_Park_Photo_by_Giles_Laurent.jpg?width=1200",
      "alt": "A mountain gorilla in Bwindi Impenetrable Forest",
      "caption": "Mountain gorilla in Bwindi. Photo: Giles Laurent, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/064_Mountain_gorilla_climbing_a_tree_at_Bwindi_Impenetrable_Forest_National_Park_(crop)_Photo_by_Giles_Laurent.jpg?width=1200",
      "alt": "A mountain gorilla climbing a tree",
      "caption": "A gorilla climbing a tree. Photo: Giles Laurent, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/063_Mist_rising_from_the_Bwindi_Impenetrable_Forest_National_Park_Photo_by_Giles_Laurent.jpg?width=1200",
      "alt": "Mist over the Bwindi forest",
      "caption": "Mist over the Bwindi forest. Photo: Giles Laurent, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ranger_in_Bwindi_Impenetrable_National_Park.jpg?width=1200",
      "alt": "A ranger in Bwindi Impenetrable National Park",
      "caption": "A ranger in Bwindi. Photo: Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1669830512962-6624050ffd6a?q=80&w=1200&auto=format&fit=crop",
      "alt": "A gorilla in the forest",
      "caption": "Gorilla in the forest"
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
              href="/guides/uganda"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Uganda Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Uganda Destination Guide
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
          <GuideTripCta country="Uganda" links={d.links} />
        </div>

        <GuidePhotos keywords={['bwindi', 'gorilla']} title="Bwindi gorilla trips and stays on OSARE" />

        {/* Vendors (near the top) */}
        {d.vendors && d.vendors.length > 0 && (
          <section id="vendors" className="mb-14 scroll-mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-amber-950 sm:text-3xl">
              Book this trek with a vendor on OSARE
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-amber-900">
              These vendors list this kind of trip. Open a listing to see the
              details and send an enquiry.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      </div>

      <CinemaBand band={d.bands[2]} />

      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* Wildlife */}
        <section className="mb-14">
          <SectionHeading icon="🐒" title="Wildlife in Bwindi" description="Gorillas are the headline, but the forest is full of life." />
          <div className="mt-6 flex flex-wrap gap-3">
            {d.wildlife.map((w) => (
              <span key={w} className="rounded-full border border-green-200 bg-white px-4 py-2 font-semibold text-green-900 shadow-sm">
                {w}
              </span>
            ))}
          </div>
        </section>

        {/* Where to stay */}
        <section className="mb-14">
          <SectionHeading
            icon="🏕️"
            title="Where to Stay: The Four Sectors"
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

      </div>

      <CinemaBand band={d.bands[3]} />

      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* Health and packing */}
        <section className="mb-14">
          <SectionHeading
            icon="🎒"
            title="Permits, Costs and Tips"
            description="What a gorilla trek costs and what to know before you book."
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
              href="/guides/uganda"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Uganda Travel Guide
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
            href="/guides/uganda"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Uganda Travel Guide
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
