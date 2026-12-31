import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Burundi Travel Guide: Lake Tanganyika, Kibira, Drummers, Visa & Best Time | OSARE",
  description: "Plan a trip to Burundi: Lake Tanganyika beaches, Kibira rainforest, Rusizi hippos, Gishora drummers and the Source of the Nile, with visa notes, best time and itineraries.",
  path: '/guides/burundi',
})

const d = {
  "name": "Burundi",
  "shortName": "Burundi",
  "intro": "Burundi is a small, green, hilly country in the heart of Africa with a very different feel from its neighbours. It has sandy beaches on Lake Tanganyika, thundering royal drummers, a rainforest that links to Rwanda’s Nyungwe, hippo-filled wetlands next to the largest city and hardly any other tourists.",
  "heroImage": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Green hills and mountains near Cankuzo in Burundi",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "East-central Africa, between Rwanda, Tanzania and DR Congo"
    },
    {
      "icon": "🏙️",
      "title": "Cities",
      "value": "Bujumbura is the largest city; Gitega is the political capital"
    },
    {
      "icon": "✈️",
      "title": "Main airport",
      "value": "Bujumbura Melchior Ndadaye International Airport"
    },
    {
      "icon": "🌊",
      "title": "Lake",
      "value": "Lake Tanganyika, the longest freshwater lake in the world"
    },
    {
      "icon": "🥁",
      "title": "Culture",
      "value": "Royal drummers of Gishora, on UNESCO’s intangible heritage list"
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "value": "Visa on arrival listed at about US$90 for 30 days, or an e-visa; check current rules"
    },
    {
      "icon": "💉",
      "title": "Health",
      "value": "Yellow fever vaccination certificate required"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to September, plus December to January"
    }
  ],
  "why": [
    "Burundi is one of the least visited countries in Africa, so the places you go are quiet. The lake beaches, forest walks and drumming displays are all done at a slow pace and with local guides rather than crowds.",
    "It packs a lot into a small area. In one trip you can swim in Lake Tanganyika, watch hippos in a wetland park 15 km from the capital, walk in montane rainforest on the Congo-Nile divide and visit the stone pyramid at the southernmost source of the Nile.",
    "It also fits neatly onto a Rwanda or Tanzania trip. Kibira forest adjoins Nyungwe, Bujumbura is a short hop from Kigali, and the lake links to Tanzania’s Gombe and Mahale."
  ],
  "activitiesIntro": "Most visitors spend their time on the lake, in the forest and with Burundian culture.",
  "activities": [
    {
      "icon": "🏖️",
      "title": "Lake Tanganyika beaches",
      "text": "Sandy beaches stretch from Bujumbura down the shore towards Rumonge and Nyanza Lac. Visit for swimming, sunsets and fresh grilled lake fish.",
      "color": "blue"
    },
    {
      "icon": "🥁",
      "title": "Gishora royal drummers",
      "text": "Drummers perform near Gitega with powerful, synchronised rhythms. Their ritual drumming is on UNESCO’s list of intangible cultural heritage.",
      "color": "amber"
    },
    {
      "icon": "🌳",
      "title": "Kibira rainforest",
      "text": "Burundi’s largest rainforest, on the Congo-Nile divide and connected to Nyungwe in Rwanda, with primates and many birds.",
      "color": "green"
    },
    {
      "icon": "🦛",
      "title": "Rusizi wetlands",
      "text": "A river-delta park close to Bujumbura with hippos, crocodiles and a lot of birdlife.",
      "color": "green"
    },
    {
      "icon": "💧",
      "title": "Source of the Nile",
      "text": "At Rutovu in the south, a stone pyramid marks what Burundi calls the southernmost source of the Nile.",
      "color": "amber"
    },
    {
      "icon": "🐦",
      "title": "Birding at Lake Rwihinda",
      "text": "A lake reserve in the north nicknamed Birds Lake because of its many waterbirds.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=800&auto=format&fit=crop",
      "alt": "Green hills and mountains near Cankuzo, Burundi",
      "caption": "Hill country near Cankuzo"
    },
    {
      "src": "https://images.unsplash.com/photo-1680200023508-5289ae3de157?q=80&w=800&auto=format&fit=crop",
      "alt": "An aerial view of a village beside the water in Burundi",
      "caption": "A village by the water"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "🏖️",
      "title": "Bujumbura & Lake Tanganyika",
      "text": "The lakeside capital, beaches and the Living Museum."
    },
    {
      "icon": "🌳",
      "title": "Kibira National Park",
      "text": "Montane rainforest with chimpanzees and colobus."
    },
    {
      "icon": "🦛",
      "title": "Rusizi National Park",
      "text": "Hippos, crocodiles and birds, near Bujumbura."
    },
    {
      "icon": "🥁",
      "title": "Gitega & Gishora",
      "text": "Royal drummers and the cultural heartland."
    },
    {
      "icon": "💧",
      "title": "Source of the Nile, Rutovu",
      "text": "A pyramid marks the southernmost source."
    },
    {
      "icon": "🐆",
      "title": "Ruvubu National Park",
      "text": "Burundi’s largest park in the north-east, along the Ruvubu River."
    }
  ],
  "seasonsIntro": "Burundi has a long dry season from June to September and shorter wet and dry spells around it.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Long dry season",
      "text": "The most reliable window for hiking, wildlife and beach days."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "Greener scenery, with rain on many afternoons."
    },
    {
      "months": "December to January",
      "title": "Short dry season",
      "text": "Often drier and good for travel and beach time."
    },
    {
      "months": "February to May",
      "title": "Main rains",
      "text": "The wettest months, with muddy roads and trails."
    }
  ],
  "gettingIntro": "Most visitors fly into Bujumbura and then travel by road, often with a driver-guide.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Bujumbura Melchior Ndadaye International Airport has regional flights, including connections via Kigali, Nairobi and Addis Ababa."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Roads link Bujumbura with Gitega and Kibira. Kigali to Bujumbura is a long day by road, so many people fly."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "A visa is needed for most visitors, and the fee has been listed at about US$90 for a 30-day single entry. A yellow fever certificate is required, and the fee is usually paid in cash."
    },
    {
      "icon": "💵",
      "title": "Money",
      "text": "Bring clean US dollars or euros in cash, because cards and ATMs are unreliable outside the main hotels."
    }
  ],
  "itineraries": [
    {
      "title": "Bujumbura Short Break",
      "sub": "3 days",
      "days": [
        "Arrive in Bujumbura, lake beach sunset.",
        "Rusizi National Park morning, Living Museum in the afternoon.",
        "Beach morning, then depart."
      ]
    },
    {
      "title": "Lake, Drums and Nile",
      "sub": "5 days",
      "days": [
        "Arrive in Bujumbura.",
        "Rusizi National Park and the lake.",
        "Drive to Gitega.",
        "Gishora drummers, then the Source of the Nile at Rutovu.",
        "Return to Bujumbura and depart."
      ]
    },
    {
      "title": "Burundi and Rwanda",
      "sub": "9 days",
      "days": [
        "Arrive in Bujumbura.",
        "Lake Tanganyika.",
        "Rusizi National Park.",
        "Kibira National Park.",
        "Cross towards Rwanda.",
        "Nyungwe Forest.",
        "Chimpanzee trek in Nyungwe.",
        "Drive on to Kigali.",
        "Depart from Kigali."
      ]
    }
  ],
  "stayIntro": "Accommodation is mostly in Bujumbura, with simpler options elsewhere.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Bujumbura hotels",
      "text": "Lakeside hotels and resorts with pools and restaurants."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Simple guesthouses in Gitega and near the national parks."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Camping is possible near some parks; ask your guide."
    }
  ],
  "prep": [
    "Carry your yellow fever certificate with your passport.",
    "Bring cash in US dollars or euros, in clean recent notes.",
    "French and Kirundi are widely spoken, so a few French phrases help.",
    "Hire a local guide or driver for parks and drum sites; it makes the trip easier.",
    "Bring sun protection for the lake and a light rain jacket for the hills.",
    "Pack insect repellent and take advice on malaria prevention."
  ],
  "faqs": [
    {
      "q": "Do I need a visa for Burundi?",
      "a": "Most visitors do. A visa on arrival has been listed at around US$90 for a 30-day single-entry stay, and an e-visa is also offered. Rules change, so check the official immigration site before you travel."
    },
    {
      "q": "Is a yellow fever vaccination needed?",
      "a": "Yes. Burundi asks for a yellow fever vaccination certificate, so carry your yellow card."
    },
    {
      "q": "What is Burundi best known for?",
      "a": "Lake Tanganyika, the Gishora royal drummers, Kibira rainforest and the stone pyramid at the southernmost source of the Nile."
    },
    {
      "q": "Can I see chimpanzees in Burundi?",
      "a": "Kibira National Park has chimpanzees, but they are hard to see. Many travellers pair Kibira with Nyungwe in Rwanda for better odds."
    },
    {
      "q": "How many days do I need?",
      "a": "Three to five days covers Bujumbura, the lake, Rusizi and Gitega. Add two or three more for Kibira or a Rwanda extension."
    },
    {
      "q": "Which currency should I bring?",
      "a": "The Burundian franc is used locally. Bring US dollars or euros in cash for hotels, visas and exchange."
    }
  ],
  "related": [
    {
      "href": "/guides/burundi/bujumbura",
      "label": "Bujumbura & Lake Tanganyika",
      "text": "Beaches and the lakeside capital."
    },
    {
      "href": "/guides/burundi/kibira",
      "label": "Kibira National Park",
      "text": "Montane rainforest with chimpanzees."
    },
    {
      "href": "/guides/rwanda",
      "label": "Rwanda Travel Guide",
      "text": "Combine Burundi with Rwanda."
    },
    {
      "href": "/guides/tanzania/gombe",
      "label": "Gombe Stream (Tanzania)",
      "text": "Chimpanzees on the same lake."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green hills and mountains near Cankuzo in Burundi",
      "caption": "Burundi"
    },
    {
      "src": "https://images.unsplash.com/photo-1680200023508-5289ae3de157?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a village beside the water in Burundi",
      "caption": "A village by the water"
    },
    {
      "src": "https://images.unsplash.com/photo-1614046058536-2f0ded689015?q=80&w=1600&auto=format&fit=crop",
      "alt": "A beach umbrella on the sand at Lake Tanganyika",
      "caption": "A Lake Tanganyika beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1675975680141-154c90876e8e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A large waterfall with a tree in front of it in Burundi",
      "caption": "A waterfall in Burundi"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=900&auto=format&fit=crop",
      "alt": "Green hills and mountains near Cankuzo, Burundi",
      "caption": "Hill country near Cankuzo"
    },
    {
      "src": "https://images.unsplash.com/photo-1680200023508-5289ae3de157?q=80&w=900&auto=format&fit=crop",
      "alt": "An aerial view of a village beside the water in Burundi",
      "caption": "A village by the water"
    },
    {
      "src": "https://images.unsplash.com/photo-1614046058536-2f0ded689015?q=80&w=900&auto=format&fit=crop",
      "alt": "A beach umbrella on the sand at Lake Tanganyika",
      "caption": "A Lake Tanganyika beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1675975680141-154c90876e8e?q=80&w=900&auto=format&fit=crop",
      "alt": "A large waterfall with a tree in front of it in Burundi",
      "caption": "A waterfall in Burundi"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1614046058536-2f0ded689015?q=80&w=1600&auto=format&fit=crop",
      "alt": "A beach umbrella on the sand at Lake Tanganyika",
      "kicker": "Burundi",
      "title": "A Lake Tanganyika beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1675975680141-154c90876e8e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A large waterfall with a tree in front of it in Burundi",
      "kicker": "Burundi",
      "title": "A waterfall in Burundi"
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
              Burundi Travel Guide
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
          <GuideTripCta country="Burundi" links={d.links} />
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
