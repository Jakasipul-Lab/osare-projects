import Link from 'next/link'
import GuideTripCta from '../../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kisumu Impala Sanctuary: Lakeshore Walk, Birds & Camping Guide | OSARE",
  description: "Visit Kisumu Impala Sanctuary on Lake Victoria: impala, zebra, sitatunga, over 115 bird species, picnic sites, boat rides and camping.",
  path: '/guides/kenya/kisumu/kisumu-impala-sanctuary',
})

const d = {
  "name": "Kisumu Impala Sanctuary",
  "shortName": "Kisumu Impala Sanctuary",
  "intro": "Kisumu Impala Sanctuary is a small Kenya Wildlife Service sanctuary on the shore of Lake Victoria, just outside the city centre. It is a peaceful place for a lakeshore walk, birdwatching, picnics and a glass-bottomed boat ride.",
  "heroImage": "https://images.unsplash.com/photo-1737748932065-72ad714316b2?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A sailboat on Lake Victoria at Kisumu, Kenya",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Lake Victoria shore, Kisumu"
    },
    {
      "icon": "🏛️",
      "title": "Managed by",
      "value": "Kenya Wildlife Service"
    },
    {
      "icon": "📅",
      "title": "Established",
      "value": "1992"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "Less than 1 sq km"
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "value": "Over 115 species recorded"
    },
    {
      "icon": "🦌",
      "title": "Animals",
      "value": "Impala, zebra, sitatunga, baboons and more"
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "value": "Five campsites and picnic sites"
    },
    {
      "icon": "🕔",
      "title": "Hours",
      "value": "Daytime visits, usually from about 6 am to 6 pm"
    }
  ],
  "why": [
    "The sanctuary is quick to reach from the city and gives a taste of wildlife without a long safari. Herds of impala and zebra graze near the water, and trails lead through lakeshore trees to viewpoints.",
    "It also protects the rare sitatunga antelope and is home to several primates, and the birdlife is rich, with more than 115 species recorded.",
    "Five picnic sites look out over the lake, and glass-bottomed boat rides and camping make it an easy half-day or overnight stop."
  ],
  "activitiesIntro": "Plan two to three hours.",
  "activities": [
    {
      "icon": "🚶",
      "title": "Nature walk",
      "text": "Follow the lakeshore trails.",
      "color": "green"
    },
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "Look for fish eagles and waterbirds.",
      "color": "blue"
    },
    {
      "icon": "🦌",
      "title": "Game viewing",
      "text": "See impala, zebra and baboons.",
      "color": "green"
    },
    {
      "icon": "🚤",
      "title": "Boat ride",
      "text": "Try a glass-bottomed boat on the lake.",
      "color": "blue"
    },
    {
      "icon": "🧺",
      "title": "Picnic",
      "text": "Choose a picnic site with a lake view.",
      "color": "amber"
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Stay in one of the campsites.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1737748932065-72ad714316b2?q=80&w=800&auto=format&fit=crop",
      "alt": "A sailboat on Lake Victoria at Kisumu, Kenya",
      "caption": "Lake Victoria at Kisumu"
    },
    {
      "src": "https://images.unsplash.com/photo-1751561484224-71ecfb3086d9?q=80&w=800&auto=format&fit=crop",
      "alt": "Fishermen sailing a boat on Lake Victoria at Kisumu, Kenya",
      "caption": "Fishing boat on Lake Victoria"
    },
    {
      "src": "https://images.unsplash.com/photo-1751568928692-29cd75fe607f?q=80&w=800&auto=format&fit=crop",
      "alt": "A boat sailing into the sunset at Dunga Beach, Kisumu",
      "caption": "Sunset at Dunga Beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1751568928581-874900ec53f0?q=80&w=800&auto=format&fit=crop",
      "alt": "A boat floating near fish farm structures at sunset, Dunga Beach, Kisumu",
      "caption": "Dunga Beach"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A small park with a big lake view.",
  "highlights": [
    {
      "icon": "🦌",
      "title": "Impala herds",
      "text": "Grazing by the water."
    },
    {
      "icon": "🦓",
      "title": "Zebras",
      "text": "On the grassy slopes."
    },
    {
      "icon": "🐃",
      "title": "Sitatunga",
      "text": "A rare swamp antelope."
    },
    {
      "icon": "🐒",
      "title": "Primates",
      "text": "Baboons and monkeys."
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "text": "Over 115 species."
    },
    {
      "icon": "🌅",
      "title": "Lake views",
      "text": "From the picnic sites."
    }
  ],
  "seasonsIntro": "Dry months give easier walking and clearer views.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Drier",
      "text": "Good for walking and picnics."
    },
    {
      "months": "December to February",
      "title": "Warm and dry",
      "text": "Sunny days."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "Wet trails."
    },
    {
      "months": "November",
      "title": "Boat race",
      "text": "The sanctuary hosts a conservation boat race event."
    }
  ],
  "gettingIntro": "Close to the city.",
  "getting": [
    {
      "icon": "🚕",
      "title": "By car",
      "text": "About a ten minute drive from the city centre."
    },
    {
      "icon": "📍",
      "title": "Next to",
      "text": "Hippo Point, at the south end of the sanctuary."
    },
    {
      "icon": "🎟️",
      "title": "Fees",
      "text": "KWS publishes entry rates by visitor category, so check the current rate before you go."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most visitors need an electronic travel authorisation (eTA), applied for online before travel. Check the official Kenya eTA website for your nationality."
    }
  ],
  "itineraries": [
    {
      "title": "Sanctuary Visit",
      "sub": "Half day",
      "days": [
        "Morning walk and birdwatching.",
        "Picnic and boat ride."
      ]
    },
    {
      "title": "Sanctuary and Sunset",
      "sub": "1 day",
      "days": [
        "Impala Sanctuary.",
        "Lunch in town.",
        "Hippo Point sunset."
      ]
    },
    {
      "title": "Camp by the Lake",
      "sub": "2 days",
      "days": [
        "Walk and camp in the sanctuary.",
        "Morning birds and depart."
      ]
    }
  ],
  "stayIntro": "Camp in the sanctuary or stay in town.",
  "stay": [
    {
      "icon": "⛺",
      "title": "KWS campsites",
      "text": "Inside the sanctuary."
    },
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "Close by."
    },
    {
      "icon": "🌿",
      "title": "Lakeshore lodges",
      "text": "Near Hippo Point."
    }
  ],
  "prep": [
    "Check current KWS entry rates for your visitor category.",
    "Bring cash if payment points are limited.",
    "Wear walking shoes and a hat.",
    "Bring binoculars for birds.",
    "Carry water and snacks.",
    "Ask rangers before walking alone."
  ],
  "faqs": [
    {
      "q": "What can I see at Kisumu Impala Sanctuary?",
      "a": "Impala, zebra, the rare sitatunga, primates and over 115 bird species."
    },
    {
      "q": "Where is it?",
      "a": "On the Lake Victoria shore, a short drive from Kisumu centre."
    },
    {
      "q": "Who runs it?",
      "a": "The Kenya Wildlife Service."
    },
    {
      "q": "Can I camp there?",
      "a": "Yes, there are campsites inside the sanctuary."
    },
    {
      "q": "How long do I need?",
      "a": "Two to three hours, or a whole day with a picnic."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1737748932065-72ad714316b2?q=80&w=1600&auto=format&fit=crop",
      "alt": "A sailboat on Lake Victoria at Kisumu, Kenya",
      "kicker": "Lake Victoria",
      "title": "A lakeshore walk with a view"
    },
    {
      "src": "https://images.unsplash.com/photo-1751568928692-29cd75fe607f?q=80&w=1600&auto=format&fit=crop",
      "alt": "A boat sailing into the sunset at Dunga Beach, Kisumu",
      "kicker": "Sunset",
      "title": "Watch the sun go down over the lake"
    }
  ],
  "related": [
    {
      "href": "/guides/kenya/kisumu",
      "label": "Kisumu Travel Guide",
      "text": "The lakeside city and its surroundings."
    },
    {
      "href": "/guides/kenya/kisumu/hippo-point-dunga",
      "label": "Hippo Point and Dunga",
      "text": "Sunsets, fishing boats and a wetland boardwalk."
    },
    {
      "href": "/guides/kenya/kisumu/kit-mikayi",
      "label": "Kit Mikayi",
      "text": "The sacred balancing rocks of the Luo."
    },
    {
      "href": "/guides/kenya/kisumu/ndere-island-national-park",
      "label": "Ndere Island National Park",
      "text": "A quiet island for birds and monkeys."
    }
  ],
  "links": []
}

export default function Page() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="relative isolate flex min-h-[85vh] items-end overflow-hidden bg-green-950 text-white">
        {d.heroImage && (
          <img
            src={d.heroImage}
            alt={d.heroAlt}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-950/60 via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-28 sm:pb-20">
          <div className="max-w-4xl">
            <Link
              href="/guides/kenya/kisumu"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Kisumu Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Kisumu Destination Guide
            </p>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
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
                See Trips & Stays
              </a>
              <a
                href="#faq"
                className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 font-semibold backdrop-blur hover:bg-white/20"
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

        {/* Trips and stays (moved up) */}
        <div id="trips-stays" className="mb-14 scroll-mt-6">
          <GuideTripCta country="Kenya" links={d.links} />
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
              href="/guides/kenya/kisumu"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Kisumu Travel Guide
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
            href="/guides/kenya/kisumu"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Kisumu Travel Guide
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
