import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Victoria Falls Zimbabwe: Guide to the Smoke That Thunders | OSARE",
  description: "Visit Victoria Falls in Zimbabwe: how big the falls are, best time, the Zimbabwe vs Zambia side, KAZA Univisa, activities and how to get there.",
  path: '/guides/zimbabwe/victoria-falls',
})

const d = {
  "name": "Victoria Falls",
  "shortName": "Victoria Falls",
  "intro": "Victoria Falls, called Mosi-oa-Tunya or “the smoke that thunders”, is the largest curtain of falling water on Earth. The Zambezi drops 108 metres into a narrow gorge, with spray that rises high above the rim and can be seen from far away.",
  "heroImage": "https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Victoria Falls at sunrise, Zimbabwe",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "On the Zambezi River, on the border of Zimbabwe and Zambia"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "108 m high and 1,708 m wide"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "World Heritage site since 1989"
    },
    {
      "icon": "👀",
      "title": "Zimbabwe side",
      "value": "Wide views of the main falls and a path along the cliffs"
    },
    {
      "icon": "🏊",
      "title": "Devil’s Pool",
      "value": "On the Zambian side, in the low-water months only"
    },
    {
      "icon": "🛂",
      "title": "KAZA Univisa",
      "value": "US$50, valid 30 days, covers Zimbabwe and Zambia"
    },
    {
      "icon": "💦",
      "title": "Highest water",
      "value": "February to May, with heavy spray"
    },
    {
      "icon": "☀️",
      "title": "Clearest views",
      "value": "September to November"
    }
  ],
  "why": [
    "Victoria Falls is the largest curtain of falling water in the world, based on its combined width of 1,708 metres and height of 108 metres. It is roughly twice the height of Niagara Falls. The falls lie on the border, so you can see them from both countries.",
    "The Zimbabwe side gives the wide views. A path runs along the gorge opposite the falls, with viewpoints that look straight at the main curtain, and the famous bridge over the Zambezi is close by. The Zambian side adds the Knife-Edge views and Devil’s Pool in the low-water months.",
    "The town of Victoria Falls is the adventure centre of southern Africa. You can raft the rapids, cruise the river at sunset, fly over the falls by helicopter or take a day trip to Hwange or Chobe."
  ],
  "activitiesIntro": "Allow a morning for the falls, and add one or two activities.",
  "activities": [
    {
      "icon": "💦",
      "title": "The cliff path",
      "text": "Walk the rainforest path opposite the falls with viewpoints along the gorge.",
      "color": "blue"
    },
    {
      "icon": "🌉",
      "title": "Victoria Falls Bridge",
      "text": "Walk across the historic bridge above the gorge and look down into the Zambezi.",
      "color": "amber"
    },
    {
      "icon": "🌅",
      "title": "Zambezi sunset cruise",
      "text": "Cruise upstream at sunset and watch for hippos and elephants.",
      "color": "green"
    },
    {
      "icon": "🚁",
      "title": "Flight over the falls",
      "text": "See the full length of the falls and the gorge from the air.",
      "color": "blue"
    },
    {
      "icon": "🚣",
      "title": "White-water rafting",
      "text": "Raft the rapids below the falls, best in the low-water months.",
      "color": "amber"
    },
    {
      "icon": "🐘",
      "title": "Day trip to a park",
      "text": "Combine the falls with Zambezi National Park, Hwange or Chobe.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=800&auto=format&fit=crop",
      "alt": "Victoria Falls at sunrise in Zimbabwe",
      "caption": "Victoria Falls at sunrise"
    },
    {
      "src": "https://images.unsplash.com/photo-1759159160904-fa07d10c82a8?q=80&w=800&auto=format&fit=crop",
      "alt": "Powerful waterfall cascading down a rocky cliff face at Victoria Falls",
      "caption": "Water pouring over the cliffs at Victoria Falls"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "The falls, the gorge and the river.",
  "highlights": [
    {
      "icon": "💦",
      "title": "Main Falls",
      "text": "The widest and most powerful section."
    },
    {
      "icon": "🌈",
      "title": "Rainbows",
      "text": "Spray often creates rainbows over the gorge."
    },
    {
      "icon": "🌉",
      "title": "The old bridge",
      "text": "A railway and foot bridge across the Zambezi."
    },
    {
      "icon": "🌳",
      "title": "Rainforest",
      "text": "A green rainforest grows in the spray."
    },
    {
      "icon": "🌅",
      "title": "Zambezi sunsets",
      "text": "Evening light on the river above the falls."
    },
    {
      "icon": "🐊",
      "title": "River wildlife",
      "text": "Hippos, crocodiles and birds along the Zambezi."
    }
  ],
  "seasonsIntro": "Water levels change the experience, so choose by what you want to see.",
  "seasons": [
    {
      "months": "February to May",
      "title": "High water",
      "text": "The falls are at their fullest, with heavy spray. Bring a rain jacket, because the views can be hidden by mist."
    },
    {
      "months": "June to August",
      "title": "Falling water",
      "text": "Good flow with clearer views, and a comfortable climate."
    },
    {
      "months": "September to November",
      "title": "Low water",
      "text": "Clearer photos and a time for Devil’s Pool on the Zambian side and for rafting. Parts of the falls may be much reduced."
    },
    {
      "months": "December to January",
      "title": "Rains return",
      "text": "Water begins to rise again."
    }
  ],
  "gettingIntro": "The town of Victoria Falls is a short walk or ride from the falls.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Victoria Falls International Airport is close to town, and Livingstone Airport in Zambia is also near."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "The KAZA Univisa costs US$50 and covers both Zimbabwe and Zambia. You can buy it at Victoria Falls airport and the Victoria Falls border post. Zimbabwe’s single-entry visa is available on arrival or online."
    },
    {
      "icon": "💵",
      "title": "Entry fee",
      "text": "Park entry is paid at the gate in US dollars. Fees change, so check the current amount and bring cash in case card machines are down."
    },
    {
      "icon": "🌉",
      "title": "To Zambia",
      "text": "The border at Victoria Falls is open 24 hours, and you can cross by bridge for a day trip."
    }
  ],
  "itineraries": [
    {
      "title": "Falls in a Day",
      "sub": "1 day",
      "days": [
        "Morning on the cliff path, lunch in town and a sunset cruise."
      ]
    },
    {
      "title": "Falls and Adventure",
      "sub": "3 days",
      "days": [
        "The falls and the bridge.",
        "Rafting or a helicopter flight.",
        "Day trip to a national park."
      ]
    },
    {
      "title": "Two Sides of the Falls",
      "sub": "4 days",
      "days": [
        "Zimbabwe side of the falls.",
        "Zambezi cruise and adventure.",
        "Cross to Zambia for the other views.",
        "Safari day trip."
      ]
    }
  ],
  "stayIntro": "Victoria Falls has hotels and lodges for every budget.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Historic hotels",
      "text": "Classic hotels near the falls."
    },
    {
      "icon": "🌿",
      "title": "Lodges",
      "text": "Lodges and camps along the Zambezi."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Good-value rooms in town."
    }
  ],
  "prep": [
    "Bring a waterproof jacket in the wet season.",
    "Wear shoes with grip, because paths are wet.",
    "Bring a dry bag for your camera.",
    "Carry US dollars in cash.",
    "Book Devil’s Pool and adventure activities early.",
    "Take sun protection and water."
  ],
  "faqs": [
    {
      "q": "How big is Victoria Falls?",
      "a": "108 metres high and 1,708 metres wide, the largest curtain of falling water in the world."
    },
    {
      "q": "Which side is better, Zimbabwe or Zambia?",
      "a": "Zimbabwe gives the wider views of the main falls all year, while Zambia has Devil’s Pool and the Knife-Edge views. Many visitors see both."
    },
    {
      "q": "When can I swim in Devil’s Pool?",
      "a": "Only in the low-water months, on the Zambian side with a licensed guide, usually from about September to January."
    },
    {
      "q": "What is the best month to visit?",
      "a": "February to May for the fullest flow, or September to November for clearer views."
    },
    {
      "q": "Do I need two visas?",
      "a": "The KAZA Univisa covers both Zimbabwe and Zambia for US$50."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on access and fees before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/zimbabwe",
      "label": "Zimbabwe Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/zimbabwe/hwange-national-park",
      "label": "Hwange National Park",
      "text": "Zimbabwe’s largest park and its great elephant herds."
    },
    {
      "href": "/guides/zimbabwe/mana-pools-national-park",
      "label": "Mana Pools",
      "text": "Walking safaris and canoeing on the Zambezi."
    },
    {
      "href": "/guides/zimbabwe/matobo-hills",
      "label": "Matobo Hills",
      "text": "Granite hills, rock art and rhino tracking."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=1600&auto=format&fit=crop",
      "alt": "Victoria Falls at sunrise, Zimbabwe",
      "caption": "Victoria Falls"
    },
    {
      "src": "https://images.unsplash.com/photo-1759159160904-fa07d10c82a8?q=80&w=1600&auto=format&fit=crop",
      "alt": "Powerful waterfall cascading down a rocky cliff face at Victoria Falls",
      "caption": "Water pouring over the cliffs at Victoria Falls"
    },
    {
      "src": "https://images.unsplash.com/photo-1674573606969-0b0403e6fce1?q=80&w=1600&auto=format&fit=crop",
      "alt": "Victoria Falls seen from a distance",
      "caption": "A view of Victoria Falls from a distance"
    },
    {
      "src": "https://images.unsplash.com/photo-1634179412263-19d96377c1a2?q=80&w=1600&auto=format&fit=crop",
      "alt": "The bridge over the river with the falls below at Victoria Falls",
      "caption": "The bridge over the Zambezi below the falls"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=900&auto=format&fit=crop",
      "alt": "Victoria Falls at sunrise in Zimbabwe",
      "caption": "Victoria Falls at sunrise"
    },
    {
      "src": "https://images.unsplash.com/photo-1759159160904-fa07d10c82a8?q=80&w=900&auto=format&fit=crop",
      "alt": "Powerful waterfall cascading down a rocky cliff face at Victoria Falls",
      "caption": "Water pouring over the cliffs at Victoria Falls"
    },
    {
      "src": "https://images.unsplash.com/photo-1674573606969-0b0403e6fce1?q=80&w=900&auto=format&fit=crop",
      "alt": "Victoria Falls seen from a distance",
      "caption": "A view of Victoria Falls from a distance"
    },
    {
      "src": "https://images.unsplash.com/photo-1634179412263-19d96377c1a2?q=80&w=900&auto=format&fit=crop",
      "alt": "The bridge over the river with the falls below at Victoria Falls",
      "caption": "The bridge over the Zambezi below the falls"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1674573606969-0b0403e6fce1?q=80&w=1600&auto=format&fit=crop",
      "alt": "Victoria Falls seen from a distance",
      "kicker": "Victoria Falls",
      "title": "A view of Victoria Falls from a distance"
    },
    {
      "src": "https://images.unsplash.com/photo-1634179412263-19d96377c1a2?q=80&w=1600&auto=format&fit=crop",
      "alt": "The bridge over the river with the falls below at Victoria Falls",
      "kicker": "Victoria Falls",
      "title": "The bridge over the Zambezi below the falls"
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
              href="/guides/zimbabwe"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Zimbabwe Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Zimbabwe Destination Guide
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
          <GuideTripCta country="Zimbabwe" links={d.links} />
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
              href="/guides/zimbabwe"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Zimbabwe Travel Guide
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
            href="/guides/zimbabwe"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Zimbabwe Travel Guide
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
