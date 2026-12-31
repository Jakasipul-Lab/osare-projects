import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kissama National Park Angola: Safari Near Luanda | OSARE",
  description: "Visit Kissama (Qui\u00e7ama) National Park in Angola: elephants, giraffes and antelope, how to get there from Luanda, best time and tips.",
  path: '/guides/angola/kissama-national-park',
})

const d = {
  "name": "Kissama National Park",
  "shortName": "Kissama",
  "intro": "Kissama (Quiçama) National Park is Angola’s most accessible safari park, a couple of hours’ drive south of Luanda. After the war, wildlife was brought back under Operation Noah’s Ark, and today you can see elephants, giraffes, antelopes and buffalo.",
  "heroImage": "https://images.unsplash.com/photo-1764027643737-09baf4b8f83f?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A golden field with scattered trees under a cloudy sky",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "South of Luanda, on the Atlantic coast"
    },
    {
      "icon": "🚗",
      "title": "Distance",
      "value": "About 75 km from Luanda, a couple of hours by road"
    },
    {
      "icon": "🐘",
      "title": "Wildlife",
      "value": "Elephants, giraffes, buffalo, antelopes and more"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "About two-thirds the size of Kruger"
    },
    {
      "icon": "🌱",
      "title": "History",
      "value": "Wildlife was moved in under Operation Noah’s Ark"
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "value": "Many species, including water birds"
    },
    {
      "icon": "🛶",
      "title": "River",
      "value": "The Kwanza River forms the north edge"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "July to October"
    }
  ],
  "why": [
    "Kissama is the easiest way to see big game in Angola. It is close to the capital, so you can combine it with a city stay.",
    "The war nearly wiped out the wildlife, and animals including elephants, eland, wildebeest, zebra and ostrich were released here, so the park shows a conservation story in progress.",
    "It is quiet, without the crowds of other southern African parks."
  ],
  "activitiesIntro": "Plan one or two days.",
  "activities": [
    {
      "icon": "🐘",
      "title": "Game drives",
      "text": "Look for elephants and giraffes.",
      "color": "green"
    },
    {
      "icon": "🦌",
      "title": "Antelope",
      "text": "Spot different antelope species.",
      "color": "amber"
    },
    {
      "icon": "🐦",
      "title": "Birding",
      "text": "Watch water birds and forest birds.",
      "color": "blue"
    },
    {
      "icon": "🛶",
      "title": "Kwanza River",
      "text": "Take a boat trip.",
      "color": "blue"
    },
    {
      "icon": "🏕️",
      "title": "Overnight stay",
      "text": "Sleep in a lodge in the park.",
      "color": "amber"
    },
    {
      "icon": "🌅",
      "title": "Sunset",
      "text": "Drive to the coast at dusk.",
      "color": "amber"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Wildlife returning to the plains.",
  "highlights": [
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "Reintroduced herds."
    },
    {
      "icon": "🦒",
      "title": "Giraffes",
      "text": "On the plains."
    },
    {
      "icon": "🦬",
      "title": "Buffalo",
      "text": "In groups."
    },
    {
      "icon": "🦌",
      "title": "Antelope",
      "text": "Many kinds."
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "text": "Wetland and bush species."
    },
    {
      "icon": "🛶",
      "title": "Kwanza River",
      "text": "The park’s northern edge."
    }
  ],
  "seasonsIntro": "Game viewing is best late in the dry season.",
  "seasons": [
    {
      "months": "July to October",
      "title": "Late dry season",
      "text": "Animals gather around water, and the bush is thin."
    },
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "Cooler and drier."
    },
    {
      "months": "November to April",
      "title": "Rainy season",
      "text": "Green and hot, with harder viewing."
    }
  ],
  "gettingIntro": "Kissama is a road trip from Luanda.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "About two hours south of Luanda. A 4x4 is recommended."
    },
    {
      "icon": "🧭",
      "title": "Tours",
      "text": "Operators in Luanda run day trips and overnight stays."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities, including the US, UK and Canada, can visit visa-free for tourism for up to 30 days per entry (90 days per year). Others apply for an e-visa on the official portal. Rules can change, so check before you book."
    },
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly to Luanda first."
    }
  ],
  "itineraries": [
    {
      "title": "Kissama Day Trip",
      "sub": "1 day",
      "days": [
        "Drive from Luanda, take a game drive and return."
      ]
    },
    {
      "title": "Kissama Overnight",
      "sub": "2 days",
      "days": [
        "Drive and take an afternoon game drive.",
        "Morning game drive and return."
      ]
    },
    {
      "title": "Luanda and Kissama",
      "sub": "5 days",
      "days": [
        "Arrive in Luanda.",
        "Miradouro da Lua.",
        "Kissama.",
        "Kissama.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Lodges in the park and hotels in Luanda.",
  "stay": [
    {
      "icon": "🌿",
      "title": "Park lodges",
      "text": "Inside or near the park."
    },
    {
      "icon": "🏨",
      "title": "Luanda hotels",
      "text": "For day trips."
    },
    {
      "icon": "⛺",
      "title": "Camps",
      "text": "Basic camping."
    }
  ],
  "prep": [
    "Book your lodge and transport in advance.",
    "Bring binoculars.",
    "Wear neutral clothing.",
    "Carry water and sun protection.",
    "Use a local guide.",
    "Allow time for rough roads."
  ],
  "faqs": [
    {
      "q": "How far is Kissama from Luanda?",
      "a": "About 75 km, a couple of hours by road."
    },
    {
      "q": "What animals can I see?",
      "a": "Elephants, giraffes, buffalo and antelope."
    },
    {
      "q": "When is the best time to go?",
      "a": "July to October."
    },
    {
      "q": "Can I visit for a day?",
      "a": "Yes, from Luanda, but staying overnight is better."
    },
    {
      "q": "Is it crowded?",
      "a": "No, it is quiet."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/angola",
      "label": "Angola Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/angola/kalandula-falls",
      "label": "Kalandula Falls",
      "text": "One of Africa’s largest waterfalls."
    },
    {
      "href": "/guides/angola/miradouro-da-lua",
      "label": "Miradouro da Lua",
      "text": "The moon-like cliffs by the sea."
    },
    {
      "href": "/guides/angola/iona-national-park",
      "label": "Iona National Park",
      "text": "Desert wilderness on the Atlantic coast."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1764027643737-09baf4b8f83f?q=80&w=1600&auto=format&fit=crop",
      "alt": "A golden field with scattered trees under a cloudy sky",
      "caption": "Kissama National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1761676415211-cacb8a51d741?q=80&w=1600&auto=format&fit=crop",
      "alt": "Cows resting in a dry rocky landscape",
      "caption": "A dry landscape in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1613908853317-8606178b3e81?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green grass field near a body of water",
      "caption": "Green landscape near water"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1764027643737-09baf4b8f83f?q=80&w=900&auto=format&fit=crop",
      "alt": "A golden field with scattered trees under a cloudy sky",
      "caption": "Savannah landscape in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1761676415211-cacb8a51d741?q=80&w=900&auto=format&fit=crop",
      "alt": "Cows resting in a dry rocky landscape",
      "caption": "A dry landscape in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1613908853317-8606178b3e81?q=80&w=900&auto=format&fit=crop",
      "alt": "Green grass field near a body of water",
      "caption": "Green landscape near water"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1764027643737-09baf4b8f83f?q=80&w=1600&auto=format&fit=crop",
      "alt": "A golden field with scattered trees under a cloudy sky",
      "kicker": "Kissama",
      "title": "Savannah landscape in Angola"
    },
    {
      "src": "https://images.unsplash.com/photo-1761676415211-cacb8a51d741?q=80&w=1600&auto=format&fit=crop",
      "alt": "Cows resting in a dry rocky landscape",
      "kicker": "Kissama",
      "title": "A dry landscape in Angola"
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
              href="/guides/angola"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Angola Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Angola Destination Guide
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
          <GuideTripCta country="Angola" links={d.links} />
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
              href="/guides/angola"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Angola Travel Guide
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
            href="/guides/angola"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Angola Travel Guide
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
