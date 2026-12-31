import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Somalia Travel Guide: Beaches, Laas Geel Rock Art & Old Ports | OSARE",
  description: "Plan a trip to Somalia: Mogadishu's Lido Beach, Berbera, Zeila, the Laas Geel rock art, best time to go and how to get there.",
  path: '/guides/somalia',
})

const d = {
  "name": "Somalia",
  "shortName": "Somalia",
  "intro": "The longest coastline on mainland Africa, 5,000-year-old cave paintings, coral-stone port towns and Indian Ocean beaches that almost nobody has photographed. Somalia is for travellers who want to see the Horn of Africa before everyone else does.",
  "heroImage": "https://images.unsplash.com/photo-1634489331423-997cdcb30952?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Sunset over the sea at Berbera on the Somali coast",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "The Horn of Africa, between the Gulf of Aden and the Indian Ocean"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Mogadishu, with its own airport and beachfront"
    },
    {
      "icon": "🌊",
      "title": "Coastline",
      "value": "More than 3,000 km, the longest on mainland Africa"
    },
    {
      "icon": "🎨",
      "title": "Rock art",
      "value": "Laas Geel near Hargeisa, about 3,500 to 2,500 BCE"
    },
    {
      "icon": "🏖️",
      "title": "Beaches",
      "value": "Lido (Liido) in Mogadishu, Jazeera, Berbera"
    },
    {
      "icon": "🕌",
      "title": "Old ports",
      "value": "Zeila, Berbera and Mogadishu's old town"
    },
    {
      "icon": "🧭",
      "title": "Somaliland",
      "value": "A self-declared state in the north, with its own entry rules"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "October to April"
    }
  ],
  "why": [
    "Somalia has the longest coastline of any mainland African country, and most of it is empty sand and clear water. Mogadishu's Lido Beach is a lively city beach with seafood restaurants, while Berbera and the Jazeera coast are quieter.",
    "The country is old. Zeila and Berbera were trading ports on the Gulf of Aden long before the colonial period, and their coral-stone houses and mosques are still there. In the north, the Laas Geel caves near Hargeisa hold painted cattle and human figures thousands of years old.",
    "Very few travellers have been, so a visit feels like real exploration. You travel with local guides and hosts, eat fresh fish on the beach and see markets, camel herds and coastal towns that are not on the usual Africa circuit."
  ],
  "activitiesIntro": "Beaches and old ports along the coast, ancient art in the north.",
  "activities": [
    {
      "icon": "🏖️",
      "title": "Lido Beach, Mogadishu",
      "text": "Swim, walk the sand and eat grilled fish at the beachfront restaurants.",
      "color": "blue"
    },
    {
      "icon": "🎨",
      "title": "Laas Geel rock art",
      "text": "Painted cattle and herders in rock shelters about an hour from Hargeisa.",
      "color": "amber"
    },
    {
      "icon": "⚓",
      "title": "Berbera",
      "text": "Ottoman-era buildings, the old port, a long beach and shipwrecks off the coast.",
      "color": "blue"
    },
    {
      "icon": "🕌",
      "title": "Zeila",
      "text": "Walk the coral-stone lanes and old mosques of an ancient Gulf of Aden port.",
      "color": "amber"
    },
    {
      "icon": "🏝️",
      "title": "Sa'ad Din Island",
      "text": "A boat trip from Zeila for snorkelling, dolphins and an empty beach.",
      "color": "green"
    },
    {
      "icon": "🐪",
      "title": "Camel market",
      "text": "See the livestock trade that Somali life still revolves around.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1634489335724-208dfd4896a5?q=80&w=800&auto=format&fit=crop",
      "alt": "A small island in calm water off the Somaliland coast",
      "caption": "A small island off the Somaliland coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1634489335100-4257f4ee92c2?q=80&w=800&auto=format&fit=crop",
      "alt": "A building on a sandy beach on the Somaliland coast",
      "caption": "Beachfront on the Somaliland coast"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Beaches, ports and some of the oldest art in the Horn of Africa.",
  "highlights": [
    {
      "icon": "🎨",
      "title": "Laas Geel",
      "text": "Rock shelters painted with decorated cattle and herders."
    },
    {
      "icon": "🏖️",
      "title": "Indian Ocean beaches",
      "text": "Wide, empty sand along the longest coastline in mainland Africa."
    },
    {
      "icon": "🕌",
      "title": "Zeila's old town",
      "text": "Coral-stone mosques and houses on the Gulf of Aden."
    },
    {
      "icon": "⚓",
      "title": "Berbera port",
      "text": "An old trading harbour with Ottoman-era architecture."
    },
    {
      "icon": "🕋",
      "title": "Arba'a Rukun Mosque",
      "text": "One of Mogadishu's oldest mosques."
    },
    {
      "icon": "🐬",
      "title": "Dolphins and reefs",
      "text": "Snorkelling and boat trips off the Gulf of Aden coast."
    }
  ],
  "seasonsIntro": "The dry months from October to April are the most comfortable. The coast is hot all year.",
  "seasons": [
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "A few showers freshen the land. Good for the coast and Hargeisa."
    },
    {
      "months": "December to March",
      "title": "Dry and cooler",
      "text": "The most comfortable months, with clear skies and calmer seas."
    },
    {
      "months": "April to June",
      "title": "Long rains",
      "text": "Rain across the south. Roads can be slow and the heat builds."
    },
    {
      "months": "July to September",
      "title": "Hot and windy",
      "text": "Very hot, with strong monsoon winds and rough water on the Indian Ocean coast."
    }
  ],
  "gettingIntro": "Most visitors fly in and move between cities by air or with an escorted road transfer.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly to Mogadishu",
      "text": "Aden Adde International Airport has regional flights from Nairobi, Addis Ababa, Istanbul and Gulf cities."
    },
    {
      "icon": "✈️",
      "title": "Fly to Hargeisa",
      "text": "Egal International Airport serves Somaliland and is the base for Laas Geel, Berbera and Zeila."
    },
    {
      "icon": "🛂",
      "title": "Entry rules",
      "text": "Somalia and Somaliland have separate entry rules, so confirm visas and permits before you book."
    },
    {
      "icon": "🧭",
      "title": "Local operator",
      "text": "Book transfers, guides and hotels through an established local operator who knows the road."
    }
  ],
  "itineraries": [
    {
      "title": "Mogadishu Weekend",
      "sub": "3 days",
      "days": [
        "Arrive in Mogadishu and visit the old town.",
        "Lido Beach and seafood lunch.",
        "Fish market, then depart."
      ]
    },
    {
      "title": "Somaliland Highlights",
      "sub": "5 days",
      "days": [
        "Arrive in Hargeisa.",
        "Laas Geel rock art.",
        "Drive to Berbera.",
        "Berbera beach and old port.",
        "Return and depart."
      ]
    },
    {
      "title": "Coast and Culture",
      "sub": "8 days",
      "days": [
        "Arrive in Hargeisa.",
        "Laas Geel.",
        "Drive to Zeila.",
        "Boat to Sa'ad Din Island.",
        "Back to Berbera.",
        "Fly to Mogadishu.",
        "Old town and Lido Beach.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Hotels are in the main cities, with simple guesthouses elsewhere.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "Hotels in Mogadishu, Hargeisa and Berbera, with beachfront options."
    },
    {
      "icon": "🏠",
      "title": "Guesthouses",
      "text": "Simple local guesthouses in smaller coastal towns."
    },
    {
      "icon": "⛺",
      "title": "Beach camps",
      "text": "Basic camps on quiet stretches of coast, arranged with an operator."
    }
  ],
  "prep": [
    "Check visa and entry rules before you book. Somalia and Somaliland differ.",
    "Check current conditions with your operator before you travel.",
    "Dress modestly and respect local customs, especially in towns.",
    "Carry US dollars in small notes. Cards are rarely accepted outside hotels.",
    "Bring sun protection, a hat and plenty of water for the coast.",
    "Get travel insurance and ask your doctor about vaccinations."
  ],
  "faqs": [
    {
      "q": "What are the best things to do in Somalia?",
      "a": "Lido Beach in Mogadishu, the Laas Geel rock art near Hargeisa, the old ports of Berbera and Zeila, and boat trips to Sa'ad Din Island."
    },
    {
      "q": "What is Laas Geel?",
      "a": "A group of rock shelters near Hargeisa with painted cattle and human figures, dated to about 3,500 to 2,500 BCE."
    },
    {
      "q": "How long is the Somali coastline?",
      "a": "More than 3,000 km, the longest on mainland Africa."
    },
    {
      "q": "What is the best time to visit Somalia?",
      "a": "October to April, when it is driest and the sea is calmer."
    },
    {
      "q": "Is Somaliland part of this guide?",
      "a": "Yes. Somaliland is a self-declared state in the north with its own entry rules, and it is where Laas Geel, Berbera and Zeila are."
    },
    {
      "q": "How do I get to Somalia?",
      "a": "Fly into Mogadishu (Aden Adde) or Hargeisa (Egal), usually via Nairobi, Addis Ababa, Istanbul or a Gulf hub."
    }
  ],
  "related": [
    {
      "href": "/guides/ethiopia",
      "label": "Ethiopia Travel Guide",
      "text": "Rock churches, highlands and Danakil."
    },
    {
      "href": "/guides/kenya",
      "label": "Kenya Travel Guide",
      "text": "Safari, coast and the Great Rift Valley."
    },
    {
      "href": "/guides/sudan",
      "label": "Sudan Travel Guide",
      "text": "Pyramids, the Nile and the Red Sea."
    },
    {
      "href": "/guides/ethiopia/danakil-depression",
      "label": "Danakil Depression",
      "text": "One of the hottest places on Earth."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1634489331423-997cdcb30952?q=80&w=1600&auto=format&fit=crop",
      "alt": "Sunset over the sea at Berbera on the Somali coast",
      "caption": "Somalia"
    },
    {
      "src": "https://images.unsplash.com/photo-1634489335724-208dfd4896a5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A small island in calm water off the Somaliland coast",
      "caption": "A small island off the Somaliland coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1634489335100-4257f4ee92c2?q=80&w=1600&auto=format&fit=crop",
      "alt": "A building on a sandy beach on the Somaliland coast",
      "caption": "Beachfront on the Somaliland coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1634489334782-0de14cf0363e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A long wooden walkway over the sea at sunset in Berbera",
      "caption": "The sea walkway at Berbera, Somaliland"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/ASC_Leiden_-_van_de_Bruinhorst_Collection_-_Somaliland_2019_-_4575_-_A_red_and_white_rock_painting_of_a_human_figure_in_the_caves_of_Laas_Geel.jpg?width=1200",
      "alt": "A red and white rock painting of a human figure in the Laas Geel caves",
      "caption": "Rock painting at Laas Geel. Photo: Henk van de Bruinhorst / ASC Leiden, Wikimedia Commons, CC BY-SA"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1634489335724-208dfd4896a5?q=80&w=900&auto=format&fit=crop",
      "alt": "A small island in calm water off the Somaliland coast",
      "caption": "A small island off the Somaliland coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1634489335100-4257f4ee92c2?q=80&w=900&auto=format&fit=crop",
      "alt": "A building on a sandy beach on the Somaliland coast",
      "caption": "Beachfront on the Somaliland coast"
    },
    {
      "src": "https://images.unsplash.com/photo-1634489334782-0de14cf0363e?q=80&w=900&auto=format&fit=crop",
      "alt": "A long wooden walkway over the sea at sunset in Berbera",
      "caption": "The sea walkway at Berbera, Somaliland"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/ASC_Leiden_-_van_de_Bruinhorst_Collection_-_Somaliland_2019_-_4575_-_A_red_and_white_rock_painting_of_a_human_figure_in_the_caves_of_Laas_Geel.jpg?width=1200",
      "alt": "A red and white rock painting of a human figure in the Laas Geel caves",
      "caption": "Rock painting at Laas Geel. Photo: Henk van de Bruinhorst / ASC Leiden, Wikimedia Commons, CC BY-SA"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1634489334782-0de14cf0363e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A long wooden walkway over the sea at sunset in Berbera",
      "kicker": "Somalia",
      "title": "The sea walkway at Berbera, Somaliland"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/ASC_Leiden_-_van_de_Bruinhorst_Collection_-_Somaliland_2019_-_4575_-_A_red_and_white_rock_painting_of_a_human_figure_in_the_caves_of_Laas_Geel.jpg?width=1200",
      "alt": "A red and white rock painting of a human figure in the Laas Geel caves",
      "kicker": "Somalia",
      "title": "Rock painting at Laas Geel. Photo: Henk van de Bruinhorst / ASC Leiden, Wikimedia Commons, CC BY-SA"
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
              Somalia Destination Guide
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
          <GuideTripCta country="Somalia" links={d.links} />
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
