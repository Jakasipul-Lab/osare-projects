import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Juba & Jebel Kujur: South Sudan Capital Travel Guide | OSARE",
  description: "Plan your time in Juba, South Sudan: Jebel Kujur at dawn, markets, the White Nile, getting around and how to reach Nimule and the parks.",
  path: '/guides/south-sudan/juba-jebel-kujur',
})

const d = {
  "name": "Juba & Jebel Kujur",
  "shortName": "Juba",
  "intro": "Juba is South Sudan’s capital, a busy river town on the White Nile and the gateway for almost every journey in the country. A dawn walk up Jebel Kujur, markets and riverside tea stalls make a good introduction before you head out to the parks.",
  "heroImage": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "The Nile river flowing through the landscape",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "On the White Nile in the south of South Sudan"
    },
    {
      "icon": "🏙️",
      "title": "Role",
      "value": "Capital and main gateway"
    },
    {
      "icon": "✈️",
      "title": "Airport",
      "value": "Juba International Airport"
    },
    {
      "icon": "⛰️",
      "title": "Viewpoint",
      "value": "Jebel Kujur, a rocky hill on the western edge of the city"
    },
    {
      "icon": "🚗",
      "title": "To Nimule",
      "value": "3 to 4 hours by paved road"
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "value": "E-visa, with Juba airport as the main entry point"
    },
    {
      "icon": "💵",
      "title": "Money",
      "value": "Bring US dollars in cash"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "December to February"
    }
  ],
  "why": [
    "Juba is where almost every trip begins. It is the main arrival point and the base for tours to Nimule, the Imatong Mountains and the Boma and Badingilo landscape.",
    "It is worth a day or two. A short dawn climb up Jebel Kujur gives a view across the rooftops to the Nile, and the markets, riverside cafés and local restaurants show the energy of a young capital.",
    "Hotels and operators in Juba can arrange permits, drivers and guides, so it is the best place to organise the rest of your journey."
  ],
  "activitiesIntro": "Spend a day in the city, then head out to the parks.",
  "activities": [
    {
      "icon": "🌅",
      "title": "Jebel Kujur at dawn",
      "text": "Climb the rocky hill before the heat for views over Juba and the Nile.",
      "color": "amber"
    },
    {
      "icon": "🛍️",
      "title": "Markets",
      "text": "Browse local markets for crafts, food and everyday life.",
      "color": "green"
    },
    {
      "icon": "🌊",
      "title": "Nile riverside",
      "text": "Watch the river from a riverside café or tea stall.",
      "color": "blue"
    },
    {
      "icon": "🍽️",
      "title": "Local food",
      "text": "Try local dishes and fresh Nile fish.",
      "color": "amber"
    },
    {
      "icon": "🎶",
      "title": "Culture",
      "text": "Ask about traditional dance and music events.",
      "color": "green"
    },
    {
      "icon": "🧭",
      "title": "Plan your trip",
      "text": "Meet your operator and organise permits and transport.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What To Do",
  "highlightsIntro": "A day or two in the capital before the main trip.",
  "highlights": [
    {
      "icon": "⛰️",
      "title": "Jebel Kujur",
      "text": "A short climb with a city view."
    },
    {
      "icon": "🛍️",
      "title": "Markets",
      "text": "Local life and handmade goods."
    },
    {
      "icon": "🌊",
      "title": "The Nile",
      "text": "The White Nile at the city’s edge."
    },
    {
      "icon": "🍽️",
      "title": "Food",
      "text": "Local restaurants and tea stalls."
    },
    {
      "icon": "🏨",
      "title": "Hotels",
      "text": "The best choice of lodging in the country."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "Tours leave from here."
    }
  ],
  "seasonsIntro": "The dry season from December to February is the most comfortable for the city and for onward travel.",
  "seasons": [
    {
      "months": "December to February",
      "title": "Dry and comfortable",
      "text": "The best months for Juba: clear skies, dry roads and pleasant mornings for the Jebel Kujur climb."
    },
    {
      "months": "March to April",
      "title": "Hot and humid",
      "text": "The hottest part of the year. Climb Jebel Kujur at dawn and keep the middle of the day for shade and the riverside."
    },
    {
      "months": "May to October",
      "title": "Rainy season",
      "text": "Frequent downpours can make city streets muddy and slow the roads out to Nimule. The hills turn green."
    },
    {
      "months": "November",
      "title": "Shoulder month",
      "text": "Rains ease and the city becomes comfortable again, a good time to arrive."
    }
  ],
  "gettingIntro": "Almost everyone arrives through Juba International Airport.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Flights",
      "text": "Regional connections from Nairobi, Entebbe, Addis Ababa and other hubs."
    },
    {
      "icon": "🛂",
      "title": "E-visa",
      "text": "Apply online before you travel and carry a printed copy."
    },
    {
      "icon": "🚗",
      "title": "By road from Uganda",
      "text": "Come over the border at Nimule and drive on the paved road to Juba."
    },
    {
      "icon": "🚕",
      "title": "In the city",
      "text": "Use taxis or motorbike taxis, and ask your hotel to arrange a trusted driver."
    }
  ],
  "itineraries": [
    {
      "title": "Juba in a Day",
      "sub": "1 day",
      "days": [
        "Dawn on Jebel Kujur, markets and a riverside lunch."
      ]
    },
    {
      "title": "Juba and Nimule",
      "sub": "3 days",
      "days": [
        "Arrive in Juba, Jebel Kujur at dawn.",
        "Drive to Nimule and walk to the rapids.",
        "Return to Juba."
      ]
    },
    {
      "title": "Juba Gateway",
      "sub": "7 days",
      "days": [
        "Arrive in Juba.",
        "City day and plan with your operator.",
        "Drive to Nimule.",
        "Fula Rapids and wildlife.",
        "Return to Juba.",
        "Drive towards the Imatongs.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Juba has the widest choice of hotels in the country.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "Mid-range and business hotels."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Simple, budget-friendly rooms."
    },
    {
      "icon": "🌊",
      "title": "Riverside lodges",
      "text": "Rooms with views over the Nile."
    }
  ],
  "prep": [
    "Carry a printed copy of your e-visa and your passport.",
    "Bring US dollars in cash.",
    "Ask before photographing people or public buildings.",
    "Climb Jebel Kujur early, before the heat.",
    "Arrange a trusted driver through your hotel or operator.",
    "Dress modestly in the city."
  ],
  "faqs": [
    {
      "q": "What is Jebel Kujur?",
      "a": "A rocky hill on the western edge of Juba, popular for a short climb with views over the city and the Nile."
    },
    {
      "q": "Is Juba the only way into the country?",
      "a": "Juba International Airport is the main entry point. The e-visa also lists designated land borders, including Nimule."
    },
    {
      "q": "How far is Nimule from Juba?",
      "a": "About 3 to 4 hours by paved road."
    },
    {
      "q": "How many days should I spend in Juba?",
      "a": "One to two days before heading out to the parks."
    },
    {
      "q": "Do I need a local operator?",
      "a": "It is the easiest way to arrange permits, drivers and guides outside the city."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on routes before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/south-sudan",
      "label": "South Sudan Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/south-sudan/nimule-national-park-fula-rapids",
      "label": "Nimule & Fula Rapids",
      "text": "Nile rapids, hippos and elephants on the Uganda border."
    },
    {
      "href": "/guides/south-sudan/imatong-mountains-mount-kinyeti",
      "label": "Imatong Mountains",
      "text": "Cloud forest and Mount Kinyeti, the highest peak."
    },
    {
      "href": "/guides/south-sudan/boma-badingilo-great-nile-migration",
      "label": "Boma & Badingilo",
      "text": "The largest land mammal migration on Earth."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=1600&auto=format&fit=crop",
      "alt": "The Nile river flowing through the landscape",
      "caption": "Juba & Jebel Kujur"
    },
    {
      "src": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=1600&auto=format&fit=crop",
      "alt": "Uganda kob in Murchison Falls National Park; its close relative, the white-eared kob, migrates through South Sudan",
      "caption": "Kob graze the Nile plains"
    },
    {
      "src": "https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=1600&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; the same river carries hippos through Nimule",
      "caption": "Hippos live along the Nile"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=900&auto=format&fit=crop",
      "alt": "Uganda kob in Murchison Falls National Park; its close relative, the white-eared kob, migrates through South Sudan",
      "caption": "Kob graze the Nile plains"
    },
    {
      "src": "https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=900&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; the same river carries hippos through Nimule",
      "caption": "Hippos live along the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=900&auto=format&fit=crop",
      "alt": "The Nile at Murchison Falls in Uganda, before it flows north into South Sudan",
      "caption": "The Nile flows north from Uganda through South Sudan"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=1600&auto=format&fit=crop",
      "alt": "Uganda kob in Murchison Falls National Park; its close relative, the white-eared kob, migrates through South Sudan",
      "kicker": "Juba",
      "title": "Kob graze the Nile plains"
    },
    {
      "src": "https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=1600&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; the same river carries hippos through Nimule",
      "kicker": "Juba",
      "title": "Hippos live along the Nile"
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
              href="/guides/south-sudan"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← South Sudan Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              South Sudan Destination Guide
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
          <GuideTripCta country="South Sudan" links={d.links} />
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
              href="/guides/south-sudan"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              South Sudan Travel Guide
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
            href="/guides/south-sudan"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to South Sudan Travel Guide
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
