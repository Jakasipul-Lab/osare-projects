import Link from 'next/link'
import GuideTripCta from '../../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kit Mikayi Kisumu: Sacred Balancing Rocks Near Lake Victoria | OSARE",
  description: "Visit Kit Mikayi near Kisumu: the stacked boulders sacred to the Luo, the cave, the views over Lake Victoria and how to get there.",
  path: '/guides/kenya/kisumu/kit-mikayi',
})

const d = {
  "name": "Kit Mikayi",
  "shortName": "Kit Mikayi",
  "intro": "Kit Mikayi is a stack of huge balancing boulders west of Kisumu, a sacred place for the Luo community. The name means “stone of the first wife” in Dholuo. Visitors come for the view over the countryside and Lake Victoria, the cave beneath the rocks and the stories around it.",
  "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Kit-Mikayi.JPG?width=1600",
  "heroAlt": "Kit Mikayi, a stack of balancing rocks near Kisumu, Kenya",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "About 29 km west of Kisumu"
    },
    {
      "icon": "🚗",
      "title": "Road",
      "value": "About 1 km from the Kisumu–Bondo road"
    },
    {
      "icon": "🏘️",
      "title": "Village",
      "value": "Kangeso"
    },
    {
      "icon": "🪨",
      "title": "What it is",
      "value": "A tor of balanced boulders"
    },
    {
      "icon": "🗣️",
      "title": "Meaning",
      "value": "“Stone of the first wife” in Dholuo"
    },
    {
      "icon": "🙏",
      "title": "Cultural role",
      "value": "A prayer site for the Luo community"
    },
    {
      "icon": "📸",
      "title": "Best for",
      "value": "Views and photography"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to September and December to February"
    }
  ],
  "why": [
    "Kit Mikayi is one of the most distinctive landmarks in western Kenya. Large boulders sit on top of each other in a tall stack, with a cave at the base, and the surrounding countryside is dotted with more rocks.",
    "It is also a living cultural site. Local tradition says it takes its name from a man called Ngeso who loved the rock, and elders have used it as a place of prayer, including during droughts.",
    "The climb is short, and the top gives a wide view over farmland and towards the lake."
  ],
  "activitiesIntro": "Plan about two hours, including the drive.",
  "activities": [
    {
      "icon": "🚶",
      "title": "Walk around the rocks",
      "text": "Explore the cave and the base.",
      "color": "green"
    },
    {
      "icon": "📸",
      "title": "Photography",
      "text": "Photograph the stacked boulders.",
      "color": "amber"
    },
    {
      "icon": "🗣️",
      "title": "Local stories",
      "text": "Hear the history from a local guide.",
      "color": "blue"
    },
    {
      "icon": "⛰️",
      "title": "Viewpoint",
      "text": "Look over the countryside and the lake.",
      "color": "green"
    },
    {
      "icon": "🧗",
      "title": "Rock climbing",
      "text": "Some rock faces nearby are used by climbers.",
      "color": "amber"
    },
    {
      "icon": "🧺",
      "title": "Picnic",
      "text": "Pack a lunch in the area.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kit-Mikayi.JPG?width=1200",
      "alt": "Kit Mikayi, a stack of balancing rocks near Kisumu, Kenya",
      "caption": "Kit Mikayi near Kisumu. Photo: Valerius Tygart, CC BY-SA 3.0, via Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1751561484224-71ecfb3086d9?q=80&w=800&auto=format&fit=crop",
      "alt": "Fishermen sailing a boat on Lake Victoria near Kisumu, Kenya",
      "caption": "Lake Victoria near Kisumu"
    },
    {
      "src": "https://images.unsplash.com/photo-1737748932065-72ad714316b2?q=80&w=800&auto=format&fit=crop",
      "alt": "A sailboat on Lake Victoria at Kisumu, Kenya",
      "caption": "Sailing on Lake Victoria"
    },
    {
      "src": "https://images.unsplash.com/photo-1751568928692-29cd75fe607f?q=80&w=800&auto=format&fit=crop",
      "alt": "A boat sailing into the sunset at Dunga Beach, Kisumu",
      "caption": "Sunset at Dunga Beach"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Rocks, views and local stories.",
  "highlights": [
    {
      "icon": "🪨",
      "title": "Balancing boulders",
      "text": "Stacked high above the village."
    },
    {
      "icon": "🕳️",
      "title": "The cave",
      "text": "At the base of the rocks."
    },
    {
      "icon": "⛰️",
      "title": "The view",
      "text": "Over farmland and the lake."
    },
    {
      "icon": "🗣️",
      "title": "The legend",
      "text": "Of Ngeso and the first wife."
    },
    {
      "icon": "🙏",
      "title": "Prayer site",
      "text": "Used by the community."
    },
    {
      "icon": "🌳",
      "title": "Fig trees",
      "text": "Around the rocks."
    }
  ],
  "seasonsIntro": "Dry weather makes the rocks safer to walk.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Drier",
      "text": "Best for the walk."
    },
    {
      "months": "December to February",
      "title": "Warm and dry",
      "text": "Good views."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "Slippery rocks."
    }
  ],
  "gettingIntro": "Drive west from Kisumu.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By car",
      "text": "About 29 km west of Kisumu, around 40 minutes, then a short walk from the Kisumu–Bondo road."
    },
    {
      "icon": "🚕",
      "title": "Taxi",
      "text": "Hire a taxi or arrange a half-day trip."
    },
    {
      "icon": "🗣️",
      "title": "Local guides",
      "text": "Local guides share the history. Ask about any small community fee."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most visitors need an electronic travel authorisation (eTA), applied for online before travel. Check the official Kenya eTA website for your nationality."
    }
  ],
  "itineraries": [
    {
      "title": "Kit Mikayi Trip",
      "sub": "Half day",
      "days": [
        "Drive from Kisumu, walk the rocks, return."
      ]
    },
    {
      "title": "Rocks and Lake",
      "sub": "1 day",
      "days": [
        "Kit Mikayi in the morning.",
        "Impala Sanctuary and Hippo Point sunset."
      ]
    },
    {
      "title": "Culture Day",
      "sub": "1 day",
      "days": [
        "Kit Mikayi.",
        "Kisumu Museum.",
        "Dunga village."
      ]
    }
  ],
  "stayIntro": "Base yourself in Kisumu.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "In Kisumu."
    },
    {
      "icon": "🌿",
      "title": "Lakeshore lodges",
      "text": "Near the sanctuary."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Simple local stays."
    }
  ],
  "prep": [
    "Wear shoes with grip for the rocks.",
    "Respect the site, since it is a sacred place.",
    "Ask before photographing people.",
    "Bring water and sun protection.",
    "Go with a local guide.",
    "Avoid climbing in wet weather."
  ],
  "faqs": [
    {
      "q": "What does Kit Mikayi mean?",
      "a": "“Stone of the first wife” in Dholuo."
    },
    {
      "q": "Where is it?",
      "a": "About 29 km west of Kisumu, near the Kisumu–Bondo road."
    },
    {
      "q": "Is it a sacred site?",
      "a": "Yes, it has been used as a prayer site by the Luo community."
    },
    {
      "q": "How long do I need?",
      "a": "About two hours including the drive."
    },
    {
      "q": "Can I climb it?",
      "a": "Visitors walk around and up the rocks, but go with a local guide and avoid wet weather."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "bands": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kit-Mikayi.JPG?width=1600",
      "alt": "Kit Mikayi, a stack of balancing rocks near Kisumu, Kenya",
      "kicker": "Kit Mikayi",
      "title": "Stone of the first wife"
    },
    {
      "src": "https://images.unsplash.com/photo-1737748932065-72ad714316b2?q=80&w=1600&auto=format&fit=crop",
      "alt": "A sailboat on Lake Victoria at Kisumu, Kenya",
      "kicker": "Beyond the rocks",
      "title": "Lake Victoria is never far away"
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
      "href": "/guides/kenya/kisumu/kisumu-impala-sanctuary",
      "label": "Kisumu Impala Sanctuary",
      "text": "A lakeshore walk with impalas and birds."
    },
    {
      "href": "/guides/kenya/kisumu/kakamega-forest",
      "label": "Kakamega Forest",
      "text": "Kenya’s only tropical rainforest."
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
