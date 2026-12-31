import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kinshasa & Lola ya Bonobo Guide: Visit the Bonobo Sanctuary | OSARE",
  description: "Visit Kinshasa and Lola ya Bonobo, the world\u2019s only sanctuary for orphaned bonobos: how to get there, what it costs, best time, sample itineraries and FAQs.",
  path: '/guides/congo-drc/kinshasa',
})

const d = {
  "name": "Kinshasa & Lola ya Bonobo Sanctuary",
  "shortName": "Kinshasa",
  "intro": "Kinshasa is the capital of the Democratic Republic of the Congo, a huge, loud, music-loving city on the banks of the Congo River. Less than an hour away, Lola ya Bonobo is the world’s only sanctuary for orphaned bonobos and the easiest wildlife experience in the country to arrange.",
  "heroImage": "https://images.unsplash.com/photo-1796321566193-fd3ffd8f235e?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "An adult bonobo sitting on a rock beside a young bonobo",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Western DR Congo, on the Congo River opposite Brazzaville"
    },
    {
      "icon": "✈️",
      "title": "Airport",
      "value": "N’djili International (FIH), about 27 km from the centre"
    },
    {
      "icon": "🐒",
      "title": "Main attraction",
      "value": "Lola ya Bonobo sanctuary, about 20 km from the city"
    },
    {
      "icon": "🌲",
      "title": "Sanctuary size",
      "value": "About 30 hectares of forest"
    },
    {
      "icon": "💦",
      "title": "Next door",
      "value": "Petites Chutes de la Lukaya waterfalls"
    },
    {
      "icon": "🗓️",
      "title": "Visit days",
      "value": "Guided visits, Tuesday to Sunday"
    },
    {
      "icon": "⏱️",
      "title": "Time needed",
      "value": "Allow 3 to 4 hours for the sanctuary"
    },
    {
      "icon": "🗣️",
      "title": "Languages",
      "value": "French and Lingala, with Swahili and others"
    }
  ],
  "why": [
    "Most travellers come to Kinshasa because they have to, and leave remembering Lola ya Bonobo. The sanctuary was founded in 1994 by Claudine André and has been at its present site near the Petites Chutes de la Lukaya since 2002. Bonobos are our closest living relatives, found only in the Congo Basin, and here you can watch orphaned families living in forest enclosures designed to resemble their natural habitat.",
    "The visit is also a conservation story. Orphaned bonobos are cared for here and some are returned to the wild at the Ekolo ya Bonobo community reserve in Equateur Province. Your visit helps fund that work.",
    "Kinshasa itself is worth a day or two. It is one of the biggest French-speaking cities in the world, with markets, live music, riverside restaurants and a pace of life that is hard to compare with anywhere else in the region."
  ],
  "activitiesIntro": "The sanctuary is the highlight, and the city fills the rest of your time.",
  "activities": [
    {
      "icon": "🐒",
      "title": "Visit Lola ya Bonobo",
      "text": "A guided visit takes you along forest paths to see bonobo families in large enclosures, and you can learn how orphans are rehabilitated. A daytime visit lists at about US$50 per person including entrance, a meal and two drinks, with round-trip transport from central Kinshasa priced separately. Prices change, so confirm before you go.",
      "color": "green"
    },
    {
      "icon": "💦",
      "title": "Petites Chutes de la Lukaya",
      "text": "The small waterfalls next to the sanctuary make a pleasant stop before or after your visit.",
      "color": "blue"
    },
    {
      "icon": "🌊",
      "title": "Congo River",
      "text": "Walk or drive along the river in the capital and look across to Brazzaville on the opposite bank.",
      "color": "blue"
    },
    {
      "icon": "🛍️",
      "title": "Markets and crafts",
      "text": "Kinshasa’s markets sell fabrics, carvings and local food. Go with a guide, keep your valuables out of sight and bargain politely.",
      "color": "amber"
    },
    {
      "icon": "🎶",
      "title": "Live music",
      "text": "Kinshasa is one of Africa’s great music cities. Ask your hotel about venues for rumba and soukous in the evening.",
      "color": "amber"
    },
    {
      "icon": "🍽️",
      "title": "Local food",
      "text": "Try grilled fish, cassava leaves and plantain at restaurants and street stalls recommended by your guide or hotel.",
      "color": "green"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Apes, water and city life within an easy day.",
  "highlights": [
    {
      "icon": "🐒",
      "title": "Bonobos",
      "text": "Watch bonobo families feeding, playing and resting in the sanctuary forest."
    },
    {
      "icon": "🍼",
      "title": "Orphan nursery",
      "text": "Learn how young orphans are cared for before they join a group."
    },
    {
      "icon": "🌳",
      "title": "Sanctuary forest",
      "text": "Forest paths, feeding stations and viewing points set among tall trees."
    },
    {
      "icon": "💦",
      "title": "Waterfalls",
      "text": "The Lukaya falls are right beside the sanctuary."
    },
    {
      "icon": "🏙️",
      "title": "Capital skyline",
      "text": "A big river city of many neighbourhoods with plenty of street life."
    },
    {
      "icon": "🛍️",
      "title": "Gift shop",
      "text": "The sanctuary shop sells local crafts and apparel that support its work."
    }
  ],
  "seasonsIntro": "Kinshasa has a warm climate all year. The drier months are easier for road travel.",
  "seasons": [
    {
      "months": "June to August",
      "title": "Dry season",
      "text": "The easiest time for road travel and for walking around the sanctuary. Evenings can be a little cooler."
    },
    {
      "months": "September to November",
      "title": "Rains begin",
      "text": "Showers become frequent, but the forest is green and visits still go ahead."
    },
    {
      "months": "December to February",
      "title": "Short dry spell",
      "text": "A drier period in many years, though storms can still hit the city."
    },
    {
      "months": "March to May",
      "title": "Heavy rains",
      "text": "Road conditions can slow travel, so allow extra time to reach the sanctuary."
    }
  ],
  "gettingIntro": "Fly into Kinshasa and arrange a car for the sanctuary.",
  "getting": [
    {
      "icon": "✈️",
      "title": "Arrive at N’djili airport",
      "text": "N’djili is about 27 km from the centre, roughly 40 minutes by taxi in normal traffic. Immigration commonly asks for a return or onward ticket, so keep a printed copy."
    },
    {
      "icon": "🚗",
      "title": "Go to Lola ya Bonobo",
      "text": "The sanctuary is about 20 km from central Kinshasa. Arrange a driver through the sanctuary or your hotel, and set off early to beat traffic."
    },
    {
      "icon": "🛂",
      "title": "Visa and vaccine",
      "text": "Apply for an e-visa online before you travel and carry your yellow fever certificate with your passport."
    },
    {
      "icon": "💵",
      "title": "Money",
      "text": "Bring enough US dollars for your stay, because ATMs in Kinshasa can be unreliable."
    }
  ],
  "itineraries": [
    {
      "title": "Bonobo Day Trip",
      "sub": "1 day",
      "days": [
        "Early drive to Lola ya Bonobo, guided visit and lunch, waterfalls, then return to the city."
      ]
    },
    {
      "title": "Kinshasa Short Stay",
      "sub": "3 days",
      "days": [
        "Arrive and rest by the river.",
        "Full day at Lola ya Bonobo and the waterfalls.",
        "Markets, music and a river walk, then depart."
      ]
    },
    {
      "title": "Kinshasa and the East",
      "sub": "6 days",
      "days": [
        "Arrive in Kinshasa.",
        "Lola ya Bonobo day trip.",
        "City day and flights east.",
        "Goma and Lake Kivu.",
        "Nyiragongo climb.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Kinshasa has a range of hotels, mostly in the Gombe district near the river.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Business and luxury hotels",
      "text": "The riverside Gombe area has the highest-standard hotels, with security, restaurants and airport transfers."
    },
    {
      "icon": "🏡",
      "title": "Mid-range guesthouses",
      "text": "Smaller guesthouses offer good value, and your operator can suggest ones that suit your plan."
    },
    {
      "icon": "🌳",
      "title": "Near the sanctuary",
      "text": "Day visits are the norm, so most travellers sleep in the city and drive out in the morning."
    }
  ],
  "prep": [
    "Book your sanctuary visit ahead and ask for the current price, hours and transport options.",
    "Wear light clothes, closed shoes, a hat and bring insect repellent for the forest walk.",
    "Do not feed the bonobos or try to touch them. Follow your guide’s instructions.",
    "Tell your guide if you feel unwell, because bonobos can catch human illnesses.",
    "Keep a printed copy of your e-visa, yellow fever certificate and return ticket.",
    "Carry small US dollar notes for tips and local purchases."
  ],
  "faqs": [
    {
      "q": "Can I see bonobos in the wild?",
      "a": "Wild bonobos live deep in the Congo Basin and are very hard to reach. Lola ya Bonobo is the practical way to meet them."
    },
    {
      "q": "How long does the visit take?",
      "a": "Allow 3 to 4 hours for the sanctuary, plus travel time from Kinshasa."
    },
    {
      "q": "Which days is it open?",
      "a": "Guided visits run Tuesday to Sunday. Confirm with the sanctuary before you go."
    },
    {
      "q": "How do I book?",
      "a": "Contact the sanctuary directly or ask your hotel or operator to arrange the visit and transport."
    },
    {
      "q": "Can children visit?",
      "a": "Ask the sanctuary about age rules when you book. It also hosts local school groups."
    },
    {
      "q": "How much does it cost?",
      "a": "A daytime visit has been listed at about US$50 per person, with transport extra. Prices change, so check."
    }
  ],
  "related": [
    {
      "href": "/guides/congo-drc",
      "label": "Congo (DRC) Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/congo-drc/virunga",
      "label": "Virunga National Park",
      "text": "Nyiragongo lava lake and mountain gorillas."
    },
    {
      "href": "/guides/tanzania/gombe",
      "label": "Gombe Stream",
      "text": "Chimpanzees on Lake Tanganyika."
    },
    {
      "href": "/guides/uganda/kibale",
      "label": "Kibale Forest",
      "text": "Chimpanzee trekking in Uganda."
    }
  ],
  "links": [
    {
      "label": "Lola ya Bonobo",
      "href": "https://www.bonobos.org/visit-lola-ya-bonobo"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1796321566193-fd3ffd8f235e?q=80&w=1600&auto=format&fit=crop",
      "alt": "An adult bonobo sitting on a rock beside a young bonobo",
      "caption": "Kinshasa & Lola ya Bonobo Sanctuary"
    },
    {
      "src": "https://images.unsplash.com/photo-1633960719106-894ffd8b34d2?q=80&w=1600&auto=format&fit=crop",
      "alt": "A city beside a wide body of water",
      "caption": "Kinshasa"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1796321566193-fd3ffd8f235e?q=80&w=900&auto=format&fit=crop",
      "alt": "An adult bonobo sitting on a rock beside a young bonobo",
      "caption": "Bonobos"
    },
    {
      "src": "https://images.unsplash.com/photo-1633960719106-894ffd8b34d2?q=80&w=900&auto=format&fit=crop",
      "alt": "A city beside a wide body of water",
      "caption": "Kinshasa"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1796321566193-fd3ffd8f235e?q=80&w=1600&auto=format&fit=crop",
      "alt": "An adult bonobo sitting on a rock beside a young bonobo",
      "kicker": "Kinshasa",
      "title": "Bonobos"
    },
    {
      "src": "https://images.unsplash.com/photo-1633960719106-894ffd8b34d2?q=80&w=1600&auto=format&fit=crop",
      "alt": "A city beside a wide body of water",
      "kicker": "Kinshasa",
      "title": "Kinshasa"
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
              href="/guides/congo-drc"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Congo (DRC) Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Congo (DRC) Destination Guide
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
          <GuideTripCta country="Congo (DRC)" links={d.links} />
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
              href="/guides/congo-drc"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Congo (DRC) Travel Guide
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


        <section className="border-t pt-8">
          <Link
            href="/guides/congo-drc"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Congo (DRC) Travel Guide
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
