import Link from 'next/link'
import GuideTripCta from '../../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kakamega Forest Kenya: Rainforest, Birds & Monkeys Near Kisumu | OSARE",
  description: "Visit Kakamega Forest in western Kenya: the only tropical rainforest in the country, with turacos, hornbills, monkeys and butterflies, near Kisumu.",
  path: '/guides/kenya/kisumu/kakamega-forest',
})

const d = {
  "name": "Kakamega Forest",
  "shortName": "Kakamega Forest",
  "intro": "Kakamega Forest is Kenya’s only tropical rainforest and the last remnant of the great Guineo-Congolian forest that once stretched across Central Africa. It lies north of Kisumu and is a rich place for birds, monkeys and butterflies.",
  "heroImage": "https://images.unsplash.com/photo-1708515944258-5e21aa75ccca?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Green forest and a trail in Kakamega Forest National Reserve",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Western Kenya, north of Kisumu"
    },
    {
      "icon": "🌳",
      "title": "Type",
      "value": "Tropical rainforest"
    },
    {
      "icon": "⛰️",
      "title": "Altitude",
      "value": "About 1,550 to 1,650 m"
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "value": "About 194 forest bird species"
    },
    {
      "icon": "🐒",
      "title": "Monkeys",
      "value": "Black-and-white colobus and blue monkeys"
    },
    {
      "icon": "🦋",
      "title": "Butterflies",
      "value": "Many forest species"
    },
    {
      "icon": "🥾",
      "title": "Hiking",
      "value": "Lirhanda Hill, about five hours return"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "December to February and June to September"
    }
  ],
  "why": [
    "Kakamega feels different from the rest of Kenya. The forest is tall, wet and green, and it holds species that occur nowhere else in the country.",
    "It is one of the best birding sites in Kenya, with turacos, hornbills and many other forest birds. Monkeys, butterflies, bush babies and pottos live among the trees.",
    "The Isecheno area in the south is the easiest to reach, with marked trails and guides for walks."
  ],
  "activitiesIntro": "Plan a day trip or an overnight stay.",
  "activities": [
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "Search for the great blue turaco and hornbills.",
      "color": "blue"
    },
    {
      "icon": "🥾",
      "title": "Forest walks",
      "text": "Walk with a local guide.",
      "color": "green"
    },
    {
      "icon": "🐒",
      "title": "Monkeys",
      "text": "See colobus and blue monkeys.",
      "color": "green"
    },
    {
      "icon": "⛰️",
      "title": "Lirhanda Hill",
      "text": "A five-hour return hike with views.",
      "color": "amber"
    },
    {
      "icon": "🦋",
      "title": "Butterflies",
      "text": "Look for colourful forest butterflies.",
      "color": "amber"
    },
    {
      "icon": "🌅",
      "title": "Sunrise",
      "text": "See mist over the forest at first light.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1708515944258-5e21aa75ccca?q=80&w=800&auto=format&fit=crop",
      "alt": "Green forest and a trail in Kakamega Forest National Reserve",
      "caption": "A trail in Kakamega Forest"
    },
    {
      "src": "https://images.unsplash.com/photo-1751561484515-547e44766720?q=80&w=800&auto=format&fit=crop",
      "alt": "Forest trees under a blue sky in Kakamega Forest, Kenya",
      "caption": "Kakamega Forest"
    },
    {
      "src": "https://images.unsplash.com/photo-1708674971811-02cbb4dfa51b?q=80&w=800&auto=format&fit=crop",
      "alt": "A group of people walking along a path in Kakamega Forest",
      "caption": "Walking a forest path"
    },
    {
      "src": "https://images.unsplash.com/photo-1708515669146-bfaca6d297ab?q=80&w=800&auto=format&fit=crop",
      "alt": "A group of people riding horses through green forest in Kakamega",
      "caption": "Horse riding in the forest"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A rainforest in western Kenya.",
  "highlights": [
    {
      "icon": "🐦",
      "title": "Turacos and hornbills",
      "text": "Colourful forest birds."
    },
    {
      "icon": "🐒",
      "title": "Colobus monkeys",
      "text": "In the canopy."
    },
    {
      "icon": "🦋",
      "title": "Butterflies",
      "text": "Along the trails."
    },
    {
      "icon": "🌳",
      "title": "Giant trees",
      "text": "Old rainforest trees."
    },
    {
      "icon": "🌅",
      "title": "Misty sunrise",
      "text": "Over the forest."
    },
    {
      "icon": "🪨",
      "title": "Crying Stone",
      "text": "At Ilesi, on the road to Kisumu."
    }
  ],
  "seasonsIntro": "The forest is wet for much of the year, so pack for rain.",
  "seasons": [
    {
      "months": "December to February",
      "title": "Drier",
      "text": "Better trail conditions."
    },
    {
      "months": "June to September",
      "title": "Drier",
      "text": "Good for walks."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "Very wet and muddy."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "Showers are common."
    }
  ],
  "gettingIntro": "North of Kisumu.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Drive north from Kisumu. Allow a day trip or stay overnight."
    },
    {
      "icon": "🧭",
      "title": "Guides",
      "text": "Local guides lead walks and birding trips."
    },
    {
      "icon": "🏨",
      "title": "Stay",
      "text": "Lodges and campsites near the forest."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most visitors need an electronic travel authorisation (eTA), applied for online before travel. Check the official Kenya eTA website for your nationality."
    }
  ],
  "itineraries": [
    {
      "title": "Forest Day Trip",
      "sub": "1 day",
      "days": [
        "Drive from Kisumu, walk with a guide and return."
      ]
    },
    {
      "title": "Forest Overnight",
      "sub": "2 days",
      "days": [
        "Arrive and walk.",
        "Dawn birding and return."
      ]
    },
    {
      "title": "Lake and Forest",
      "sub": "4 days",
      "days": [
        "Kisumu sunset.",
        "Impala Sanctuary and Kit Mikayi.",
        "Kakamega Forest.",
        "Dawn walk and return."
      ]
    }
  ],
  "stayIntro": "Lodges and campsites near the forest.",
  "stay": [
    {
      "icon": "🌿",
      "title": "Forest lodges",
      "text": "Near the reserve."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Basic campsites."
    },
    {
      "icon": "🏨",
      "title": "Kisumu hotels",
      "text": "For a day trip."
    }
  ],
  "prep": [
    "Bring rain gear and waterproof shoes.",
    "Use insect repellent.",
    "Hire a local guide for the best sightings.",
    "Bring binoculars.",
    "Start early for birds.",
    "Confirm entry fees and trails before you go."
  ],
  "faqs": [
    {
      "q": "Why is Kakamega Forest special?",
      "a": "It is Kenya’s only tropical rainforest, a remnant of the ancient Guineo-Congolian forest."
    },
    {
      "q": "What can I see?",
      "a": "Many birds, monkeys, butterflies and forest plants."
    },
    {
      "q": "How far is it from Kisumu?",
      "a": "It is north of Kisumu and can be a day trip or an overnight stay."
    },
    {
      "q": "When is the best time to go?",
      "a": "December to February and June to September are drier."
    },
    {
      "q": "Do I need a guide?",
      "a": "A local guide greatly improves your chances of seeing wildlife."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1751561484515-547e44766720?q=80&w=1600&auto=format&fit=crop",
      "alt": "Forest trees under a blue sky in Kakamega Forest, Kenya",
      "kicker": "Rainforest",
      "title": "Kenya’s last piece of ancient forest"
    },
    {
      "src": "https://images.unsplash.com/photo-1708674971811-02cbb4dfa51b?q=80&w=1600&auto=format&fit=crop",
      "alt": "A group of people walking along a path in Kakamega Forest",
      "kicker": "On foot",
      "title": "Walk the forest trails with a guide"
    }
  ],
  "related": [
    {
      "href": "/guides/kenya/kisumu",
      "label": "Kisumu Travel Guide",
      "text": "The lakeside city and its surroundings."
    },
    {
      "href": "/guides/kenya/kisumu/kit-mikayi",
      "label": "Kit Mikayi",
      "text": "The sacred balancing rocks of the Luo."
    },
    {
      "href": "/guides/kenya/kisumu/kisumu-impala-sanctuary",
      "label": "Kisumu Impala Sanctuary",
      "text": "A lakeshore walk with impalas and birds."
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
