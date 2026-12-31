import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Okavango Delta Botswana: Mokoro, Safari & Travel Guide | OSARE",
  description: "Plan a trip to the Okavango Delta in Botswana: mokoro canoes, the flood season, wildlife, UNESCO status, best time and how to get there.",
  path: '/guides/botswana/okavango-delta',
})

const d = {
  "name": "Okavango Delta",
  "shortName": "Okavango Delta",
  "intro": "The Okavango Delta is a vast inland delta in northern Botswana, where a river from Angola spreads across the Kalahari instead of reaching the sea. A UNESCO World Heritage site since 2014, it is a maze of channels, islands and lagoons full of wildlife, explored by mokoro canoe, boat and on foot.",
  "heroImage": "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "People poling a boat through a grassy wetland in the Okavango Delta",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "North-west Botswana"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Inscribed in 2014, the 1,000th site on the World Heritage List"
    },
    {
      "icon": "🌊",
      "title": "Flood",
      "value": "Peaks between June and August, in the dry season"
    },
    {
      "icon": "📏",
      "title": "Area",
      "value": "Roughly 15,000 to 22,000 km², depending on the flood"
    },
    {
      "icon": "🛶",
      "title": "Mokoro",
      "value": "Traditional dugout canoes poled through channels"
    },
    {
      "icon": "🐘",
      "title": "Wildlife",
      "value": "Elephants, hippos, lions, leopards and many birds"
    },
    {
      "icon": "✈️",
      "title": "Gateway",
      "value": "Maun, then light aircraft to camps"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to October"
    }
  ],
  "why": [
    "The Okavango is one of the world’s great wetlands. The water arrives from the Angolan highlands, travels for months and reaches Botswana in the dry season, when the land is parched. Animals gather around it from far away.",
    "The experience is different from a normal safari. You glide through papyrus channels in a mokoro, walk on palm islands with a guide, and drive on dry land between lagoons.",
    "Camps in private concessions allow walking, night drives and off-road driving, so wildlife viewing can be very close and quiet."
  ],
  "activitiesIntro": "Plan at least three nights in the Delta.",
  "activities": [
    {
      "icon": "🛶",
      "title": "Mokoro trip",
      "text": "Glide through channels in a traditional dugout canoe.",
      "color": "blue"
    },
    {
      "icon": "🥾",
      "title": "Island walk",
      "text": "Walk with a guide on a palm island.",
      "color": "green"
    },
    {
      "icon": "🚙",
      "title": "Game drive",
      "text": "Drive between lagoons and islands.",
      "color": "green"
    },
    {
      "icon": "🚤",
      "title": "Boat trip",
      "text": "Cruise the wider channels and lagoons.",
      "color": "blue"
    },
    {
      "icon": "🌙",
      "title": "Night drive",
      "text": "Look for nocturnal animals in private concessions.",
      "color": "amber"
    },
    {
      "icon": "✈️",
      "title": "Scenic flight",
      "text": "See the channels and islands from the air.",
      "color": "amber"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Water, islands and wildlife.",
  "highlights": [
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "In channels and lagoons."
    },
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "Crossing channels."
    },
    {
      "icon": "🦁",
      "title": "Lions",
      "text": "On the islands."
    },
    {
      "icon": "🐆",
      "title": "Leopards",
      "text": "In the trees."
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "text": "Many water birds."
    },
    {
      "icon": "🌅",
      "title": "Sunsets",
      "text": "Over the reeds."
    }
  ],
  "seasonsIntro": "The flood peaks in the dry season, so June to October is best.",
  "seasons": [
    {
      "months": "June to August",
      "title": "Flood peak",
      "text": "The Delta swells to about three times its permanent size, and animals gather. Best overall."
    },
    {
      "months": "September to October",
      "title": "Late dry season",
      "text": "Water recedes and wildlife concentrates on the remaining water."
    },
    {
      "months": "November to March",
      "title": "Green season",
      "text": "Rains bring birds, newborn animals and lower prices."
    },
    {
      "months": "April to May",
      "title": "Water arrives",
      "text": "The flood begins to reach the Delta."
    }
  ],
  "gettingIntro": "Fly from Maun to your camp.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Maun is the hub. Light aircraft fly to camps in 20 to 45 minutes."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Some camps near Moremi and Khwai can be reached by 4x4."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "Camps arrange transfers, guides and fees."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Citizens of many countries, including the UK, US and South Africa, can visit for up to 90 days without a visa. Others apply for an e-visa online at evisa.gov.bw. Check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Delta Taster",
      "sub": "3 days",
      "days": [
        "Fly to the camp, mokoro in the afternoon.",
        "Walk and game drive.",
        "Fly out."
      ]
    },
    {
      "title": "Delta Stay",
      "sub": "5 days",
      "days": [
        "Arrive.",
        "Mokoro.",
        "Walk.",
        "Game drive.",
        "Depart."
      ]
    },
    {
      "title": "Delta and Chobe",
      "sub": "8 days",
      "days": [
        "Arrive in Maun.",
        "Delta.",
        "Delta.",
        "Delta.",
        "Fly to Kasane.",
        "Chobe.",
        "Chobe.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Camps are small and often on private islands.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Island camps",
      "text": "Tented camps on islands."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges near Maun."
    },
    {
      "icon": "🌿",
      "title": "Mobile camps",
      "text": "Moving camps for wilder trips."
    }
  ],
  "prep": [
    "Pack light, soft bags for small aircraft.",
    "Bring a hat and sunscreen.",
    "Wear neutral colours.",
    "Ask your doctor about malaria prevention.",
    "Listen to your mokoro guide.",
    "Book early for July to October."
  ],
  "faqs": [
    {
      "q": "What is the Okavango Delta?",
      "a": "A large inland delta in Botswana where a river spreads across the Kalahari."
    },
    {
      "q": "When is the flood?",
      "a": "It peaks between June and August."
    },
    {
      "q": "What is a mokoro?",
      "a": "A traditional dugout canoe poled through channels."
    },
    {
      "q": "How do I get there?",
      "a": "Fly to Maun and then take a light aircraft to your camp."
    },
    {
      "q": "Is it a UNESCO site?",
      "a": "Yes, since 2014."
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
      "href": "/guides/botswana/moremi-game-reserve",
      "label": "Moremi Game Reserve",
      "text": "Big cats and wild dogs on the delta’s eastern edge."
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
      "src": "https://images.unsplash.com/photo-1704236153953-5d4a7ad5a456?q=80&w=1600&auto=format&fit=crop",
      "alt": "A flock of birds on the shore of a lake",
      "kicker": "Okavango Delta",
      "title": "Birds at a waterhole"
    },
    {
      "src": "https://images.unsplash.com/photo-1652778287834-d626affb8eff?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lone tree reflected in calm lake water",
      "kicker": "Okavango Delta",
      "title": "A lone tree reflected in still water"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?q=80&w=1800&auto=format&fit=crop",
      "alt": "People poling a boat through a grassy wetland in the Okavango Delta",
      "caption": "Okavango Delta"
    },
    {
      "src": "https://images.unsplash.com/photo-1590214780567-b48c7c927b7c?q=80&w=1800&auto=format&fit=crop",
      "alt": "Two hippos wading through a shallow river",
      "caption": "Hippos in the Delta"
    },
    {
      "src": "https://images.unsplash.com/photo-1704236153953-5d4a7ad5a456?q=80&w=1800&auto=format&fit=crop",
      "alt": "A flock of birds on the shore of a lake",
      "caption": "Birds at a waterhole"
    },
    {
      "src": "https://images.unsplash.com/photo-1652778287834-d626affb8eff?q=80&w=1800&auto=format&fit=crop",
      "alt": "A lone tree reflected in calm lake water",
      "caption": "A lone tree reflected in still water"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?q=80&w=900&auto=format&fit=crop",
      "alt": "People poling a boat through a grassy wetland in the Okavango Delta",
      "caption": "Okavango Delta"
    },
    {
      "src": "https://images.unsplash.com/photo-1590214780567-b48c7c927b7c?q=80&w=900&auto=format&fit=crop",
      "alt": "Two hippos wading through a shallow river",
      "caption": "Hippos in the Delta"
    },
    {
      "src": "https://images.unsplash.com/photo-1704236153953-5d4a7ad5a456?q=80&w=900&auto=format&fit=crop",
      "alt": "A flock of birds on the shore of a lake",
      "caption": "Birds at a waterhole"
    },
    {
      "src": "https://images.unsplash.com/photo-1652778287834-d626affb8eff?q=80&w=900&auto=format&fit=crop",
      "alt": "A lone tree reflected in calm lake water",
      "caption": "A lone tree reflected in still water"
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
