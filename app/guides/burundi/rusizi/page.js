import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Rusizi National Park Burundi: Hippos, Crocodiles & Birds Near Bujumbura | OSARE",
  description: "Visit Rusizi National Park in Burundi, 15 km from Bujumbura: hippos, Nile crocodiles, sitatunga, waterbirds, how to get there and the best time.",
  path: '/guides/burundi/rusizi',
})

const d = {
  "name": "Rusizi National Park",
  "shortName": "Rusizi",
  "intro": "Rusizi is a small wetland park where the Rusizi River meets Lake Tanganyika, only about 15 km from Bujumbura. It is the easiest wildlife stop in Burundi, with hippos, crocodiles and lots of birds.",
  "heroImage": "https://images.unsplash.com/photo-1680200023508-5289ae3de157?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "An aerial view of a village beside the water in Burundi",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Rusizi River delta, north of Lake Tanganyika"
    },
    {
      "icon": "🚗",
      "title": "From Bujumbura",
      "value": "About 15 km, a short drive"
    },
    {
      "icon": "🦛",
      "title": "Wildlife",
      "value": "Hippos, Nile crocodiles, sitatunga antelope and monkeys"
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "value": "Many waterbirds and wetland species"
    },
    {
      "icon": "🐊",
      "title": "Famous resident",
      "value": "Gustave, a huge Nile crocodile"
    },
    {
      "icon": "🌿",
      "title": "Habitat",
      "value": "Floodplain, reed beds and river channels"
    },
    {
      "icon": "⏱️",
      "title": "Visit time",
      "value": "Half a day"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to September"
    }
  ],
  "why": [
    "Rusizi is a quick, easy add-on to any Bujumbura stay. You can watch hippos in the river within a short drive of your hotel.",
    "The park is best known for Gustave, a giant Nile crocodile that has become famous across the region, and for its hippo grass and reed beds that hide wildlife.",
    "It is also a good birding spot because the wetlands attract resident and migrating waterbirds."
  ],
  "activitiesIntro": "Rusizi is a short wildlife trip rather than a full safari.",
  "activities": [
    {
      "icon": "🦛",
      "title": "Hippo watching",
      "text": "Watch hippos wallow in the river and graze at dusk.",
      "color": "blue"
    },
    {
      "icon": "🐊",
      "title": "Crocodile spotting",
      "text": "Nile crocodiles bask on the banks.",
      "color": "amber"
    },
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "Look for herons, kingfishers and other wetland birds.",
      "color": "green"
    },
    {
      "icon": "🛶",
      "title": "River trips",
      "text": "Some visits include boat time on the river.",
      "color": "blue"
    },
    {
      "icon": "🚶",
      "title": "Guided walks",
      "text": "Short walks on the edge of the wetland with a guide.",
      "color": "green"
    },
    {
      "icon": "📷",
      "title": "Photography",
      "text": "Early morning light on the water is the best time.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1680200023508-5289ae3de157?q=80&w=800&auto=format&fit=crop",
      "alt": "An aerial view of a village beside the water in Burundi",
      "caption": "Wetlands and water in Burundi"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Wetland wildlife close to the city.",
  "highlights": [
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "Common in the river channels."
    },
    {
      "icon": "🐊",
      "title": "Nile crocodiles",
      "text": "Large crocodiles on the banks."
    },
    {
      "icon": "🦌",
      "title": "Sitatunga",
      "text": "A shy aquatic antelope."
    },
    {
      "icon": "🐦",
      "title": "Waterbirds",
      "text": "Herons, storks and kingfishers."
    },
    {
      "icon": "🌾",
      "title": "Reed beds",
      "text": "Tall hippo grass along the water."
    },
    {
      "icon": "🌅",
      "title": "River mouth views",
      "text": "Where the river meets the lake."
    }
  ],
  "seasonsIntro": "Dry months are easier for access and viewing.",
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
  "gettingIntro": "Rusizi is just outside Bujumbura.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By car",
      "text": "About 15 km from the city, around 30 minutes depending on traffic."
    },
    {
      "icon": "🧭",
      "title": "With a guide",
      "text": "Go with a local guide who knows safe areas and where the animals are."
    },
    {
      "icon": "🌅",
      "title": "Timing",
      "text": "Early morning or late afternoon gives the best light and activity."
    },
    {
      "icon": "🏖️",
      "title": "Add-on",
      "text": "Combine with a beach or museum visit the same day."
    }
  ],
  "itineraries": [
    {
      "title": "Rusizi Half Day",
      "sub": "half day",
      "days": [
        "Drive out early, watch hippos and birds, return for lunch."
      ]
    },
    {
      "title": "Wildlife and Lake",
      "sub": "1 day",
      "days": [
        "Morning at Rusizi, afternoon at a Lake Tanganyika beach."
      ]
    },
    {
      "title": "Bujumbura Wildlife Weekend",
      "sub": "3 days",
      "days": [
        "Arrive and relax on the lake.",
        "Rusizi National Park.",
        "Museum and depart."
      ]
    }
  ],
  "stayIntro": "Stay in Bujumbura and visit as a day trip.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Bujumbura hotels",
      "text": "The easiest base for Rusizi."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Smaller guesthouses in the city."
    },
    {
      "icon": "🏖️",
      "title": "Beach resorts",
      "text": "A lake resort works well with a morning at Rusizi."
    }
  ],
  "prep": [
    "Keep a safe distance from hippos and crocodiles.",
    "Wear sun protection and bring water.",
    "Use insect repellent near the wetlands.",
    "Bring binoculars and a camera.",
    "Follow your guide’s instructions near the water.",
    "Do not swim in the river."
  ],
  "faqs": [
    {
      "q": "How far is Rusizi from Bujumbura?",
      "a": "About 15 km from the city."
    },
    {
      "q": "What animals live here?",
      "a": "Hippos, crocodiles, sitatunga antelope, monkeys and many birds."
    },
    {
      "q": "Who is Gustave?",
      "a": "A huge Nile crocodile that is famous in Burundi and beyond."
    },
    {
      "q": "How long should I spend?",
      "a": "Half a day is enough."
    },
    {
      "q": "Is it a big safari park?",
      "a": "No, it is a small wetland park, best as a short add-on."
    },
    {
      "q": "Best time to go?",
      "a": "Early morning or late afternoon, in the dry months."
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
      "href": "/guides/burundi/gitega",
      "label": "Gitega & the Source of the Nile",
      "text": "Royal drummers and the Nile pyramid."
    },
    {
      "href": "/guides/burundi",
      "label": "Burundi Travel Guide",
      "text": "The whole country at a glance."
    }
  ],
  "links": []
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
              href="/guides/burundi"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Burundi Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Burundi Destination Guide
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

        <GuideTripCta country="Burundi" links={d.links} />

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
