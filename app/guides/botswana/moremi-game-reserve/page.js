import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Moremi Game Reserve Botswana: Wild Dogs, Predators & Safari Guide | OSARE",
  description: "Plan a safari in Moremi Game Reserve, Botswana: wild dogs, lions, leopards, lagoons, best time and how to get there from Maun.",
  path: '/guides/botswana/moremi-game-reserve',
})

const d = {
  "name": "Moremi Game Reserve",
  "shortName": "Moremi",
  "intro": "Moremi Game Reserve covers the eastern side of the Okavango Delta, where dry land and water meet. It is one of Africa’s most beautiful reserves, with lagoons, islands and woodland that hold lions, leopards, elephants and one of the best populations of African wild dogs.",
  "heroImage": "https://images.unsplash.com/photo-1590214780567-b48c7c927b7c?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Hippos wading through a river in the Okavango Delta",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Eastern Okavango Delta, northern Botswana"
    },
    {
      "icon": "📅",
      "title": "Reserve",
      "value": "Proclaimed in the early 1960s by the BaTawana people"
    },
    {
      "icon": "🌊",
      "title": "Delta share",
      "value": "Roughly 40% of the Delta’s area is protected within Moremi"
    },
    {
      "icon": "🐕",
      "title": "Wild dogs",
      "value": "One of Africa’s strongest wild dog areas"
    },
    {
      "icon": "🐆",
      "title": "Predators",
      "value": "Lions, leopards and cheetahs"
    },
    {
      "icon": "🏕️",
      "title": "Camping",
      "value": "Public campsites at South Gate, Third Bridge, Xakanaxa and Khwai"
    },
    {
      "icon": "✈️",
      "title": "Gateway",
      "value": "Maun, around 300 km by road or a short flight"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Moremi combines the water of the Delta with dry land, so you see lagoon wildlife and savanna species in the same day. Xakanaxa lagoon, Third Bridge and Mboma Island are some of the best-known areas.",
    "All the big predators are present, and Moremi is known for wild dogs, with May to July the denning season. Birdlife is outstanding, and Moremi is among the best places to see Pel’s fishing owl.",
    "The neighbouring Khwai area adds off-road driving, walking and night drives that the national reserve does not allow."
  ],
  "activitiesIntro": "Combine Moremi with a Khwai or Delta stay.",
  "activities": [
    {
      "icon": "🚙",
      "title": "Game drives",
      "text": "Drive between lagoons, islands and woodland.",
      "color": "green"
    },
    {
      "icon": "🐕",
      "title": "Wild dog tracking",
      "text": "Look for wild dogs, especially in the denning season.",
      "color": "amber"
    },
    {
      "icon": "🚤",
      "title": "Boat trips",
      "text": "Cruise the lagoons at Xakanaxa.",
      "color": "blue"
    },
    {
      "icon": "🌙",
      "title": "Night drives",
      "text": "Possible in neighbouring concessions such as Khwai.",
      "color": "amber"
    },
    {
      "icon": "🥾",
      "title": "Walking",
      "text": "Walk with guides in neighbouring concessions.",
      "color": "green"
    },
    {
      "icon": "🦉",
      "title": "Birding",
      "text": "Look for Pel’s fishing owl and many others.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Predators, lagoons and birds.",
  "highlights": [
    {
      "icon": "🐕",
      "title": "Wild dogs",
      "text": "One of Africa’s strongest populations."
    },
    {
      "icon": "🦁",
      "title": "Lions",
      "text": "Prides on the islands."
    },
    {
      "icon": "🐆",
      "title": "Leopards",
      "text": "In riverine woodland."
    },
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "On islands and plains."
    },
    {
      "icon": "🦌",
      "title": "Red lechwe",
      "text": "In the shallows."
    },
    {
      "icon": "🦉",
      "title": "Pel’s fishing owl",
      "text": "A rare bird to look for."
    }
  ],
  "seasonsIntro": "The dry months from May to October are best, when the flood peaks.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "The best time for wildlife. Animals gather at rivers and the delta, and days are dry and mild."
    },
    {
      "months": "June to August",
      "title": "Delta flood peak",
      "text": "The Okavango flood arrives in the dry season, so the water is highest while the land is driest."
    },
    {
      "months": "November to March",
      "title": "Green season",
      "text": "Hot and wet with fresh grass, birds, newborn animals and the zebra migrations in the pans. Some roads are hard to drive."
    },
    {
      "months": "April",
      "title": "Shoulder",
      "text": "Rainfall eases and the landscape is still green."
    }
  ],
  "gettingIntro": "Moremi is reached from Maun.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Light aircraft fly from Maun to airstrips near the camps."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "4x4 tracks from Maun. Roads can be flooded or sandy."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "Camps arrange transfers, fees and guides."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Citizens of many countries, including the UK, US and South Africa, can visit for up to 90 days without a visa. Others apply for an e-visa online at evisa.gov.bw. Check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Moremi Taster",
      "sub": "3 days",
      "days": [
        "Fly in and take an afternoon drive.",
        "Game drives and a boat trip.",
        "Fly out."
      ]
    },
    {
      "title": "Moremi and Khwai",
      "sub": "5 days",
      "days": [
        "Arrive.",
        "Moremi game drive.",
        "Khwai walk.",
        "Night drive.",
        "Depart."
      ]
    },
    {
      "title": "Moremi and Delta",
      "sub": "7 days",
      "days": [
        "Arrive in Maun.",
        "Delta.",
        "Delta.",
        "Moremi.",
        "Moremi.",
        "Khwai.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Camps and campsites are on the edges of the reserve.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Tented camps",
      "text": "Camps in Moremi and Khwai."
    },
    {
      "icon": "🏕️",
      "title": "Public campsites",
      "text": "For self-drive travellers."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges near Maun."
    }
  ],
  "prep": [
    "Self-drive needs a 4x4.",
    "Wear neutral colours.",
    "Bring binoculars.",
    "Ask your doctor about malaria prevention.",
    "Plan fuel and supplies.",
    "Book early for July to October."
  ],
  "faqs": [
    {
      "q": "What is Moremi?",
      "a": "A game reserve on the eastern side of the Okavango Delta."
    },
    {
      "q": "Is it good for wild dogs?",
      "a": "Yes, it is one of Africa’s best areas."
    },
    {
      "q": "When is the best time to go?",
      "a": "May to October."
    },
    {
      "q": "Can I walk in Moremi?",
      "a": "Not in the reserve itself, but neighbouring concessions offer walks."
    },
    {
      "q": "How do I get there?",
      "a": "Fly from Maun or drive in a 4x4."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/botswana",
      "label": "Botswana Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/botswana/okavango-delta",
      "label": "Okavango Delta",
      "text": "A UNESCO inland delta explored by mokoro."
    },
    {
      "href": "/guides/botswana/chobe-national-park",
      "label": "Chobe National Park",
      "text": "The elephant capital of Africa."
    },
    {
      "href": "/guides/botswana/makgadikgadi-nxai-pans",
      "label": "Makgadikgadi and Nxai Pans",
      "text": "Salt pans, baobabs and zebra migrations."
    }
  ],
  "links": [],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1593507105697-ec89b79ca16e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lion on water",
      "kicker": "Moremi",
      "title": "A lion (photo tagged Botswana)"
    },
    {
      "src": "https://images.unsplash.com/photo-1704236153953-5d4a7ad5a456?q=80&w=1600&auto=format&fit=crop",
      "alt": "Birds on the shore of a lake",
      "kicker": "Moremi",
      "title": "Birds at a waterhole in the Delta"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1590214780567-b48c7c927b7c?q=80&w=1800&auto=format&fit=crop",
      "alt": "Hippos wading through a river in the Okavango Delta",
      "caption": "Moremi Game Reserve"
    },
    {
      "src": "https://images.unsplash.com/photo-1516799175873-1d0a42e4a668?q=80&w=1800&auto=format&fit=crop",
      "alt": "A leopard lying on a bare tree",
      "caption": "A leopard (photo tagged Botswana)"
    },
    {
      "src": "https://images.unsplash.com/photo-1593507105697-ec89b79ca16e?q=80&w=1800&auto=format&fit=crop",
      "alt": "A lion on water",
      "caption": "A lion (photo tagged Botswana)"
    },
    {
      "src": "https://images.unsplash.com/photo-1704236153953-5d4a7ad5a456?q=80&w=1800&auto=format&fit=crop",
      "alt": "Birds on the shore of a lake",
      "caption": "Birds at a waterhole in the Delta"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1590214780567-b48c7c927b7c?q=80&w=900&auto=format&fit=crop",
      "alt": "Hippos wading through a river in the Okavango Delta",
      "caption": "Moremi Game Reserve"
    },
    {
      "src": "https://images.unsplash.com/photo-1516799175873-1d0a42e4a668?q=80&w=900&auto=format&fit=crop",
      "alt": "A leopard lying on a bare tree",
      "caption": "A leopard (photo tagged Botswana)"
    },
    {
      "src": "https://images.unsplash.com/photo-1593507105697-ec89b79ca16e?q=80&w=900&auto=format&fit=crop",
      "alt": "A lion on water",
      "caption": "A lion (photo tagged Botswana)"
    },
    {
      "src": "https://images.unsplash.com/photo-1704236153953-5d4a7ad5a456?q=80&w=900&auto=format&fit=crop",
      "alt": "Birds on the shore of a lake",
      "caption": "Birds at a waterhole in the Delta"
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
              href="/guides/botswana"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Botswana Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Botswana Destination Guide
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
          <GuideTripCta country="Botswana" links={d.links} />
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
              href="/guides/botswana"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Botswana Travel Guide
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
            href="/guides/botswana"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Botswana Travel Guide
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
