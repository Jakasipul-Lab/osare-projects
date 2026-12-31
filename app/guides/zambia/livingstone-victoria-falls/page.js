import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Livingstone & Victoria Falls Zambia: Devil\u2019s Pool and Knife-Edge Bridge Guide | OSARE",
  description: "Visit Victoria Falls from Zambia: Livingstone, Devil\u2019s Pool, Livingstone Island, the Knife-Edge Bridge, best time, KAZA Univisa and how to get there.",
  path: '/guides/zambia/livingstone-victoria-falls',
})

const d = {
  "name": "Livingstone and Victoria Falls",
  "shortName": "Livingstone",
  "intro": "Livingstone is the Zambian gateway to Victoria Falls, called Mosi-oa-Tunya, “the smoke that thunders”. On this side you can walk to the Knife-Edge Bridge, swim in Devil’s Pool at the lip of the falls in the low-water months, and enjoy the Zambezi by boat, raft or helicopter.",
  "heroImage": "https://images.unsplash.com/photo-1666732566977-8805c13a6ce2?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Victoria Falls from the Zambian side",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Livingstone, southern Zambia, on the Zambezi"
    },
    {
      "icon": "💦",
      "title": "Falls",
      "value": "Shared with Zimbabwe: 108 m high and 1,708 m wide"
    },
    {
      "icon": "🌉",
      "title": "Knife-Edge Bridge",
      "value": "A footbridge facing the Eastern Cataract and the gorge"
    },
    {
      "icon": "🏊",
      "title": "Devil’s Pool",
      "value": "Usually open from about mid-August to mid-January, depending on water levels"
    },
    {
      "icon": "🏝️",
      "title": "Livingstone Island",
      "value": "Visited on a tour, from about late June to early March"
    },
    {
      "icon": "🛂",
      "title": "KAZA Univisa",
      "value": "US$50, valid 30 days, covers Zambia and Zimbabwe"
    },
    {
      "icon": "✈️",
      "title": "Airport",
      "value": "Livingstone, close to the falls"
    },
    {
      "icon": "☀️",
      "title": "Clearest views",
      "value": "Late dry season"
    }
  ],
  "why": [
    "Livingstone is Zambia’s adventure town and the best base for the Zambian side of the falls. The falls are only a short drive from town, and the Victoria Falls Bridge links you to Zimbabwe within minutes.",
    "The Zambian side offers what the other side does not. The Knife-Edge Bridge brings you close to the Eastern Cataract, and in the low-water months a guided swim from Livingstone Island takes you to Devil’s Pool, a natural rock pool on the very edge of the drop.",
    "The town also has the Zambezi above and below the falls, so cruises, rafting, scenic flights and day trips to Chobe in Botswana are all easy to add."
  ],
  "activitiesIntro": "Allow one day for the falls, and one or two more for activities.",
  "activities": [
    {
      "icon": "🌉",
      "title": "Knife-Edge Bridge",
      "text": "Cross the footbridge for close views of the Eastern Cataract. Expect to get wet when the flow is high.",
      "color": "blue"
    },
    {
      "icon": "🏊",
      "title": "Devil’s Pool",
      "text": "Swim to a natural pool on the lip of the falls with a licensed guide, when water levels allow.",
      "color": "amber"
    },
    {
      "icon": "🏝️",
      "title": "Livingstone Island",
      "text": "Take a guided trip to the island on the rim of the falls.",
      "color": "green"
    },
    {
      "icon": "🌅",
      "title": "Zambezi cruise",
      "text": "Cruise above the falls at sunset and look for hippos and elephants.",
      "color": "green"
    },
    {
      "icon": "🚣",
      "title": "White-water rafting",
      "text": "Raft the rapids below the falls in the low-water months.",
      "color": "blue"
    },
    {
      "icon": "🚁",
      "title": "Scenic flight",
      "text": "See the falls and gorge from the air.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1666732566977-8805c13a6ce2?q=80&w=800&auto=format&fit=crop",
      "alt": "Victoria Falls",
      "caption": "Victoria Falls from Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1788177823884-1905105f5572?q=80&w=800&auto=format&fit=crop",
      "alt": "Victoria Falls at low sun with water pouring over a rocky edge",
      "caption": "The falls at low sun"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "The falls, the gorge and the river.",
  "highlights": [
    {
      "icon": "💦",
      "title": "Eastern Cataract",
      "text": "Seen from the Knife-Edge Bridge."
    },
    {
      "icon": "🌈",
      "title": "Rainbows",
      "text": "Often seen in the spray, even moonbows at night."
    },
    {
      "icon": "🏊",
      "title": "Devil’s Pool",
      "text": "A natural pool on the edge of the falls."
    },
    {
      "icon": "🌉",
      "title": "Victoria Falls Bridge",
      "text": "The historic bridge to Zimbabwe."
    },
    {
      "icon": "🌳",
      "title": "Rainforest",
      "text": "A green forest in the spray."
    },
    {
      "icon": "🐘",
      "title": "Zambezi wildlife",
      "text": "Hippos, crocodiles and elephants along the river."
    }
  ],
  "seasonsIntro": "Water levels decide what you can do.",
  "seasons": [
    {
      "months": "February to May",
      "title": "High water",
      "text": "The falls are at their fullest, with heavy spray on the Knife-Edge Bridge. Devil’s Pool is closed."
    },
    {
      "months": "June to August",
      "title": "Falling water",
      "text": "Good flow and clearer views. Livingstone Island trips start from about late June."
    },
    {
      "months": "Mid-August to mid-January",
      "title": "Devil’s Pool season",
      "text": "Usually the time when the pool is open, depending on the Zambezi water level."
    },
    {
      "months": "September to November",
      "title": "Low water",
      "text": "Clearer views of the cliffs and the best rafting."
    }
  ],
  "gettingIntro": "Livingstone is a short drive from the falls.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Livingstone Airport has flights from Lusaka and regional hubs, and Victoria Falls Airport in Zimbabwe is also near."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "The KAZA Univisa costs US$50 and can be bought at Livingstone Airport, Lusaka Airport, the Victoria Falls border post and Kazungula, depending on eligibility."
    },
    {
      "icon": "🌉",
      "title": "To Zimbabwe",
      "text": "Cross the Victoria Falls Bridge for the Zimbabwe side. Many visitors see both sides."
    },
    {
      "icon": "🧭",
      "title": "Tours",
      "text": "Devil’s Pool is reached only on a guided Livingstone Island tour, so book early."
    }
  ],
  "itineraries": [
    {
      "title": "Falls in a Day",
      "sub": "1 day",
      "days": [
        "Knife-Edge Bridge in the morning, lunch in town and a sunset cruise."
      ]
    },
    {
      "title": "Falls and Adventure",
      "sub": "3 days",
      "days": [
        "The falls and the bridge.",
        "Devil’s Pool or rafting.",
        "Day trip to Chobe or the Zimbabwe side."
      ]
    },
    {
      "title": "Both Sides of the Falls",
      "sub": "4 days",
      "days": [
        "Zambian side of the falls.",
        "Livingstone Island and Devil’s Pool.",
        "Cross to Zimbabwe for the wide views.",
        "Safari day trip."
      ]
    }
  ],
  "stayIntro": "Lodges sit on the river above the falls, with hotels and guesthouses in town.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Riverside lodges",
      "text": "Lodges on the Zambezi above the falls."
    },
    {
      "icon": "🌿",
      "title": "Safari lodges",
      "text": "Lodges in Mosi-oa-Tunya National Park."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Good-value rooms in Livingstone."
    }
  ],
  "prep": [
    "Bring a waterproof jacket in the high-water months.",
    "Wear shoes with grip for wet paths.",
    "Use a dry bag for cameras and phones.",
    "Bring a swimsuit and towel for Devil’s Pool.",
    "Book Livingstone Island early.",
    "Carry some US dollars in cash."
  ],
  "faqs": [
    {
      "q": "When can I swim in Devil’s Pool?",
      "a": "Usually from about mid-August to mid-January, depending on the Zambezi water level."
    },
    {
      "q": "How do I reach Devil’s Pool?",
      "a": "Only on a guided Livingstone Island tour from the Zambian side."
    },
    {
      "q": "What is the Knife-Edge Bridge?",
      "a": "A narrow footbridge on the Zambian side with close views of the Eastern Cataract. You usually get wet when water is high."
    },
    {
      "q": "Which side of the falls is better?",
      "a": "Zimbabwe has the wide views, and Zambia has Devil’s Pool and the Knife-Edge Bridge. Many visitors see both."
    },
    {
      "q": "Do I need two visas?",
      "a": "The KAZA Univisa covers both Zambia and Zimbabwe for US$50 if you are eligible."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/zambia",
      "label": "Zambia Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/zambia/south-luangwa-national-park",
      "label": "South Luangwa",
      "text": "The home of the walking safari."
    },
    {
      "href": "/guides/zambia/lower-zambezi-national-park",
      "label": "Lower Zambezi",
      "text": "Canoe safaris opposite Mana Pools."
    },
    {
      "href": "/guides/zambia/kafue-national-park",
      "label": "Kafue National Park",
      "text": "Zambia’s largest park and the Busanga Plains."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1666732566977-8805c13a6ce2?q=80&w=1600&auto=format&fit=crop",
      "alt": "Victoria Falls from the Zambian side",
      "caption": "Livingstone and Victoria Falls"
    },
    {
      "src": "https://images.unsplash.com/photo-1788177823884-1905105f5572?q=80&w=1600&auto=format&fit=crop",
      "alt": "Victoria Falls at low sun with water pouring over a rocky edge",
      "caption": "The falls at low sun"
    },
    {
      "src": "https://images.unsplash.com/photo-1759157199071-cf1b46c8ee29?q=80&w=1600&auto=format&fit=crop",
      "alt": "A bridge spans a misty gorge with a river below",
      "caption": "The gorge and the bridge"
    },
    {
      "src": "https://images.unsplash.com/photo-1759159160904-fa07d10c82a8?q=80&w=1600&auto=format&fit=crop",
      "alt": "A powerful waterfall cascading down a rocky cliff face",
      "caption": "The cliff face at Victoria Falls"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1666732566977-8805c13a6ce2?q=80&w=900&auto=format&fit=crop",
      "alt": "Victoria Falls",
      "caption": "Victoria Falls from Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1788177823884-1905105f5572?q=80&w=900&auto=format&fit=crop",
      "alt": "Victoria Falls at low sun with water pouring over a rocky edge",
      "caption": "The falls at low sun"
    },
    {
      "src": "https://images.unsplash.com/photo-1759157199071-cf1b46c8ee29?q=80&w=900&auto=format&fit=crop",
      "alt": "A bridge spans a misty gorge with a river below",
      "caption": "The gorge and the bridge"
    },
    {
      "src": "https://images.unsplash.com/photo-1759159160904-fa07d10c82a8?q=80&w=900&auto=format&fit=crop",
      "alt": "A powerful waterfall cascading down a rocky cliff face",
      "caption": "The cliff face at Victoria Falls"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1759157199071-cf1b46c8ee29?q=80&w=1600&auto=format&fit=crop",
      "alt": "A bridge spans a misty gorge with a river below",
      "kicker": "Livingstone",
      "title": "The gorge and the bridge"
    },
    {
      "src": "https://images.unsplash.com/photo-1759159160904-fa07d10c82a8?q=80&w=1600&auto=format&fit=crop",
      "alt": "A powerful waterfall cascading down a rocky cliff face",
      "kicker": "Livingstone",
      "title": "The cliff face at Victoria Falls"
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
              href="/guides/zambia"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Zambia Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Zambia Destination Guide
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
          <GuideTripCta country="Zambia" links={d.links} />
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
              href="/guides/zambia"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Zambia Travel Guide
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
            href="/guides/zambia"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Zambia Travel Guide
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
