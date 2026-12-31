import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Khartoum & the Meeting of the Niles, Sudan: Museum, Omdurman & Tuti Island | OSARE",
  description: "Plan time in Khartoum, Sudan: where the Blue and White Nile meet, Tuti Island, the National Museum, Omdurman market and the road to Mero\u00eb.",
  path: '/guides/sudan/khartoum-nile-confluence',
})

const d = {
  "name": "Khartoum & the Nile",
  "shortName": "Khartoum",
  "intro": "Khartoum stands where the Blue Nile and the White Nile join to form the Nile proper. It is the gateway to Sudan, with a national museum of ancient Nubia, the old city of Omdurman and a lively riverside.",
  "heroImage": "https://images.unsplash.com/photo-1620487792776-a257eb0c5f2c?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A boat at Tuti Island on the Nile in Khartoum",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Where the Blue Nile meets the White Nile"
    },
    {
      "icon": "🏙️",
      "title": "Cities",
      "value": "Khartoum, Omdurman and Khartoum North together form the capital area"
    },
    {
      "icon": "🏝️",
      "title": "Tuti Island",
      "value": "A green island at the junction of the rivers"
    },
    {
      "icon": "🏛️",
      "title": "Museum",
      "value": "Sudan National Museum, with temples and Nubian antiquities"
    },
    {
      "icon": "🛍️",
      "title": "Omdurman",
      "value": "The old market and Sufi traditions"
    },
    {
      "icon": "✈️",
      "title": "Airport",
      "value": "Khartoum International Airport"
    },
    {
      "icon": "🚗",
      "title": "To Meroë",
      "value": "Roughly 3 to 4 hours by road"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "November to February"
    }
  ],
  "why": [
    "The meeting of the two Niles is the main sight. The Blue Nile comes down from Ethiopia and the White Nile from the south, and together they flow north through Sudan to Egypt.",
    "The Sudan National Museum is one of the best places to understand the Kingdom of Kush before you see the pyramids. It holds statues, carved pieces and temples moved from the Nile valley.",
    "Omdurman, across the river, adds markets, crafts and old Sufi traditions, so the city works well as a first stop."
  ],
  "activitiesIntro": "Spend a day or two in the city before heading to the pyramids.",
  "activities": [
    {
      "icon": "🌊",
      "title": "Meeting of the Niles",
      "text": "See the Blue and White Nile join at Mogran, the old confluence.",
      "color": "blue"
    },
    {
      "icon": "🏝️",
      "title": "Tuti Island",
      "text": "Cross by boat to the island, with farms, gardens and a village feel.",
      "color": "green"
    },
    {
      "icon": "🏛️",
      "title": "National Museum",
      "text": "See Nubian and Kushite antiquities. Ask your operator what is open.",
      "color": "amber"
    },
    {
      "icon": "🛍️",
      "title": "Omdurman market",
      "text": "Browse for crafts, spices and local goods.",
      "color": "amber"
    },
    {
      "icon": "🍵",
      "title": "Tea houses",
      "text": "Sip sweet tea and watch life on the river.",
      "color": "green"
    },
    {
      "icon": "🛶",
      "title": "Nile sunset",
      "text": "Take a boat on the river at the end of the day.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A river city with deep roots.",
  "highlights": [
    {
      "icon": "🌊",
      "title": "Two Niles",
      "text": "Different colours where the rivers meet."
    },
    {
      "icon": "🏝️",
      "title": "Tuti Island",
      "text": "A calm green island in the city."
    },
    {
      "icon": "🏛️",
      "title": "Nubian antiquities",
      "text": "Statues and temples from the Nile valley."
    },
    {
      "icon": "🛍️",
      "title": "Markets",
      "text": "Crafts, spices and local goods."
    },
    {
      "icon": "🌅",
      "title": "River sunsets",
      "text": "Evening light on the water."
    },
    {
      "icon": "🍵",
      "title": "Sweet tea",
      "text": "A local ritual at riverside stalls."
    }
  ],
  "seasonsIntro": "Khartoum is very hot in summer, so travel from November to February.",
  "seasons": [
    {
      "months": "November to February",
      "title": "Cool season",
      "text": "The best time for the city, the river and the museum, with warm days and cool evenings."
    },
    {
      "months": "March to April",
      "title": "Heat builds",
      "text": "Hot days in the city. Keep sightseeing for the morning and the river at sunset."
    },
    {
      "months": "May to September",
      "title": "Very hot",
      "text": "The hottest months in Khartoum, with dust storms and heavy rain in the late summer."
    },
    {
      "months": "October",
      "title": "Shoulder month",
      "text": "Temperatures ease and the river front becomes comfortable again."
    }
  ],
  "gettingIntro": "Khartoum is the main arrival point for the Nile valley.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Fly in",
      "text": "Flights reach Khartoum International Airport from the region and the Gulf."
    },
    {
      "icon": "🚕",
      "title": "Around town",
      "text": "Use taxis or a driver arranged by your operator."
    },
    {
      "icon": "🚙",
      "title": "To the pyramids",
      "text": "Meroë is a few hours north-east by road."
    },
    {
      "icon": "🧭",
      "title": "Plan with an operator",
      "text": "Confirm opening times and permits before you go."
    }
  ],
  "itineraries": [
    {
      "title": "Khartoum in a Day",
      "sub": "1 day",
      "days": [
        "Meeting of the Niles, Tuti Island and the market."
      ]
    },
    {
      "title": "Khartoum and Meroë",
      "sub": "4 days",
      "days": [
        "Arrive and see the Niles meet.",
        "Museum and Omdurman.",
        "Meroë pyramids.",
        "Return and depart."
      ]
    },
    {
      "title": "Nile Valley Start",
      "sub": "8 days",
      "days": [
        "Arrive in Khartoum.",
        "City sights.",
        "Meroë.",
        "Naqa and Musawwarat.",
        "Karima.",
        "Jebel Barkal.",
        "Return.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Hotels are in the central districts.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "Hotels near the Nile."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Simple guesthouses."
    },
    {
      "icon": "🌅",
      "title": "Riverside",
      "text": "Rooms with Nile views."
    }
  ],
  "prep": [
    "Carry cash in US dollars or euros.",
    "Bring sun protection, light long sleeves and a hat.",
    "Drink plenty of water in the heat.",
    "Ask before photographing people or bridges.",
    "Carry a copy of your passport.",
    "Ask your operator what is open before you plan each day."
  ],
  "faqs": [
    {
      "q": "Where do the two Niles meet?",
      "a": "At Mogran, near Tuti Island in Khartoum."
    },
    {
      "q": "What is the Blue Nile?",
      "a": "The river that flows down from the Ethiopian highlands."
    },
    {
      "q": "Is the National Museum worth visiting?",
      "a": "Yes, as an introduction to Nubia and Kush, if it is open on your dates."
    },
    {
      "q": "How long should I stay?",
      "a": "One or two days before heading to the pyramids."
    },
    {
      "q": "How far is Meroë?",
      "a": "Roughly 3 to 4 hours by road."
    },
    {
      "q": "When is the best time?",
      "a": "November to February."
    }
  ],
  "related": [
    {
      "href": "/guides/sudan",
      "label": "Sudan Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/sudan/meroe-pyramids",
      "label": "Meroë Pyramids",
      "text": "The largest group of pyramids in the world."
    },
    {
      "href": "/guides/sudan/jebel-barkal-karima",
      "label": "Jebel Barkal & Karima",
      "text": "The sacred mountain and royal pyramids."
    },
    {
      "href": "/guides/sudan/red-sea-diving-port-sudan",
      "label": "Red Sea & Port Sudan",
      "text": "Coral reefs, diving and Suakin."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1620487792776-a257eb0c5f2c?q=80&w=1600&auto=format&fit=crop",
      "alt": "A boat at Tuti Island on the Nile in Khartoum",
      "caption": "Khartoum & the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=1600&auto=format&fit=crop",
      "alt": "The Nubian pyramids of Meroë in the Sudanese desert, a few hours north of Khartoum",
      "caption": "The pyramids of Meroë, a few hours from Khartoum"
    },
    {
      "src": "https://images.unsplash.com/photo-1633215357805-310e47d9c72e?q=80&w=1600&auto=format&fit=crop",
      "alt": "People riding camels across the Sudanese desert",
      "caption": "Camels in the Sudanese desert"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=900&auto=format&fit=crop",
      "alt": "The Nubian pyramids of Meroë in the Sudanese desert, a few hours north of Khartoum",
      "caption": "The pyramids of Meroë, a few hours from Khartoum"
    },
    {
      "src": "https://images.unsplash.com/photo-1633215357805-310e47d9c72e?q=80&w=900&auto=format&fit=crop",
      "alt": "People riding camels across the Sudanese desert",
      "caption": "Camels in the Sudanese desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1620487792776-a257eb0c5f2c?q=80&w=900&auto=format&fit=crop",
      "alt": "A boat on Tuti Island, Khartoum",
      "caption": "Tuti Island on the Nile"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=1600&auto=format&fit=crop",
      "alt": "The Nubian pyramids of Meroë in the Sudanese desert, a few hours north of Khartoum",
      "kicker": "Khartoum",
      "title": "The pyramids of Meroë, a few hours from Khartoum"
    },
    {
      "src": "https://images.unsplash.com/photo-1633215357805-310e47d9c72e?q=80&w=1600&auto=format&fit=crop",
      "alt": "People riding camels across the Sudanese desert",
      "kicker": "Khartoum",
      "title": "Camels in the Sudanese desert"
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
              href="/guides/sudan"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Sudan Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Sudan Destination Guide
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
          <GuideTripCta country="Sudan" links={d.links} />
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
              href="/guides/sudan"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Sudan Travel Guide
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
            href="/guides/sudan"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Sudan Travel Guide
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
