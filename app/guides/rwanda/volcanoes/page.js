import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Volcanoes National Park Rwanda: Gorilla Trekking Guide, Permits & Best Time | OSARE",
  description: "Plan a gorilla trek in Volcanoes National Park, Rwanda: permit price, how to get there from Kigali, what to wear, best time to go, sample itineraries and FAQs.",
  path: '/guides/rwanda/volcanoes',
})

const d = {
  "vendors": [
    {
      "name": "Umurage Eco Safaris",
      "text": "Gorilla trekking and day tours in Rwanda.",
      "href": "/safari/umurage-eco-safaris-rwanda-gorilla-trekking-and-day-tours-309ea479"
    },
    {
      "name": "Gorilla Encounters",
      "text": "Gorilla trekking trips.",
      "href": "/safari/gorilla-encounters-gorilla-trekking-761c65ea"
    },
    {
      "name": "Brovad Tours and Travel",
      "text": "Uganda gorilla tours.",
      "href": "/safari/brovad-tours-and-travel-uganda-gorilla-tours-822eff45"
    }
  ],
  "name": "Volcanoes National Park, Rwanda",
  "shortName": "Volcanoes National Park",
  "intro": "Volcanoes National Park is where Rwanda’s mountain gorillas live, on the forested slopes of the Virunga volcanoes close to the Congolese and Ugandan borders. It is the country’s top attraction and one of the best places in the world to see mountain gorillas.",
  "heroImage": "https://images.unsplash.com/photo-1792767521325-c31b323d29f6?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A mountain gorilla in Volcanoes National Park, Rwanda",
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
      "value": "US$1,500 per person per trek for foreign non-residents"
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
    "There are few wildlife experiences like sitting an arm’s length from a wild mountain gorilla family: silverbacks resting, mothers carrying babies, young gorillas playing. Volcanoes National Park makes this possible with careful rules that protect the animals and fund conservation.",
    "Getting here is easy. Kigali is about three hours away by road, Musanze town has hotels and restaurants, and the park headquarters at Kinigi is a short drive from town. You can do a gorilla trek in a trip as short as three days.",
    "The park is also beautiful in its own right, with five volcanoes rising above bamboo forest and farmland, and a network of lava tubes at the Musanze Caves nearby."
  ],
  "activitiesIntro": "Gorilla trekking is the main activity. Other hikes and cultural visits fill a longer stay.",
  "activities": [
    {
      "icon": "🦍",
      "title": "Gorilla trekking",
      "text": "Groups of up to eight visitors are assigned to a gorilla family at the Kinigi briefing. Trekking starts early, takes from about 2 to 7 hours depending on where the gorillas have moved, and ends with an hour of viewing time. The permit includes park entry and ranger support.",
      "color": "green"
    },
    {
      "icon": "🕳️",
      "title": "Musanze Caves",
      "text": "A network of lava tubes about 2 km long near the park entrance, formed by ancient volcanic activity.",
      "color": "amber"
    },
    {
      "icon": "🌋",
      "title": "Volcano hikes",
      "text": "Guided hikes lead up the Virunga volcanoes to crater lakes and summits. Ask your operator about which hikes are on offer.",
      "color": "amber"
    },
    {
      "icon": "🥁",
      "title": "Cultural visits",
      "text": "Community experiences near the park share local music, crafts and farming life.",
      "color": "blue"
    },
    {
      "icon": "🎉",
      "title": "Kwita Izina",
      "text": "Rwanda’s annual gorilla-naming ceremony celebrates conservation through music, culture and community involvement.",
      "color": "green"
    },
    {
      "icon": "🏨",
      "title": "Lodge life",
      "text": "Many lodges look straight onto the volcanoes, so even a rest day has a view.",
      "color": "blue"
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
      "alt": "A gorilla lying on green grass in Rwanda",
      "caption": "A gorilla resting on the grass"
    }
  ],
  "highlightsTitle": "What You Can See",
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
      "text": "Ask your operator about golden monkey tracking in the park."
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
      "a": "US$1,500 per person per trek for foreign non-residents. Special rates exist for some local and regional visitors, so ask the Rwanda Development Board."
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
              href="/guides/rwanda"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Rwanda Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Rwanda Destination Guide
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
              href="/guides/rwanda"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Rwanda Travel Guide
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

        <GuideTripCta country="Rwanda" links={d.links} />

        <section className="border-t pt-8">
          <Link
            href="/guides/rwanda"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Rwanda Travel Guide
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
