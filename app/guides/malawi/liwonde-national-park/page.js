import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Liwonde National Park Malawi: Shire River Boat Safari Guide | OSARE",
  description: "Plan a safari in Liwonde National Park, Malawi: Shire River boat trips, elephants, hippos, rhinos, best time and how to get there.",
  path: '/guides/malawi/liwonde-national-park',
})

const d = {
  "name": "Liwonde National Park",
  "shortName": "Liwonde",
  "intro": "Liwonde National Park lies along the Shire River in southern Malawi. Boat safaris pass elephants, hippos and crocodiles, and the park has been restored with the return of black rhinos, lions, cheetahs and wild dogs.",
  "heroImage": "https://images.unsplash.com/photo-1653553586252-4dd3ebba4aaa?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A group of elephants standing together",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Southern Malawi, on the Shire River"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "About 548 km²"
    },
    {
      "icon": "🐘",
      "title": "Elephants",
      "value": "More than 500, the largest herd in Malawi"
    },
    {
      "icon": "🦏",
      "title": "Rhinos",
      "value": "Black rhino reintroduced"
    },
    {
      "icon": "🦁",
      "title": "Predators",
      "value": "Lions reintroduced in 2018, cheetahs in 2017 and wild dogs"
    },
    {
      "icon": "🚤",
      "title": "Highlight",
      "value": "Boat safaris on the Shire River"
    },
    {
      "icon": "🤝",
      "title": "Management",
      "value": "African Parks since 2015"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Liwonde is a compact park centred on the Shire River. Elephants drink and cross at the river, hippos fill the pools, and crocodiles bask on the banks, all seen from a boat.",
    "It is also a conservation success. A major reintroduction programme brought back lions, cheetahs, black rhinos and wild dogs, and the park is now one of Malawi’s Big Five destinations. Big cats are still hard to see.",
    "Liwonde also offers walking safaris, canoe trips and excellent birding, and it combines well with Majete and with Lake Malawi."
  ],
  "activitiesIntro": "Plan at least two nights.",
  "activities": [
    {
      "icon": "🚤",
      "title": "Shire River boat safari",
      "text": "See elephants, hippos and crocodiles from the water.",
      "color": "blue"
    },
    {
      "icon": "🚙",
      "title": "Game drives",
      "text": "Look for elephants, sable, waterbuck and more.",
      "color": "green"
    },
    {
      "icon": "🥾",
      "title": "Walking safari",
      "text": "Walk with a guide near the camps.",
      "color": "green"
    },
    {
      "icon": "🛶",
      "title": "Canoe trip",
      "text": "Paddle quietly along the river.",
      "color": "blue"
    },
    {
      "icon": "🦏",
      "title": "Rhino tracking",
      "text": "Look for black rhinos with guides.",
      "color": "amber"
    },
    {
      "icon": "🐦",
      "title": "Birding",
      "text": "Look for fish eagles and many river birds.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1653553586252-4dd3ebba4aaa?q=80&w=800&auto=format&fit=crop",
      "alt": "A group of elephants standing together",
      "caption": "Elephants in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1776871439599-1d45828d9198?q=80&w=800&auto=format&fit=crop",
      "alt": "An elephant walking across a grassy field",
      "caption": "An elephant in Malawi"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "River wildlife and restored predators.",
  "highlights": [
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "Drinking and crossing the Shire."
    },
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "In large pods."
    },
    {
      "icon": "🐊",
      "title": "Crocodiles",
      "text": "On the banks."
    },
    {
      "icon": "🦏",
      "title": "Black rhinos",
      "text": "Reintroduced."
    },
    {
      "icon": "🦌",
      "title": "Sable and waterbuck",
      "text": "In the woodland."
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "text": "Fish eagles and more."
    }
  ],
  "seasonsIntro": "The dry season is best for wildlife.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "The best time for wildlife. Animals gather at the Shire River, the bush is thin and the days are dry and sunny."
    },
    {
      "months": "July to October",
      "title": "Peak river viewing",
      "text": "Elephants and hippos concentrate along the river, which makes boat safaris especially rewarding."
    },
    {
      "months": "November to April",
      "title": "Green season",
      "text": "Warm and humid with lush bush, excellent birding and fewer visitors. Some tracks can be muddy."
    }
  ],
  "gettingIntro": "Liwonde is about 3 to 4 hours from Lilongwe.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Drive from Lilongwe or Blantyre, about 198 km from Lilongwe."
    },
    {
      "icon": "🚤",
      "title": "Lodges",
      "text": "Lodges arrange boat transfers and safaris."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "Many visitors book a package."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most nationalities now need a visa. Many can get one on arrival, and you can also apply online in advance at evisa.gov.mw. Rules changed in 2026, so check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Liwonde Taster",
      "sub": "2 days",
      "days": [
        "Arrive and take a boat safari.",
        "Game drive and depart."
      ]
    },
    {
      "title": "Liwonde Safari",
      "sub": "4 days",
      "days": [
        "Arrive.",
        "Boat safari.",
        "Walking safari.",
        "Depart."
      ]
    },
    {
      "title": "Liwonde and Majete",
      "sub": "7 days",
      "days": [
        "Arrive in Lilongwe.",
        "Drive to Liwonde.",
        "Liwonde.",
        "Liwonde.",
        "Drive to Majete.",
        "Majete.",
        "Depart from Blantyre."
      ]
    }
  ],
  "stayIntro": "Riverside camps and lodges.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Tented camps",
      "text": "Camps on the river."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges near the park entrance."
    },
    {
      "icon": "🌿",
      "title": "Budget camps",
      "text": "Affordable camps near the gate."
    }
  ],
  "prep": [
    "Bring binoculars and a zoom lens.",
    "Wear neutral colours.",
    "Pack insect repellent.",
    "Ask your doctor about malaria prevention.",
    "Listen to your boat guide.",
    "Book early for July to October."
  ],
  "faqs": [
    {
      "q": "How big is Liwonde?",
      "a": "About 548 km²."
    },
    {
      "q": "Are there Big Five?",
      "a": "Liwonde has elephants, buffalo, rhinos, lions and leopards, but cats are hard to see."
    },
    {
      "q": "What is the best activity?",
      "a": "A boat safari on the Shire River."
    },
    {
      "q": "When is the best time to go?",
      "a": "May to October."
    },
    {
      "q": "How far is it from Lilongwe?",
      "a": "About 198 km."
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
      "href": "/guides/malawi/lake-malawi-cape-maclear",
      "label": "Lake Malawi and Cape Maclear",
      "text": "Clear water, cichlids and islands."
    },
    {
      "href": "/guides/malawi/majete-wildlife-reserve",
      "label": "Majete Wildlife Reserve",
      "text": "A Big Five conservation success."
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
      "src": "https://images.unsplash.com/photo-1653553586252-4dd3ebba4aaa?q=80&w=1600&auto=format&fit=crop",
      "alt": "A group of elephants standing together",
      "caption": "Liwonde National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1776871439599-1d45828d9198?q=80&w=1600&auto=format&fit=crop",
      "alt": "An elephant walking across a grassy field",
      "caption": "An elephant in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1543116696-9e33bf8c3425?q=80&w=1600&auto=format&fit=crop",
      "alt": "Two zebras on grass",
      "caption": "Zebras in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1777312276021-c139fd774ab2?q=80&w=1600&auto=format&fit=crop",
      "alt": "A deer grazing by a tranquil lake",
      "caption": "Antelope by a lake"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1653553586252-4dd3ebba4aaa?q=80&w=900&auto=format&fit=crop",
      "alt": "A group of elephants standing together",
      "caption": "Elephants in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1776871439599-1d45828d9198?q=80&w=900&auto=format&fit=crop",
      "alt": "An elephant walking across a grassy field",
      "caption": "An elephant in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1543116696-9e33bf8c3425?q=80&w=900&auto=format&fit=crop",
      "alt": "Two zebras on grass",
      "caption": "Zebras in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1777312276021-c139fd774ab2?q=80&w=900&auto=format&fit=crop",
      "alt": "A deer grazing by a tranquil lake",
      "caption": "Antelope by a lake"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1543116696-9e33bf8c3425?q=80&w=1600&auto=format&fit=crop",
      "alt": "Two zebras on grass",
      "kicker": "Liwonde",
      "title": "Zebras in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1777312276021-c139fd774ab2?q=80&w=1600&auto=format&fit=crop",
      "alt": "A deer grazing by a tranquil lake",
      "kicker": "Liwonde",
      "title": "Antelope by a lake"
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
