import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Rwanda Travel Guide: Gorilla Trekking, Parks, Visas & Best Time | OSARE",
  description: "Plan a trip to Rwanda: gorilla trekking in Volcanoes National Park, Nyungwe, Akagera, Lake Kivu and Kigali, with visa rules, best time, itineraries and FAQs.",
  path: '/guides/rwanda',
})

const d = {
  "name": "Rwanda",
  "shortName": "Rwanda",
  "intro": "Rwanda is a small, green, hilly country with big experiences: mountain gorilla trekking in the Virunga volcanoes, chimpanzees and canopy walks in Nyungwe Forest, savannah safaris in Akagera and a clean, safe capital in Kigali. It is one of the easiest countries in Africa to plan a trip to.",
  "heroImage": "https://images.unsplash.com/photo-1792767521325-c31b323d29f6?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A mountain gorilla in Volcanoes National Park, Rwanda",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "East-central Africa, bordering Uganda, Tanzania, Burundi and DR Congo"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Kigali"
    },
    {
      "icon": "✈️",
      "title": "Main airport",
      "value": "Kigali International Airport"
    },
    {
      "icon": "🦍",
      "title": "Top experience",
      "value": "Mountain gorilla trekking in Volcanoes National Park"
    },
    {
      "icon": "🛂",
      "title": "Visas",
      "value": "Visa on arrival for all nationalities since 1 January 2018"
    },
    {
      "icon": "🌐",
      "title": "Regional visa",
      "value": "East Africa Tourist Visa for Rwanda, Kenya and Uganda"
    },
    {
      "icon": "🗣️",
      "title": "Languages",
      "value": "Kinyarwanda, English, French and Swahili"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to September and December to February"
    }
  ],
  "why": [
    "Rwanda packs a lot into a small area. In a single week you can track mountain gorillas in the volcanoes, walk among chimpanzees and colobus monkeys in Nyungwe, watch lions, giraffes and hippos in Akagera and relax on the shores of Lake Kivu.",
    "It is also easy to travel in. Visas are available on arrival for visitors from all countries, roads are good, Kigali is orderly and welcoming, and distances are short, so you can combine several parks without long transfers.",
    "Gorilla trekking is the headline. The permit is expensive and limited, which keeps numbers low and funds conservation, and for many travellers it is the highlight of an African trip."
  ],
  "activitiesIntro": "Most trips centre on gorillas, with forest, savannah and lake time added around them.",
  "activities": [
    {
      "icon": "🦍",
      "title": "Gorilla trekking",
      "text": "Volcanoes National Park near Musanze has habituated gorilla families that visitors can trek to. Permits are issued by the Rwanda Development Board and cost US$1,500 per person per trek for foreign non-residents, which includes one hour with the gorillas.",
      "color": "green"
    },
    {
      "icon": "🐒",
      "title": "Chimpanzees and canopy walk",
      "text": "Nyungwe Forest in the southwest is one of Africa’s oldest rainforests, with chimpanzee trekking, colobus monkeys and a high canopy walkway.",
      "color": "green"
    },
    {
      "icon": "🦁",
      "title": "Savannah safari",
      "text": "Akagera National Park in the east has lions, elephants, giraffes, zebras, hippos and rhinos, along with boat trips on its lakes.",
      "color": "amber"
    },
    {
      "icon": "🌊",
      "title": "Lake Kivu",
      "text": "Beaches, kayaking and relaxed lakeside towns such as Gisenyi (Rubavu) and Kibuye make a calm end to a trek-heavy trip.",
      "color": "blue"
    },
    {
      "icon": "🏙️",
      "title": "Kigali",
      "text": "Museums, craft markets, cafés and viewpoints in a clean and walkable capital.",
      "color": "amber"
    },
    {
      "icon": "🥾",
      "title": "Volcano hikes",
      "text": "Beyond gorillas, the Virunga volcanoes offer hikes to crater lakes and summits with local guides.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1792767521325-c31b323d29f6?q=80&w=800&auto=format&fit=crop",
      "alt": "A mountain gorilla in Volcanoes National Park",
      "caption": "A mountain gorilla in Volcanoes National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1605559911928-e03606ea0dc0?q=80&w=800&auto=format&fit=crop",
      "alt": "A gorilla resting on green grass in Rwanda",
      "caption": "A gorilla in Rwanda"
    },
    {
      "src": "https://images.unsplash.com/photo-1689013398932-b576a11e07a1?q=80&w=800&auto=format&fit=crop",
      "alt": "A view over Kigali from a hilltop",
      "caption": "Kigali from a hilltop"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=800&auto=format&fit=crop",
      "alt": "Lake Kivu on the Rwandan border",
      "caption": "Lake Kivu"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "🦍",
      "title": "Volcanoes National Park",
      "text": "Home to Rwanda’s mountain gorilla families and the volcano hikes."
    },
    {
      "icon": "🌳",
      "title": "Nyungwe Forest",
      "text": "Ancient rainforest with chimpanzees and a canopy walkway."
    },
    {
      "icon": "🦒",
      "title": "Akagera National Park",
      "text": "Rwanda’s savannah park with lakes and the Big Five."
    },
    {
      "icon": "🌅",
      "title": "Lake Kivu",
      "text": "A long, calm lake with beaches and relaxed towns."
    },
    {
      "icon": "🏙️",
      "title": "Kigali",
      "text": "The capital, with museums, markets and good food."
    },
    {
      "icon": "🕳️",
      "title": "Musanze Caves",
      "text": "A network of ancient lava tubes near Volcanoes National Park."
    }
  ],
  "seasonsIntro": "Rwanda has two dry seasons and two rainy seasons.",
  "seasons": [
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
  ],
  "gettingIntro": "Rwanda is easy to reach and to get around.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly into Kigali",
      "text": "Kigali International Airport has direct and connecting flights from Europe, the Middle East and across Africa."
    },
    {
      "icon": "🛂",
      "title": "Visa on arrival",
      "text": "Visitors from all countries can get a visa on arrival at Kigali airport and the land borders. The visitor visa has been listed at US$50 for a single entry and US$70 for multiple entries, and citizens of African Union, Commonwealth and La Francophonie countries can get a free 30-day visa. East African Community citizens stay free for up to six months."
    },
    {
      "icon": "🌐",
      "title": "East Africa Tourist Visa",
      "text": "If you are visiting Rwanda, Kenya and Uganda on one trip, the East Africa Tourist Visa covers all three. Rwanda must be your first destination for the Rwanda-issued visa to be valid."
    },
    {
      "icon": "💉",
      "title": "Yellow fever certificate",
      "text": "Travellers arriving from yellow-fever-risk countries must show a valid vaccination certificate. Check the current list before you go."
    }
  ],
  "itineraries": [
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
  ],
  "stayIntro": "Rwanda has options for every budget.",
  "stay": [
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
  ],
  "prep": [
    "Book your gorilla permit well ahead, especially for June to September and December to February.",
    "Pack waterproof hiking boots, gloves for the nettles, long sleeves and a rain jacket.",
    "Visitors must be at least 15 years old to trek gorillas.",
    "Carry your passport and, if required, your yellow fever certificate.",
    "Plastic bags are banned in Rwanda, so avoid bringing them.",
    "Tell your guide if you feel unwell on the day of a trek."
  ],
  "faqs": [
    {
      "q": "How much is a gorilla permit in Rwanda?",
      "a": "For foreign non-residents the permit is US$1,500 per person per trek, issued through the Rwanda Development Board. Ask for the latest price before you book."
    },
    {
      "q": "Do I need a visa for Rwanda?",
      "a": "Most visitors can get a visa on arrival, and many African, Commonwealth and La Francophonie nationals get a free 30-day visa. Check the official immigration site before travelling."
    },
    {
      "q": "How many days do I need?",
      "a": "Three days is enough for gorillas only. Five to nine days lets you add Kigali, Akagera, Lake Kivu or Nyungwe."
    },
    {
      "q": "Is Rwanda safe for tourists?",
      "a": "Rwanda is known for being clean, orderly and welcoming, and travellers generally find it easy to get around."
    },
    {
      "q": "What is the best time to go?",
      "a": "June to September and December to February are the main dry seasons."
    },
    {
      "q": "Can I combine Rwanda with Uganda or Congo?",
      "a": "Yes. Many trips pair Rwanda gorillas with Uganda’s Bwindi or with the Virunga region across the border."
    }
  ],
  "related": [
    {
      "href": "/guides/rwanda/volcanoes",
      "label": "Volcanoes National Park",
      "text": "Gorilla trekking in Rwanda."
    },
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
  ],
  "links": [
    {
      "label": "Visit Rwanda",
      "href": "https://visitrwanda.com"
    }
  ]
}

export default function Page() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-800 to-emerald-700 text-white">
        {d.heroImage && (
          <div className="absolute inset-0">
            <img
              src={d.heroImage}
              alt={d.heroAlt}
              className="h-full w-full object-cover opacity-40"
            />
          </div>
        )}

        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="max-w-4xl">
            <Link
              href="/guides"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Travel Guides
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Rwanda Travel Guide
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              {d.name}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-green-50 sm:text-xl">
              {d.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#plan"
                className="rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 hover:bg-amber-300"
              >
                Plan this trip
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
      </section>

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

        {/* Photos */}
        {d.photos.length > 0 && (
          <section className="mb-14">
            <SectionHeading icon="📸" title={`${d.shortName} in Pictures`} />

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {d.photos.map((p) => (
                <PhotoCard key={p.src} src={p.src} alt={p.alt} caption={p.caption} />
              ))}
            </div>
          </section>
        )}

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

        <GuideTripCta country="Rwanda" links={d.links} />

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
