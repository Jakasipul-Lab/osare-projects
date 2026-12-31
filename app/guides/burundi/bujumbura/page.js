import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Bujumbura & Lake Tanganyika Guide: Beaches, Museum & Best Time | OSARE",
  description: "Plan time in Bujumbura and on Lake Tanganyika, Burundi: beaches, lake fish, the Living Museum, Rusizi and how to get there.",
  path: '/guides/burundi/bujumbura',
})

const d = {
  "name": "Bujumbura & Lake Tanganyika",
  "shortName": "Bujumbura",
  "intro": "Bujumbura sits on the northern shore of Lake Tanganyika, and it is the gateway to Burundi. Its beaches, lakeside restaurants and museum make it an easy first stop, with hippos and birds just outside the city.",
  "heroImage": "https://images.unsplash.com/photo-1614046058536-2f0ded689015?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A beach umbrella on white sand at Lake Tanganyika",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "North-eastern shore of Lake Tanganyika, western Burundi"
    },
    {
      "icon": "🏙️",
      "title": "Role",
      "value": "Largest city and economic centre of Burundi"
    },
    {
      "icon": "✈️",
      "title": "Airport",
      "value": "Melchior Ndadaye International Airport"
    },
    {
      "icon": "🌊",
      "title": "Lake",
      "value": "Longest freshwater lake in the world and second deepest"
    },
    {
      "icon": "🏖️",
      "title": "Beaches",
      "value": "From the city south to Rumonge and Nyanza Lac"
    },
    {
      "icon": "🐟",
      "title": "Local dish",
      "value": "Grilled lake fish such as mukeke and sangala"
    },
    {
      "icon": "🏛️",
      "title": "Museum",
      "value": "Living Museum showing traditional crafts"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to September"
    }
  ],
  "why": [
    "Bujumbura is where most visits begin, and it is a pleasant place to start. The lake is right there, with sandy beaches and lakeside terraces, and the hills behind the city give good views at sunset.",
    "Lake Tanganyika is one of Africa’s Great Lakes, and the beaches here are some of the best urban beaches of any landlocked country in Africa. Hippos are sometimes seen coming out of the water near the shore.",
    "The city also has a Living Museum with traditional crafts and a lively market area, so a day or two covers culture as well as sun."
  ],
  "activitiesIntro": "Plan lake time, a museum visit and a short wildlife trip.",
  "activities": [
    {
      "icon": "🏖️",
      "title": "Beach days",
      "text": "Popular beaches near Bujumbura include La Costa and Yucca, with restaurants and loungers. Saga Beach near Rumonge is often called the prettiest in the country.",
      "color": "blue"
    },
    {
      "icon": "🐟",
      "title": "Lake fish dinner",
      "text": "Order grilled mukeke or sangala at a lakeside restaurant.",
      "color": "amber"
    },
    {
      "icon": "🏛️",
      "title": "Living Museum",
      "text": "A museum showing ancient and modern Burundian crafts, with traditional huts and tools.",
      "color": "green"
    },
    {
      "icon": "🛶",
      "title": "Boat trips",
      "text": "Local boats and fishermen can take visitors out on the water, especially around sunrise and sunset.",
      "color": "blue"
    },
    {
      "icon": "🦛",
      "title": "Rusizi National Park",
      "text": "A short trip from the city brings hippos, crocodiles and birds in a wetland park.",
      "color": "green"
    },
    {
      "icon": "🛍️",
      "title": "Markets",
      "text": "Browse the markets for crafts, fabrics and basketry.",
      "color": "amber"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Sun, water and a few surprises.",
  "highlights": [
    {
      "icon": "🌅",
      "title": "Lake sunsets",
      "text": "Sun sets over the lake behind the Congolese mountains."
    },
    {
      "icon": "🏖️",
      "title": "Sandy beaches",
      "text": "Long beaches with restaurants and umbrellas."
    },
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "Sometimes seen near the shore and in Rusizi."
    },
    {
      "icon": "🐟",
      "title": "Fresh lake fish",
      "text": "A local speciality on every menu."
    },
    {
      "icon": "🏛️",
      "title": "Living Museum",
      "text": "Burundian crafts in one place."
    },
    {
      "icon": "🐦",
      "title": "Waterbirds",
      "text": "Good birding along the river mouths and shore."
    }
  ],
  "seasonsIntro": "The lake is lovely all year, but June to September is driest.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Dry and sunny",
      "text": "The best beach weather, with clear skies, calm evenings and the easiest trips to Rusizi."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "Afternoon storms over the lake, greener hills and fewer visitors."
    },
    {
      "months": "December to January",
      "title": "Short dry spell",
      "text": "Often dry and warm, a good second window for beach days."
    },
    {
      "months": "February to May",
      "title": "Main rains",
      "text": "The wettest months, with heavy showers and muddy roads out of town."
    }
  ],
  "gettingIntro": "Bujumbura is the main arrival point for the whole country.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly in",
      "text": "Direct and connecting flights reach Bujumbura Melchior Ndadaye International Airport."
    },
    {
      "icon": "🚕",
      "title": "Around town",
      "text": "Taxis and private drivers cover the city and the beaches. Agree prices before you go."
    },
    {
      "icon": "🚗",
      "title": "To the beaches",
      "text": "The nearest beaches are minutes from the centre, and Rumonge is a longer drive south."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "Visa on arrival has been listed at about US$90 in cash; check the current rules before you fly."
    }
  ],
  "itineraries": [
    {
      "title": "Lake Weekend",
      "sub": "2 days",
      "days": [
        "Arrive, beach and fish dinner.",
        "Living Museum and Rusizi, then depart."
      ]
    },
    {
      "title": "Bujumbura Plus",
      "sub": "4 days",
      "days": [
        "Arrive and settle in.",
        "Beach day.",
        "Rusizi National Park.",
        "Drive south along the lake to Rumonge and return."
      ]
    },
    {
      "title": "Lake and Gitega",
      "sub": "5 days",
      "days": [
        "Arrive in Bujumbura.",
        "Beach and museum.",
        "Rusizi.",
        "Drive to Gitega.",
        "Gishora drummers and return."
      ]
    }
  ],
  "stayIntro": "Most travellers stay near the lakefront.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Lakeside hotels",
      "text": "Hotels and resorts with pools and beach access."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Smaller guesthouses in the city and uphill suburbs."
    },
    {
      "icon": "🌴",
      "title": "Beach resorts",
      "text": "Some resorts sit directly on the sand along the shore."
    }
  ],
  "prep": [
    "Bring sun cream, a hat and swim gear.",
    "Carry cash in US dollars or euros.",
    "Swim only where locals swim and ask about hippos and currents.",
    "Take insect repellent for evenings by the lake.",
    "Bring a printed copy of your hotel booking for immigration.",
    "Keep your yellow fever certificate with your passport."
  ],
  "faqs": [
    {
      "q": "Can you swim in Lake Tanganyika?",
      "a": "Yes, many visitors swim at the beaches near Bujumbura. Ask your hotel or guide where is best."
    },
    {
      "q": "How big is Lake Tanganyika?",
      "a": "It is the longest freshwater lake in the world and the second deepest."
    },
    {
      "q": "What should I eat?",
      "a": "Grilled lake fish is the classic. Mukeke is endemic to the lake and very popular."
    },
    {
      "q": "How far is Rusizi National Park?",
      "a": "About 15 km from Bujumbura, so it works as a half-day trip."
    },
    {
      "q": "Is Bujumbura the capital?",
      "a": "It is the largest city. Gitega is the political capital."
    },
    {
      "q": "How many days should I spend here?",
      "a": "Two to three days is enough for the lake, museum and Rusizi."
    }
  ],
  "related": [
    {
      "href": "/guides/burundi/rusizi",
      "label": "Rusizi National Park",
      "text": "Hippos and birds near Bujumbura."
    },
    {
      "href": "/guides/burundi/gitega",
      "label": "Gitega & the Source of the Nile",
      "text": "Royal drummers and the Nile pyramid."
    },
    {
      "href": "/guides/burundi/kibira",
      "label": "Kibira National Park",
      "text": "Montane rainforest with chimpanzees."
    },
    {
      "href": "/guides/burundi",
      "label": "Burundi Travel Guide",
      "text": "The whole country at a glance."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1614046058536-2f0ded689015?q=80&w=1600&auto=format&fit=crop",
      "alt": "A beach umbrella on white sand at Lake Tanganyika",
      "caption": "Bujumbura & Lake Tanganyika"
    },
    {
      "src": "https://images.unsplash.com/photo-1680200023508-5289ae3de157?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a village beside the water in Burundi",
      "caption": "A village by the water"
    },
    {
      "src": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green hills and mountains near Cankuzo, Burundi",
      "caption": "Burundi hill country"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1680200023508-5289ae3de157?q=80&w=900&auto=format&fit=crop",
      "alt": "An aerial view of a village beside the water in Burundi",
      "caption": "A village by the water"
    },
    {
      "src": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=900&auto=format&fit=crop",
      "alt": "Green hills and mountains near Cankuzo, Burundi",
      "caption": "Burundi hill country"
    },
    {
      "src": "https://images.unsplash.com/photo-1614046058536-2f0ded689015?q=80&w=900&auto=format&fit=crop",
      "alt": "A beach umbrella on white sand at Lake Tanganyika",
      "caption": "A beach at Lake Tanganyika"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1680200023508-5289ae3de157?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of a village beside the water in Burundi",
      "kicker": "Bujumbura",
      "title": "A village by the water"
    },
    {
      "src": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green hills and mountains near Cankuzo, Burundi",
      "kicker": "Bujumbura",
      "title": "Burundi hill country"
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
              href="/guides/burundi"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Burundi Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Burundi Destination Guide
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
              href="/guides/burundi"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Burundi Travel Guide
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
            href="/guides/burundi"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Burundi Travel Guide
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
