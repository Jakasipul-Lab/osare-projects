import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Sudan Travel Guide: Mero\u00eb Pyramids, Jebel Barkal, Khartoum & Red Sea | OSARE",
  description: "Plan a trip to Sudan: the Mero\u00eb pyramids, Jebel Barkal, the meeting of the Niles in Khartoum and Red Sea diving, with best time, itineraries and FAQs.",
  path: '/guides/sudan',
})

const d = {
  "name": "Sudan",
  "shortName": "Sudan",
  "intro": "Sudan is the home of ancient Kush, with more pyramids than Egypt, a sacred mountain at Jebel Barkal, the meeting of the Blue and White Nile at Khartoum and coral reefs on the Red Sea. For history travellers it is one of the least crowded and most rewarding countries in Africa.",
  "heroImage": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "The Nubian pyramids of Meroë in the Sudanese desert",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "North-east Africa, on the Nile and the Red Sea"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Khartoum, where the Blue and White Nile join"
    },
    {
      "icon": "🔺",
      "title": "Pyramids",
      "value": "More than 200 Kushite pyramids, the most of any country"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Meroë, Jebel Barkal and the Napatan sites, plus Red Sea marine parks"
    },
    {
      "icon": "🌊",
      "title": "Coast",
      "value": "About 853 km of Red Sea coastline"
    },
    {
      "icon": "🗣️",
      "title": "Languages",
      "value": "Arabic and English"
    },
    {
      "icon": "💵",
      "title": "Money",
      "value": "Bring clean US dollars or euros in cash"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "November to February"
    }
  ],
  "why": [
    "Sudan has more pyramids than Egypt. They were built by the rulers of the Kingdom of Kush, whose kings, the so-called Black Pharaohs, once ruled Egypt too. Standing among the steep little pyramids of Meroë at sunrise, often with no other visitors in sight, is one of Africa’s great experiences.",
    "It is much more than pyramids. The Nile Valley holds temples, ancient cities and the sacred mountain of Jebel Barkal, Khartoum has the meeting of the two Niles and a national museum, and the Red Sea coast offers diving on reefs with far fewer boats than Egypt.",
    "Sudan is also a place of great hospitality. Visitors are welcomed warmly, and a trip is often arranged with a local guide who is also a historian."
  ],
  "activitiesIntro": "Most trips follow the Nile Valley and add the Red Sea if there is time.",
  "activities": [
    {
      "icon": "🔺",
      "title": "Meroë pyramids",
      "text": "Walk among more than 200 pyramids on the east bank of the Nile, with the best light at sunrise and sunset.",
      "color": "amber"
    },
    {
      "icon": "⛰️",
      "title": "Jebel Barkal",
      "text": "Climb the sacred sandstone butte beside Karima and visit the pyramids and temples at its foot.",
      "color": "green"
    },
    {
      "icon": "🌊",
      "title": "Where the Niles meet",
      "text": "See the Blue and White Nile join at Khartoum and visit Tuti Island.",
      "color": "blue"
    },
    {
      "icon": "🤿",
      "title": "Red Sea diving",
      "text": "Dive Sanganeb Atoll and other reefs off Port Sudan.",
      "color": "blue"
    },
    {
      "icon": "🏛️",
      "title": "Ancient cities",
      "text": "Visit Naqa, Musawwarat es-Sufra and Kerma, the great Kushite sites.",
      "color": "amber"
    },
    {
      "icon": "🐪",
      "title": "Desert and camels",
      "text": "Ride across the Nubian desert and sleep under the stars.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=800&auto=format&fit=crop",
      "alt": "The Nubian pyramids of Meroë, Sudan",
      "caption": "The pyramids of Meroë"
    },
    {
      "src": "https://images.unsplash.com/photo-1572797014531-848668d68478?q=80&w=800&auto=format&fit=crop",
      "alt": "Ancient stone pyramids in the Meroë desert",
      "caption": "Pyramids in the Meroë desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1633215357805-310e47d9c72e?q=80&w=800&auto=format&fit=crop",
      "alt": "People riding camels across the Sudanese desert",
      "caption": "Camels in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1620487792776-a257eb0c5f2c?q=80&w=800&auto=format&fit=crop",
      "alt": "A boat on Tuti Island, Khartoum",
      "caption": "Tuti Island, Khartoum"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "🔺",
      "title": "Meroë Pyramids",
      "text": "The largest group of pyramids in the world."
    },
    {
      "icon": "⛰️",
      "title": "Jebel Barkal & Karima",
      "text": "A sacred mountain, royal pyramids and temples."
    },
    {
      "icon": "🏙️",
      "title": "Khartoum & the Nile",
      "text": "The meeting of the Blue and White Nile, the national museum and Omdurman."
    },
    {
      "icon": "🤿",
      "title": "Red Sea & Port Sudan",
      "text": "Diving, coral reefs and the coral-stone town of Suakin."
    },
    {
      "icon": "🦁",
      "title": "Naqa & Musawwarat",
      "text": "Lion temples and the Great Enclosure in the desert."
    },
    {
      "icon": "🏺",
      "title": "Kerma",
      "text": "One of the oldest African kingdoms, with great mud-brick monuments."
    }
  ],
  "seasonsIntro": "Sudan is hot, so the cooler months from November to February are the best time to travel.",
  "seasons": [
    {
      "months": "November to February",
      "title": "Cool season",
      "text": "The best time overall, with comfortable days and cool nights in the desert."
    },
    {
      "months": "March to April",
      "title": "Warming up",
      "text": "Hotter days, so plan sightseeing for early morning and late afternoon."
    },
    {
      "months": "May to September",
      "title": "Hot season",
      "text": "Very hot in the north and centre; the Red Sea is hot and humid, and rains reach the south."
    },
    {
      "months": "October",
      "title": "Shoulder month",
      "text": "Temperatures ease and travel becomes comfortable again."
    }
  ],
  "gettingIntro": "Most trips are arranged with a local operator who handles permits, drivers and guides.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Flights reach Khartoum and Port Sudan, with regional connections from Cairo, Addis Ababa, Doha and the Gulf."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "Most visitors need a visa arranged before travel, through an embassy or an operator. Keep copies of your passport and permits."
    },
    {
      "icon": "🚙",
      "title": "By road",
      "text": "A 4x4 with a driver-guide is the usual way to see the pyramids and desert sites."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "A good local operator arranges permits, accommodation and the right guide for each site."
    }
  ],
  "itineraries": [
    {
      "title": "Pyramids Express",
      "sub": "4 days",
      "days": [
        "Arrive in Khartoum and see the Niles meet.",
        "Drive to Meroë and watch sunset at the pyramids.",
        "Sunrise at the pyramids, then Naqa and Musawwarat.",
        "Return to Khartoum and depart."
      ]
    },
    {
      "title": "Nile Valley Highlights",
      "sub": "8 days",
      "days": [
        "Arrive in Khartoum.",
        "National museum and Omdurman.",
        "Meroë pyramids.",
        "Naqa and Musawwarat.",
        "Drive north to Karima.",
        "Jebel Barkal, Nuri and El-Kurru.",
        "Kerma.",
        "Return and depart."
      ]
    },
    {
      "title": "Pyramids and Red Sea",
      "sub": "10 days",
      "days": [
        "Arrive in Khartoum.",
        "Khartoum sights.",
        "Meroë.",
        "Naqa and Musawwarat.",
        "Karima and Jebel Barkal.",
        "Return to Khartoum.",
        "Fly to Port Sudan.",
        "Dive or snorkel off Port Sudan.",
        "Suakin.",
        "Depart from Port Sudan."
      ]
    }
  ],
  "stayIntro": "Accommodation ranges from simple guesthouses to comfortable hotels in the cities and camps near the sites.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "Hotels in Khartoum and Port Sudan."
    },
    {
      "icon": "🏡",
      "title": "Rest houses and guesthouses",
      "text": "Simple rooms near Meroë and Karima, often family-run."
    },
    {
      "icon": "⛺",
      "title": "Desert camping",
      "text": "Tents near the pyramids, arranged by your operator."
    }
  ],
  "prep": [
    "Carry cash in US dollars or euros in clean notes, because cards are rarely accepted.",
    "Bring a hat, sunglasses, sun cream and plenty of water.",
    "Dress modestly, with shoulders and knees covered.",
    "Ask before photographing people, and ask your guide about photography rules at each site.",
    "Keep copies of your passport and any travel permits.",
    "Hire a local guide for the pyramid sites; their knowledge makes the trip."
  ],
  "faqs": [
    {
      "q": "Does Sudan really have more pyramids than Egypt?",
      "a": "Yes. Sudan has more than 200 pyramids built by the Kushite kings, while Egypt’s total is around 100 to 140. Sudan’s pyramids are smaller and steeper."
    },
    {
      "q": "What is the best time to visit?",
      "a": "November to February, when days are cooler."
    },
    {
      "q": "Do I need a visa?",
      "a": "Most visitors do. Arrange it before you travel through an embassy or your operator, and check the current rules."
    },
    {
      "q": "How many days do I need?",
      "a": "Four days covers Khartoum and Meroë. Eight to ten days adds Karima, Kerma and the Red Sea."
    },
    {
      "q": "Can I combine Sudan with Egypt or Ethiopia?",
      "a": "Yes. Many travellers include Sudan on a Nile-valley or Horn-of-Africa trip."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on routes and permits before you go."
    }
  ],
  "related": [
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
      "href": "/guides/sudan/khartoum-nile-confluence",
      "label": "Khartoum & the Nile",
      "text": "Where the Blue and White Nile meet."
    },
    {
      "href": "/guides/sudan/red-sea-diving-port-sudan",
      "label": "Red Sea & Port Sudan",
      "text": "Coral reefs, diving and Suakin."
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
              href="/guides"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Travel Guides
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Sudan Travel Guide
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
              href="/guides"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Travel Guides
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

        <GuideTripCta country="Sudan" links={d.links} />

        <section className="border-t pt-8">
          <Link
            href="/guides"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Travel Guides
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
