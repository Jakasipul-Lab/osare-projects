import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Mount Mulanje Malawi: Hiking, Sapitwa Peak & Mountain Huts Guide | OSARE",
  description: "Hike Mount Mulanje in Malawi: Sapitwa Peak at 3,002 m, mountain huts, rock pools, best time and how to get there from Blantyre.",
  path: '/guides/malawi/mount-mulanje',
})

const d = {
  "name": "Mount Mulanje",
  "shortName": "Mulanje",
  "intro": "Mount Mulanje is a huge granite massif that rises sharply from the tea plains of southern Malawi. Sapitwa Peak at 3,002 metres is the highest point in Malawi and in south-central Africa, and the massif has forests, waterfalls, rock pools and a network of mountain huts.",
  "heroImage": "https://images.unsplash.com/photo-1632264441136-353ed2e904ca?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A mountain range at sunset in Malawi",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Southern Malawi, about 65 km east of Blantyre"
    },
    {
      "icon": "⛰️",
      "title": "Sapitwa Peak",
      "value": "3,002 m, the highest point in Malawi"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Mount Mulanje Cultural Landscape, listed in 2025"
    },
    {
      "icon": "📏",
      "title": "Reserve",
      "value": "About 563 km²"
    },
    {
      "icon": "🏠",
      "title": "Huts",
      "value": "Mountain huts maintained by the Malawi Mountain Club and Forestry Department"
    },
    {
      "icon": "🥾",
      "title": "Hiking",
      "value": "Several routes, from day hikes to multi-day treks"
    },
    {
      "icon": "🍵",
      "title": "Setting",
      "value": "Tea estates around the base"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Mulanje is one of the best hiking destinations in Africa. The granite buttresses rise nearly sheer from the plains, and above them is a plateau of grassland, streams and forest.",
    "Hikers use a network of huts to travel between valleys, rock pools and waterfalls over several days. The climb to Sapitwa is the big challenge and usually takes a full day from the plateau huts.",
    "You can also see the mountain from the tea estates at its foot, and a day hike or a night in a hut gives a good taste of it."
  ],
  "activitiesIntro": "Plan at least two days, and hire a guide and porters.",
  "activities": [
    {
      "icon": "🥾",
      "title": "Plateau hike",
      "text": "Walk between huts, valleys and forest.",
      "color": "green"
    },
    {
      "icon": "🏔️",
      "title": "Sapitwa",
      "text": "Climb the highest peak in Malawi.",
      "color": "amber"
    },
    {
      "icon": "💧",
      "title": "Rock pools",
      "text": "Swim in natural pools.",
      "color": "blue"
    },
    {
      "icon": "🍵",
      "title": "Tea estates",
      "text": "Visit tea plantations at the base.",
      "color": "green"
    },
    {
      "icon": "🦅",
      "title": "Birdwatching",
      "text": "Look for forest birds.",
      "color": "blue"
    },
    {
      "icon": "📷",
      "title": "Photography",
      "text": "Capture cliffs and mist.",
      "color": "amber"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Granite, forest and tea.",
  "highlights": [
    {
      "icon": "⛰️",
      "title": "Sapitwa Peak",
      "text": "The highest point in Malawi."
    },
    {
      "icon": "🌲",
      "title": "Mulanje cedar",
      "text": "The national tree."
    },
    {
      "icon": "💧",
      "title": "Waterfalls",
      "text": "On the plateau and in gorges."
    },
    {
      "icon": "🏠",
      "title": "Huts",
      "text": "Simple mountain huts."
    },
    {
      "icon": "🍵",
      "title": "Tea",
      "text": "Green estates at the base."
    },
    {
      "icon": "☁️",
      "title": "Clouds",
      "text": "Mist on the peaks."
    }
  ],
  "seasonsIntro": "Hike in the dry season. The wet season is not recommended.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "Best for hiking, with clear views and cooler weather."
    },
    {
      "months": "November to April",
      "title": "Wet season",
      "text": "Heavy rain on the plateau and hot climbs. Hiking is not recommended."
    }
  ],
  "gettingIntro": "Mulanje is about an hour from Blantyre.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly to Blantyre."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "About 65 km east of Blantyre."
    },
    {
      "icon": "🧭",
      "title": "Guides",
      "text": "Hire a guide and porters at the base."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most nationalities now need a visa. Many can get one on arrival, and you can also apply online in advance at evisa.gov.mw. Rules changed in 2026, so check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Mulanje Day Hike",
      "sub": "1 day",
      "days": [
        "Hike to a waterfall or viewpoint and return."
      ]
    },
    {
      "title": "Mulanje Hut Trek",
      "sub": "3 days",
      "days": [
        "Climb to the plateau hut.",
        "Walk between valleys and pools.",
        "Descend."
      ]
    },
    {
      "title": "Sapitwa Trek",
      "sub": "4 days",
      "days": [
        "Climb to the plateau.",
        "Hut.",
        "Sapitwa summit.",
        "Descend."
      ]
    }
  ],
  "stayIntro": "Simple huts on the plateau and lodges at the base.",
  "stay": [
    {
      "icon": "🏠",
      "title": "Mountain huts",
      "text": "Basic huts on the plateau."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges near the base."
    },
    {
      "icon": "🌿",
      "title": "Tea estate stays",
      "text": "Guesthouses on estates."
    }
  ],
  "prep": [
    "Hire a local guide and porters.",
    "Bring warm layers and rain gear.",
    "Wear sturdy hiking boots.",
    "Carry food and water purification.",
    "Start early.",
    "Go in the dry season."
  ],
  "faqs": [
    {
      "q": "How high is Mount Mulanje?",
      "a": "Sapitwa Peak is 3,002 m, the highest in Malawi."
    },
    {
      "q": "Is it a UNESCO site?",
      "a": "Yes, the Mulanje Cultural Landscape was listed in 2025."
    },
    {
      "q": "When is the best time to hike?",
      "a": "May to October."
    },
    {
      "q": "Do I need a guide?",
      "a": "A guide and porters are strongly recommended."
    },
    {
      "q": "How far is it from Blantyre?",
      "a": "About 65 km."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/malawi",
      "label": "Malawi Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/malawi/majete-wildlife-reserve",
      "label": "Majete Wildlife Reserve",
      "text": "A Big Five conservation success."
    },
    {
      "href": "/guides/malawi/liwonde-national-park",
      "label": "Liwonde National Park",
      "text": "Boat safaris on the Shire River."
    },
    {
      "href": "/guides/malawi/nyika-national-park",
      "label": "Nyika National Park",
      "text": "A high plateau with leopards and zebras."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1632264441136-353ed2e904ca?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain range at sunset in Malawi",
      "caption": "Mount Mulanje"
    },
    {
      "src": "https://images.unsplash.com/photo-1715948889565-210cf2eb920d?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain range with a valley in the foreground",
      "caption": "Malawi’s highlands"
    },
    {
      "src": "https://images.unsplash.com/photo-1648357847462-688690bac736?q=80&w=1600&auto=format&fit=crop",
      "alt": "A grassy hill with trees",
      "caption": "A grassy hill in Malawi"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1632264441136-353ed2e904ca?q=80&w=900&auto=format&fit=crop",
      "alt": "A mountain range at sunset",
      "caption": "A mountain range in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1715948889565-210cf2eb920d?q=80&w=900&auto=format&fit=crop",
      "alt": "A mountain range with a valley in the foreground",
      "caption": "Malawi’s highlands"
    },
    {
      "src": "https://images.unsplash.com/photo-1648357847462-688690bac736?q=80&w=900&auto=format&fit=crop",
      "alt": "A grassy hill with trees",
      "caption": "A grassy hill in Malawi"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1632264441136-353ed2e904ca?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain range at sunset",
      "kicker": "Mulanje",
      "title": "A mountain range in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1715948889565-210cf2eb920d?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain range with a valley in the foreground",
      "kicker": "Mulanje",
      "title": "Malawi’s highlands"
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
              href="/guides/malawi"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Malawi Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Malawi Destination Guide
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
          <GuideTripCta country="Malawi" links={d.links} />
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
              href="/guides/malawi"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Malawi Travel Guide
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
            href="/guides/malawi"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Malawi Travel Guide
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
