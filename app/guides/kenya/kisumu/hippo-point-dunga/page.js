import Link from 'next/link'
import GuideTripCta from '../../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Hippo Point and Dunga Kisumu: Sunsets & Fishing Village Guide | OSARE",
  description: "Visit Hippo Point and Dunga Beach in Kisumu: Lake Victoria sunsets, fishing boats, the wetland boardwalk and how to plan your visit.",
  path: '/guides/kenya/kisumu/hippo-point-dunga',
})

const d = {
  "name": "Hippo Point and Dunga",
  "shortName": "Hippo Point and Dunga",
  "intro": "Hippo Point and Dunga sit on the Lake Victoria shore beside Kisumu. Hippo Point is the popular place for a sunset over the lake, and Dunga is a working fishing village with painted boats, a wetland boardwalk and fresh fish.",
  "heroImage": "https://images.unsplash.com/photo-1751568928692-29cd75fe607f?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A boat sailing into the sunset at Dunga Beach, Kisumu",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Lake Victoria shore, Kisumu"
    },
    {
      "icon": "🌅",
      "title": "Best for",
      "value": "Sunsets over the lake"
    },
    {
      "icon": "🎣",
      "title": "Dunga",
      "value": "A fishing village and beach"
    },
    {
      "icon": "🌿",
      "title": "Boardwalk",
      "value": "Dunga wetland swamp boardwalk"
    },
    {
      "icon": "🦛",
      "title": "Hippos",
      "value": "Fewer than the name suggests"
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "value": "A campsite and fishing point at Hippo Point"
    },
    {
      "icon": "🕔",
      "title": "Best time",
      "value": "Late afternoon for sunset"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to September and December to February"
    }
  ],
  "why": [
    "Hippo Point is a lakeside viewing area where people come for the sunset. Despite the name, you will not always see hippos, but the view of the water and the sky is the reason to go.",
    "Dunga Beach is a short drive away and shows daily life on the lake: boats come in with tilapia, Nile perch and small omena fish, and fishermen mend nets on the shore.",
    "Combine the two for a relaxed half day, starting at Dunga in the morning and ending with the sunset."
  ],
  "activitiesIntro": "Plan a half day.",
  "activities": [
    {
      "icon": "🌅",
      "title": "Sunset",
      "text": "Arrive in the late afternoon for the colours.",
      "color": "amber"
    },
    {
      "icon": "⛵",
      "title": "Boat trip",
      "text": "Take a short boat ride on the lake.",
      "color": "blue"
    },
    {
      "icon": "🎣",
      "title": "Fishing boats",
      "text": "See the fleet and the catch at Dunga.",
      "color": "blue"
    },
    {
      "icon": "🚶",
      "title": "Wetland boardwalk",
      "text": "Walk the Dunga papyrus swamp.",
      "color": "green"
    },
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "Look for fish eagles and waterbirds.",
      "color": "green"
    },
    {
      "icon": "🐟",
      "title": "Fresh fish",
      "text": "Eat tilapia by the lake.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1751568928692-29cd75fe607f?q=80&w=800&auto=format&fit=crop",
      "alt": "A boat sailing into the sunset at Dunga Beach, Kisumu",
      "caption": "Sunset at Dunga Beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1751568928236-84a0989ef9e9?q=80&w=800&auto=format&fit=crop",
      "alt": "A bird sitting on a boat at sunset, Dunga Beach, Kisumu",
      "caption": "A bird on a boat, Dunga Beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1751561484224-71ecfb3086d9?q=80&w=800&auto=format&fit=crop",
      "alt": "Fishermen sailing a boat on Lake Victoria at Kisumu, Kenya",
      "caption": "Fishing boat on Lake Victoria"
    },
    {
      "src": "https://images.unsplash.com/photo-1751568928581-874900ec53f0?q=80&w=800&auto=format&fit=crop",
      "alt": "A boat floating near fish farm structures at sunset, Dunga Beach, Kisumu",
      "caption": "Fish farms at Dunga Beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1737748932065-72ad714316b2?q=80&w=800&auto=format&fit=crop",
      "alt": "A sailboat on Lake Victoria at Kisumu, Kenya",
      "caption": "Sailing on Lake Victoria"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kit-Mikayi.JPG?width=1200",
      "alt": "Kit Mikayi, a stack of balancing rocks near Kisumu, Kenya",
      "caption": "Kit Mikayi near Kisumu. Photo: Valerius Tygart, CC BY-SA 3.0, via Wikimedia Commons"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Lake views and village life.",
  "highlights": [
    {
      "icon": "🌅",
      "title": "Sunset viewpoint",
      "text": "Hippo Point."
    },
    {
      "icon": "🎣",
      "title": "Fishing fleet",
      "text": "At Dunga Beach."
    },
    {
      "icon": "🌿",
      "title": "Boardwalk",
      "text": "Through the wetland."
    },
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "Sometimes on the lake."
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "text": "Along the shore."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "At the point."
    }
  ],
  "seasonsIntro": "Clear weather gives the best sunsets.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Drier",
      "text": "Clear skies and good light."
    },
    {
      "months": "December to February",
      "title": "Warm and dry",
      "text": "Hot days and strong sunsets."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "Cloudier, with showers."
    }
  ],
  "gettingIntro": "A short drive from the city.",
  "getting": [
    {
      "icon": "🚕",
      "title": "By car",
      "text": "A short taxi or boda boda ride from central Kisumu."
    },
    {
      "icon": "🚶",
      "title": "On foot",
      "text": "Dunga is best seen with a local guide."
    },
    {
      "icon": "⛵",
      "title": "Boats",
      "text": "Short lake trips can be arranged on the spot or through a guide."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most visitors need an electronic travel authorisation (eTA), applied for online before travel. Check the official Kenya eTA website for your nationality."
    }
  ],
  "itineraries": [
    {
      "title": "Sunset Evening",
      "sub": "2 hours",
      "days": [
        "Arrive at Hippo Point before sunset and watch the light fade."
      ]
    },
    {
      "title": "Dunga and Hippo Point",
      "sub": "Half day",
      "days": [
        "Morning at Dunga and the boardwalk.",
        "Afternoon boat trip.",
        "Sunset at Hippo Point."
      ]
    },
    {
      "title": "Lakeside Day",
      "sub": "1 day",
      "days": [
        "Dunga Beach.",
        "Impala Sanctuary.",
        "Hippo Point sunset."
      ]
    }
  ],
  "stayIntro": "Stay in Kisumu city or on the lakeshore.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "Close to restaurants and transport."
    },
    {
      "icon": "🌿",
      "title": "Lakeshore lodges",
      "text": "Near the water."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "At Hippo Point."
    }
  ],
  "prep": [
    "Arrive an hour before sunset.",
    "Bring insect repellent.",
    "Ask before photographing people.",
    "Carry small cash for boats and snacks.",
    "Use a local guide at Dunga.",
    "Wear shoes for the boardwalk."
  ],
  "faqs": [
    {
      "q": "Will I see hippos at Hippo Point?",
      "a": "Not always. The name is better than the sightings, but the sunset is excellent."
    },
    {
      "q": "Is there an entry fee?",
      "a": "Hippo Point is commonly described as free to enter. Check on arrival."
    },
    {
      "q": "What is Dunga known for?",
      "a": "A fishing village on Lake Victoria with a beach and a wetland boardwalk."
    },
    {
      "q": "When is the best time to go?",
      "a": "Late afternoon for the sunset."
    },
    {
      "q": "Can I take a boat trip?",
      "a": "Yes, short lake trips are available."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1751568928581-874900ec53f0?q=80&w=1600&auto=format&fit=crop",
      "alt": "A boat floating near fish farm structures at sunset, Dunga Beach, Kisumu",
      "kicker": "Dunga Beach",
      "title": "Where the day begins on the lake"
    },
    {
      "src": "https://images.unsplash.com/photo-1751561484224-71ecfb3086d9?q=80&w=1600&auto=format&fit=crop",
      "alt": "Fishermen sailing a boat on Lake Victoria at Kisumu, Kenya",
      "kicker": "Lake Victoria",
      "title": "Fishing boats at work"
    }
  ],
  "related": [
    {
      "href": "/guides/kenya/kisumu",
      "label": "Kisumu Travel Guide",
      "text": "The lakeside city and its surroundings."
    },
    {
      "href": "/guides/kenya/kisumu/kisumu-impala-sanctuary",
      "label": "Kisumu Impala Sanctuary",
      "text": "A lakeshore walk with impalas and birds."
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
