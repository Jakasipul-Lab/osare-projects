import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Etosha National Park Namibia: Waterholes, Rhinos & Self-Drive Guide | OSARE",
  description: "Plan a trip to Etosha National Park, Namibia: floodlit waterholes, black rhinos, elephants, lions, self-drive tips, best time and how to get there.",
  path: '/guides/namibia/etosha-national-park',
})

const d = {
  "name": "Etosha National Park",
  "shortName": "Etosha",
  "intro": "Etosha National Park in northern Namibia takes its name from a huge white salt pan, the “Great White Place”. Wildlife gathers at its many waterholes in the dry season, and some camps have floodlit waterholes where black rhinos, lions and elephants come at night.",
  "heroImage": "https://images.unsplash.com/photo-1589798798923-fd59f00c50d7?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Elephants walking on a road in Etosha",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Northern Namibia"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "About 22,900 km²"
    },
    {
      "icon": "📅",
      "title": "Proclaimed",
      "value": "1907"
    },
    {
      "icon": "⚪",
      "title": "Etosha Pan",
      "value": "A huge salt pan, once a lake"
    },
    {
      "icon": "🦏",
      "title": "Rhinos",
      "value": "A stronghold of black rhino, with white rhino reintroduced"
    },
    {
      "icon": "🔦",
      "title": "Floodlit waterholes",
      "value": "Okaukuejo and others"
    },
    {
      "icon": "🚗",
      "title": "Self-drive",
      "value": "Many visitors drive themselves on gravel roads"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Etosha is one of the easiest big parks in Africa to watch wildlife. In the dry season animals come to the waterholes to drink, so you can park beside a waterhole and let the animals come to you.",
    "The park is famous for black rhinos, which often appear at the floodlit waterhole at Okaukuejo after dark. You can also see elephants, lions, giraffes, zebras, springbok, wildebeest, gemsbok and black-faced impala.",
    "It is well suited to self-drive trips, with several rest camps inside the park, and it combines well with the Skeleton Coast and Sossusvlei."
  ],
  "activitiesIntro": "Plan at least three nights.",
  "activities": [
    {
      "icon": "🚙",
      "title": "Self-drive",
      "text": "Drive between waterholes at your own pace.",
      "color": "green"
    },
    {
      "icon": "🔦",
      "title": "Night waterhole",
      "text": "Watch the floodlit waterhole at night.",
      "color": "amber"
    },
    {
      "icon": "🧭",
      "title": "Guided drive",
      "text": "Join a guided game drive from a camp.",
      "color": "green"
    },
    {
      "icon": "🦁",
      "title": "Lions",
      "text": "Look for lions near waterholes.",
      "color": "amber"
    },
    {
      "icon": "📷",
      "title": "Photography",
      "text": "Photograph animals against the white pan.",
      "color": "blue"
    },
    {
      "icon": "🐦",
      "title": "Birding",
      "text": "Look for many bird species.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1589798798923-fd59f00c50d7?q=80&w=800&auto=format&fit=crop",
      "alt": "Elephants walking on a road",
      "caption": "Elephants in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1596220025211-df3289d602ac?q=80&w=800&auto=format&fit=crop",
      "alt": "A lion and lioness lying on green grass",
      "caption": "Lions in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1646345098774-acb16125b6f3?q=80&w=800&auto=format&fit=crop",
      "alt": "A herd of giraffe next to a watering hole",
      "caption": "Giraffes at a waterhole"
    },
    {
      "src": "https://images.unsplash.com/photo-1667389865279-6156b7aee0bb?q=80&w=800&auto=format&fit=crop",
      "alt": "A rhinoceros in a field",
      "caption": "A rhino in Namibia"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Waterholes and big game.",
  "highlights": [
    {
      "icon": "🦏",
      "title": "Black rhino",
      "text": "Often seen at night."
    },
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "At the waterholes."
    },
    {
      "icon": "🦁",
      "title": "Lions",
      "text": "Near the pan and waterholes."
    },
    {
      "icon": "🦒",
      "title": "Giraffes",
      "text": "Across the plains."
    },
    {
      "icon": "🦓",
      "title": "Zebras",
      "text": "In large herds."
    },
    {
      "icon": "🦌",
      "title": "Black-faced impala",
      "text": "A local special."
    }
  ],
  "seasonsIntro": "The dry months bring the best wildlife viewing.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "The best time for wildlife: animals gather at waterholes, skies are clear and days are cooler."
    },
    {
      "months": "June to October",
      "title": "Etosha at its best",
      "text": "Dry months bring the most activity around Etosha’s waterholes."
    },
    {
      "months": "November to April",
      "title": "Rainy season",
      "text": "Hot and greener, with fewer visitors and good birding. Rain falls mainly from November to March."
    },
    {
      "months": "All year",
      "title": "Coast",
      "text": "The coast is cool and often foggy, with daytime highs around 18 to 23°C."
    }
  ],
  "gettingIntro": "Etosha is about four hours’ drive from Windhoek.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Drive from Windhoek, about four hours to the southern gate."
    },
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly to Windhoek, or take a fly-in safari."
    },
    {
      "icon": "🚪",
      "title": "Gates",
      "text": "Entry gates include Andersson (Okaukuejo), Von Lindequist (Namutoni) and King Nehale."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities need a visa for Namibia. It can be applied for online in advance as a visa on arrival, or at the border. Rules changed in 2025, so check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Etosha Taster",
      "sub": "3 days",
      "days": [
        "Drive to Okaukuejo.",
        "Waterholes and night waterhole.",
        "Drive out."
      ]
    },
    {
      "title": "Etosha Safari",
      "sub": "5 days",
      "days": [
        "Arrive in Windhoek.",
        "Okaukuejo.",
        "Halali.",
        "Namutoni.",
        "Depart."
      ]
    },
    {
      "title": "Etosha and Dunes",
      "sub": "9 days",
      "days": [
        "Arrive in Windhoek.",
        "Sossusvlei.",
        "Sossusvlei.",
        "Swakopmund.",
        "Damaraland.",
        "Etosha.",
        "Etosha.",
        "Etosha.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Rest camps inside the park and lodges outside it.",
  "stay": [
    {
      "icon": "🏕️",
      "title": "Rest camps",
      "text": "Okaukuejo, Halali and Namutoni."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges near the gates."
    },
    {
      "icon": "⛺",
      "title": "Campsites",
      "text": "Campsites at the camps."
    }
  ],
  "prep": [
    "Book rest camps early for the dry season.",
    "Bring binoculars.",
    "Drive slowly and stay in your vehicle.",
    "Fill your tank before entering.",
    "Respect gate opening times.",
    "Pack warm layers for mornings."
  ],
  "faqs": [
    {
      "q": "How big is Etosha?",
      "a": "About 22,900 km²."
    },
    {
      "q": "What does Etosha mean?",
      "a": "It is often translated as “Great White Place”, after the salt pan."
    },
    {
      "q": "When is the best time to go?",
      "a": "The dry season, around May to October."
    },
    {
      "q": "Can I self-drive?",
      "a": "Yes. Self-drive is very popular."
    },
    {
      "q": "Are there buffalo?",
      "a": "Buffalo do not occur in Etosha, but you can see lions, elephants, rhinos and leopards."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/namibia",
      "label": "Namibia Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/namibia/skeleton-coast",
      "label": "Skeleton Coast",
      "text": "Shipwrecks, fog and desert wilderness."
    },
    {
      "href": "/guides/namibia/sossusvlei-namib-naukluft",
      "label": "Sossusvlei and the Namib",
      "text": "Red dunes and Deadvlei."
    },
    {
      "href": "/guides/namibia/swakopmund-walvis-bay",
      "label": "Swakopmund and Walvis Bay",
      "text": "Adventure, seals and flamingos."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1589798798923-fd59f00c50d7?q=80&w=1600&auto=format&fit=crop",
      "alt": "Elephants walking on a road in Etosha",
      "caption": "Etosha National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1596220025211-df3289d602ac?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lion and lioness lying on green grass",
      "caption": "Lions in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1646345098774-acb16125b6f3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A herd of giraffe next to a watering hole",
      "caption": "Giraffes at a waterhole"
    },
    {
      "src": "https://images.unsplash.com/photo-1667389865279-6156b7aee0bb?q=80&w=1600&auto=format&fit=crop",
      "alt": "A rhinoceros in a field",
      "caption": "A rhino in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1572810927822-92fccaae1992?q=80&w=1600&auto=format&fit=crop",
      "alt": "Zebras and deer near water",
      "caption": "Animals at water"
    },
    {
      "src": "https://images.unsplash.com/photo-1667389865345-e2e7c8344b00?q=80&w=1600&auto=format&fit=crop",
      "alt": "A herd of zebras in a desert",
      "caption": "Zebras in Namibia"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1589798798923-fd59f00c50d7?q=80&w=900&auto=format&fit=crop",
      "alt": "Elephants walking on a road",
      "caption": "Elephants in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1596220025211-df3289d602ac?q=80&w=900&auto=format&fit=crop",
      "alt": "A lion and lioness lying on green grass",
      "caption": "Lions in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1646345098774-acb16125b6f3?q=80&w=900&auto=format&fit=crop",
      "alt": "A herd of giraffe next to a watering hole",
      "caption": "Giraffes at a waterhole"
    },
    {
      "src": "https://images.unsplash.com/photo-1667389865279-6156b7aee0bb?q=80&w=900&auto=format&fit=crop",
      "alt": "A rhinoceros in a field",
      "caption": "A rhino in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1572810927822-92fccaae1992?q=80&w=900&auto=format&fit=crop",
      "alt": "Zebras and deer near water",
      "caption": "Animals at water"
    },
    {
      "src": "https://images.unsplash.com/photo-1667389865345-e2e7c8344b00?q=80&w=900&auto=format&fit=crop",
      "alt": "A herd of zebras in a desert",
      "caption": "Zebras in Namibia"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1572810927822-92fccaae1992?q=80&w=1600&auto=format&fit=crop",
      "alt": "Zebras and deer near water",
      "kicker": "Etosha",
      "title": "Animals at water"
    },
    {
      "src": "https://images.unsplash.com/photo-1667389865345-e2e7c8344b00?q=80&w=1600&auto=format&fit=crop",
      "alt": "A herd of zebras in a desert",
      "kicker": "Etosha",
      "title": "Zebras in Namibia"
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
              href="/guides/namibia"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Namibia Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Namibia Destination Guide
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
          <GuideTripCta country="Namibia" links={d.links} />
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
              href="/guides/namibia"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Namibia Travel Guide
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
            href="/guides/namibia"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Namibia Travel Guide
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
