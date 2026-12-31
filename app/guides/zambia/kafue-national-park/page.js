import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kafue National Park Zambia: Busanga Plains, Lions & Safari Guide | OSARE",
  description: "Plan a safari in Kafue National Park, Zambia: the Busanga Plains, lions, cheetahs, best time, camps and how to get there.",
  path: '/guides/zambia/kafue-national-park',
})

const d = {
  "name": "Kafue National Park",
  "shortName": "Kafue",
  "intro": "Kafue is Zambia’s largest and oldest national park, an enormous wilderness of woodland, rivers and floodplain that few visitors reach. The Busanga Plains in the north are famous for lions, red lechwe and golden dawns.",
  "heroImage": "https://images.unsplash.com/photo-1600158362217-37e9db30b17a?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A lion lying in dry grass in Zambia",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Western Zambia, between Lusaka and Livingstone"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "About 22,400 km²"
    },
    {
      "icon": "🦁",
      "title": "Lions",
      "value": "More than 200, in a lion conservation unit with South Luangwa"
    },
    {
      "icon": "🐆",
      "title": "Cheetah",
      "value": "Zambia’s largest cheetah population"
    },
    {
      "icon": "🦌",
      "title": "Antelope",
      "value": "21 species, including puku, red lechwe, sable and roan"
    },
    {
      "icon": "🌾",
      "title": "Busanga Plains",
      "value": "A seasonal floodplain in the far north"
    },
    {
      "icon": "✈️",
      "title": "Access",
      "value": "Fly in to camps or drive from Lusaka or Livingstone"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "July to October"
    }
  ],
  "why": [
    "Kafue is on a scale few parks match. It covers about 22,400 km² and sees only a small share of the visitors of the Luangwa or the Lower Zambezi. You can drive for hours without meeting another vehicle.",
    "It has great variety, from woodland and granite hills to rivers and floodplains. Wildlife is more spread out than in other parks, but the range is huge, with 21 species of antelope, lions, leopards and the largest cheetah population in Zambia.",
    "The Busanga Plains in the far north are the highlight in the dry season, when lechwe, lions and elephants gather on the open grassland."
  ],
  "activitiesIntro": "Plan at least three nights, and include the Busanga Plains if you can.",
  "activities": [
    {
      "icon": "🚙",
      "title": "Game drives",
      "text": "Drive woodland tracks and open plains for lions, leopards and antelope.",
      "color": "green"
    },
    {
      "icon": "🌾",
      "title": "Busanga Plains",
      "text": "Explore the floodplain in the dry season for lechwe and lions.",
      "color": "amber"
    },
    {
      "icon": "🛶",
      "title": "River trips",
      "text": "Cruise or canoe the Kafue River and look for hippos.",
      "color": "blue"
    },
    {
      "icon": "🥾",
      "title": "Walking safari",
      "text": "Walk with a guide in selected areas.",
      "color": "green"
    },
    {
      "icon": "🌙",
      "title": "Night drives",
      "text": "Look for nocturnal animals in selected areas.",
      "color": "amber"
    },
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "Look for raptors, waterbirds and woodland species.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1600158362217-37e9db30b17a?q=80&w=800&auto=format&fit=crop",
      "alt": "A lion lying on brown grass",
      "caption": "A lion in Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=800&auto=format&fit=crop",
      "alt": "Elephants drinking water in the savanna",
      "caption": "Elephants in Zambia"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Big skies, big prides and quiet bush.",
  "highlights": [
    {
      "icon": "🦁",
      "title": "Lions",
      "text": "Large prides, especially around Busanga."
    },
    {
      "icon": "🐆",
      "title": "Cheetahs",
      "text": "Zambia’s largest population lives here."
    },
    {
      "icon": "🦌",
      "title": "Red lechwe",
      "text": "Splashing across the floodplain."
    },
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "Moving through woodland and plains."
    },
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "In the Kafue River."
    },
    {
      "icon": "🌅",
      "title": "Sunrise",
      "text": "Over the Busanga Plains."
    }
  ],
  "seasonsIntro": "Kafue gets better as the dry season goes on.",
  "seasons": [
    {
      "months": "June to November",
      "title": "Camps open",
      "text": "This is when the best camps are open, and game viewing improves as the season goes on."
    },
    {
      "months": "August to October",
      "title": "Best viewing",
      "text": "The peak for wildlife, especially around Busanga."
    },
    {
      "months": "November to April",
      "title": "Wet season",
      "text": "Roads and plains flood, and many camps are closed."
    }
  ],
  "gettingIntro": "Kafue is reachable by road or by light aircraft.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "About an hour by light aircraft from Lusaka to camps in the park."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Drives from Lusaka or Livingstone are long. Roads in the north are rough."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "Camps arrange transfers, guides and fees."
    },
    {
      "icon": "🏞️",
      "title": "Season",
      "text": "Many camps close in the wet season."
    }
  ],
  "itineraries": [
    {
      "title": "Kafue Taster",
      "sub": "3 days",
      "days": [
        "Fly to Kafue and take an afternoon drive.",
        "Full-day game drive.",
        "Morning drive and fly out."
      ]
    },
    {
      "title": "Busanga Safari",
      "sub": "5 days",
      "days": [
        "Arrive.",
        "Game drives.",
        "Busanga Plains.",
        "Busanga Plains.",
        "Depart."
      ]
    },
    {
      "title": "Falls and Kafue",
      "sub": "7 days",
      "days": [
        "Arrive in Livingstone.",
        "Victoria Falls.",
        "Drive or fly to Kafue.",
        "Game drives.",
        "Busanga Plains.",
        "Game drives.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Camps are small and spread across the park.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Tented camps",
      "text": "Small camps with expert guides."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Riverside lodges in the south."
    },
    {
      "icon": "🌿",
      "title": "Bush camps",
      "text": "Remote camps on the Busanga Plains."
    }
  ],
  "prep": [
    "Bring binoculars and a zoom lens.",
    "Wear neutral colours.",
    "Pack light for small aircraft.",
    "Ask your doctor about malaria prevention.",
    "Plan fuel and supplies if driving.",
    "Book early for July to October."
  ],
  "faqs": [
    {
      "q": "How big is Kafue?",
      "a": "About 22,400 km², Zambia’s largest national park."
    },
    {
      "q": "What is special about Kafue?",
      "a": "Its size, its quiet and its variety of wildlife, including lions and cheetahs."
    },
    {
      "q": "What are the Busanga Plains?",
      "a": "A seasonal floodplain in the north that is the highlight of the dry season."
    },
    {
      "q": "When is the best time to go?",
      "a": "July to October, when the best camps are open."
    },
    {
      "q": "How do I get there?",
      "a": "By light aircraft from Lusaka or a long drive from Lusaka or Livingstone."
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
      "href": "/guides/zambia/livingstone-victoria-falls",
      "label": "Livingstone and Victoria Falls",
      "text": "Devil’s Pool, the Knife-Edge Bridge and the Zambezi."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1600158362217-37e9db30b17a?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lion lying in dry grass in Zambia",
      "caption": "Kafue National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=1600&auto=format&fit=crop",
      "alt": "Elephants drinking water in the savanna",
      "caption": "Elephants in Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1746774413225-d9c79c0735fa?q=80&w=1600&auto=format&fit=crop",
      "alt": "Zebras grazing in a grassy field",
      "caption": "Plains game in Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A giraffe eating leaves",
      "caption": "A giraffe in Zambia"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1600158362217-37e9db30b17a?q=80&w=900&auto=format&fit=crop",
      "alt": "A lion lying on brown grass",
      "caption": "A lion in Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=900&auto=format&fit=crop",
      "alt": "Elephants drinking water in the savanna",
      "caption": "Elephants in Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1746774413225-d9c79c0735fa?q=80&w=900&auto=format&fit=crop",
      "alt": "Zebras grazing in a grassy field",
      "caption": "Plains game in Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=900&auto=format&fit=crop",
      "alt": "A giraffe eating leaves",
      "caption": "A giraffe in Zambia"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1746774413225-d9c79c0735fa?q=80&w=1600&auto=format&fit=crop",
      "alt": "Zebras grazing in a grassy field",
      "kicker": "Kafue",
      "title": "Plains game in Zambia"
    },
    {
      "src": "https://images.unsplash.com/photo-1746977530458-f494ae819cc3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A giraffe eating leaves",
      "kicker": "Kafue",
      "title": "A giraffe in Zambia"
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
