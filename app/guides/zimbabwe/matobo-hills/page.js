import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Matobo Hills Zimbabwe: Rock Art, Rhino Tracking & Travel Guide | OSARE",
  description: "Visit the Matobo Hills in Zimbabwe: granite landscapes, southern Africa\u2019s largest collection of rock paintings, rhino tracking, UNESCO status and how to get there from Bulawayo.",
  path: '/guides/zimbabwe/matobo-hills',
})

const d = {
  "name": "Matobo Hills",
  "shortName": "Matobo",
  "intro": "The Matobo Hills south of Bulawayo are a landscape of huge granite domes and balancing boulders. A UNESCO World Heritage site, they hold the largest collection of rock paintings in southern Africa and some of the best rhino tracking on foot.",
  "heroImage": "https://images.unsplash.com/photo-1629407553769-38d2be5879f6?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A lioness resting in a Zimbabwe national park",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "About 45 km south of Bulawayo, in Matabeleland South"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "World Heritage site since 2003"
    },
    {
      "icon": "🎨",
      "title": "Rock art",
      "value": "The largest collection of rock paintings in southern Africa"
    },
    {
      "icon": "🦏",
      "title": "Rhinos",
      "value": "White and black rhinos, tracked on foot with rangers"
    },
    {
      "icon": "🪨",
      "title": "Landscape",
      "value": "Granite domes, balancing rocks and caves"
    },
    {
      "icon": "📅",
      "title": "Park",
      "value": "Zimbabwe’s oldest national park"
    },
    {
      "icon": "🚗",
      "title": "From Bulawayo",
      "value": "About 1 hour by road"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Matobo is one of the most unusual landscapes in Africa. Granite has eroded over millions of years into domes, towers and boulders that seem to balance on top of each other. The hills hold caves and shelters with paintings that record thousands of years of human history.",
    "It is also a good place for wildlife. The national park has white and black rhinos that visitors can track on foot with rangers, along with giraffes, zebras, antelope, leopards and raptors.",
    "The area has a strong spiritual meaning for local communities, so a guide can add a lot to the visit."
  ],
  "activitiesIntro": "Combine rock art, rhino tracking and viewpoints.",
  "activities": [
    {
      "icon": "🦏",
      "title": "Rhino tracking",
      "text": "Walk with a ranger to find white rhinos in the park.",
      "color": "green"
    },
    {
      "icon": "🎨",
      "title": "Rock art caves",
      "text": "Visit painted shelters with a local guide.",
      "color": "amber"
    },
    {
      "icon": "🌄",
      "title": "Viewpoints",
      "text": "Climb to viewpoints over the granite domes.",
      "color": "blue"
    },
    {
      "icon": "🥾",
      "title": "Walking",
      "text": "Explore hills and boulder fields on foot.",
      "color": "green"
    },
    {
      "icon": "🦅",
      "title": "Birdwatching",
      "text": "Look for raptors and rock birds.",
      "color": "blue"
    },
    {
      "icon": "🏘️",
      "title": "Community visits",
      "text": "Meet local people and learn about local traditions.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1629407553769-38d2be5879f6?q=80&w=800&auto=format&fit=crop",
      "alt": "A lioness resting in Hwange National Park",
      "caption": "Wildlife of Zimbabwe’s parks: a lioness in Hwange"
    },
    {
      "src": "https://images.unsplash.com/photo-1758701583982-4a890620fcf2?q=80&w=800&auto=format&fit=crop",
      "alt": "Zebras drinking at Masuma Dam in Hwange National Park",
      "caption": "Zimbabwe’s savannah wildlife: zebras at Hwange"
    },
    {
      "src": "https://images.unsplash.com/photo-1657644894968-cc7dd0c56842?q=80&w=800&auto=format&fit=crop",
      "alt": "A giraffe eating from a tree in Hwange National Park",
      "caption": "Giraffes also live in Matobo; this one is in Hwange"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Granite, rock art and rhinos.",
  "highlights": [
    {
      "icon": "🪨",
      "title": "Granite domes",
      "text": "Dramatic rock formations across the hills."
    },
    {
      "icon": "🎨",
      "title": "Rock paintings",
      "text": "Ancient art in caves and shelters."
    },
    {
      "icon": "🦏",
      "title": "Rhinos",
      "text": "Tracked on foot with rangers."
    },
    {
      "icon": "🦅",
      "title": "Raptors",
      "text": "Many eagles and other birds of prey."
    },
    {
      "icon": "🌄",
      "title": "Panoramic views",
      "text": "Wide views over the hills."
    },
    {
      "icon": "🏞️",
      "title": "Zimbabwe’s oldest park",
      "text": "A long-protected landscape."
    }
  ],
  "seasonsIntro": "Visit in the dry season for the best walking and wildlife.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "The best time for wildlife. Animals gather at waterholes and rivers, the bush is thinner and days are comfortable."
    },
    {
      "months": "November to December",
      "title": "Hot, first rains",
      "text": "Hot days as the rains start. Green landscapes and good birding, but some roads become difficult."
    },
    {
      "months": "January to April",
      "title": "Green season",
      "text": "Lush scenery, fewer visitors and lower prices. Victoria Falls is at its fullest from February to May."
    },
    {
      "months": "Year-round",
      "title": "Victoria Falls",
      "text": "The falls can be seen all year, with a very full flow in the wet season and clearer views later in the year."
    }
  ],
  "gettingIntro": "Matobo is an easy trip from Bulawayo.",
  "getting": [
    {
      "icon": "🚗",
      "title": "From Bulawayo",
      "text": "About an hour by road. Many visitors visit on a day trip or stay one night."
    },
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Bulawayo has an airport with domestic flights."
    },
    {
      "icon": "🧭",
      "title": "Guides",
      "text": "Hire a local guide for the rock art sites and rhino tracking."
    },
    {
      "icon": "🏞️",
      "title": "Entry",
      "text": "Park fees are paid per person per day, so check what your package includes."
    }
  ],
  "itineraries": [
    {
      "title": "Matobo Day Trip",
      "sub": "1 day",
      "days": [
        "Drive from Bulawayo, rhino tracking and a rock art cave, then return."
      ]
    },
    {
      "title": "Matobo Overnight",
      "sub": "2 days",
      "days": [
        "Rock art and viewpoints.",
        "Rhino tracking and return."
      ]
    },
    {
      "title": "Bulawayo and Matobo",
      "sub": "3 days",
      "days": [
        "Arrive in Bulawayo.",
        "Matobo Hills.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Lodges and camps sit in the hills, with Bulawayo for city hotels.",
  "stay": [
    {
      "icon": "🌿",
      "title": "Hill lodges",
      "text": "Lodges among the granite boulders."
    },
    {
      "icon": "⛺",
      "title": "Camps",
      "text": "Simple camps inside the park."
    },
    {
      "icon": "🏨",
      "title": "Bulawayo hotels",
      "text": "Hotels in the city for a day trip."
    }
  ],
  "prep": [
    "Wear sturdy shoes for rock walking.",
    "Bring a hat, sun cream and water.",
    "Ask your guide before photographing rock art.",
    "Respect sacred sites.",
    "Carry cash in US dollars.",
    "Walk rhino tracking only with rangers."
  ],
  "faqs": [
    {
      "q": "Why is Matobo famous?",
      "a": "For its granite landscape, rock art and rhino tracking on foot."
    },
    {
      "q": "Is it a UNESCO site?",
      "a": "Yes. The Matobo Hills were inscribed in 2003."
    },
    {
      "q": "How far is Matobo from Bulawayo?",
      "a": "About 45 km, around one hour by road."
    },
    {
      "q": "Can I see rhinos?",
      "a": "Yes. White and black rhinos live in the park and can be tracked on foot with rangers."
    },
    {
      "q": "How long should I stay?",
      "a": "One night is ideal, but it works as a day trip."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on access before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/zimbabwe",
      "label": "Zimbabwe Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/zimbabwe/great-zimbabwe-ruins",
      "label": "Great Zimbabwe",
      "text": "The stone city that gave the country its name."
    },
    {
      "href": "/guides/zimbabwe/hwange-national-park",
      "label": "Hwange National Park",
      "text": "Zimbabwe’s largest park and its great elephant herds."
    },
    {
      "href": "/guides/zimbabwe/victoria-falls",
      "label": "Victoria Falls",
      "text": "The largest curtain of falling water on Earth."
    }
  ],
  "links": []
}

export default function Page() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-800 to-emerald-700 text-white">
        {d.heroImage && (
          <div className="absolute inset-0">
            <img
              src={d.heroImage}
              alt={d.heroAlt}
              className="h-full w-full object-cover opacity-40"
            />
          </div>
        )}

        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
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

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              {d.name}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-green-50 sm:text-xl">
              {d.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#plan"
                className="rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 hover:bg-amber-300"
              >
                Plan this trip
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
      </section>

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

        {/* Photos */}
        {d.photos.length > 0 && (
          <section className="mb-14">
            <SectionHeading icon="📸" title={`${d.shortName} in Pictures`} />

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {d.photos.map((p) => (
                <PhotoCard key={p.src} src={p.src} alt={p.alt} caption={p.caption} />
              ))}
            </div>
          </section>
        )}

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

        <GuideTripCta country="Zimbabwe" links={d.links} />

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
