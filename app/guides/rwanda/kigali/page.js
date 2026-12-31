import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kigali Travel Guide: Things to Do, Memorial, Markets & Where to Stay | OSARE",
  description: "Plan your time in Kigali, Rwanda: the Genocide Memorial, Kimironko Market, Inema Arts Center, Nyamirambo, coffee, where to stay and how to get around.",
  path: '/guides/rwanda/kigali',
})

const d = {
  "name": "Kigali",
  "shortName": "Kigali",
  "intro": "Kigali is Rwanda’s capital, spread across green hills and known for being clean, calm and welcoming. Most visitors arrive here and spend a night or two before heading to the gorillas, which is enough time to see the memorial, a market, an art centre and good coffee.",
  "heroImage": "https://images.unsplash.com/photo-1689013398932-b576a11e07a1?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A view over Kigali from a hilltop",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Central Rwanda, built over several hills"
    },
    {
      "icon": "✈️",
      "title": "Airport",
      "value": "Kigali International Airport"
    },
    {
      "icon": "🏛️",
      "title": "Top sight",
      "value": "Kigali Genocide Memorial"
    },
    {
      "icon": "🛍️",
      "title": "Biggest market",
      "value": "Kimironko Market"
    },
    {
      "icon": "🎨",
      "title": "Art",
      "value": "Inema Arts Center in Kacyiru"
    },
    {
      "icon": "☕",
      "title": "Known for",
      "value": "Coffee, craft markets and a lively food scene"
    },
    {
      "icon": "🚕",
      "title": "Getting around",
      "value": "Moto taxis and ride-hailing cars"
    },
    {
      "icon": "⏱️",
      "title": "Time needed",
      "value": "Two or three nights is ideal before heading to the gorillas"
    }
  ],
  "why": [
    "Kigali is a good place to start a Rwanda trip. The city is orderly and easy to move around, with hills, cafés and viewpoints, and it has the history and culture you will want to understand before you go into the parks.",
    "The Kigali Genocide Memorial in Gisozi is the city’s most important site. It commemorates the victims of the 1994 genocide against the Tutsi, is the final resting place of more than 250,000 people, and has an education centre and gardens. Entry is by donation.",
    "Away from the memorial, Kigali is about everyday life: markets, brochettes in Nyamirambo, art galleries, craft villages and coffee."
  ],
  "activitiesIntro": "A day or two covers the main sights.",
  "activities": [
    {
      "icon": "🕯️",
      "title": "Kigali Genocide Memorial",
      "text": "The national memorial, with exhibitions, gardens and an archive. Allow about two hours and visit with respect.",
      "color": "amber"
    },
    {
      "icon": "🛍️",
      "title": "Kimironko Market",
      "text": "The city’s busiest market, good for fresh produce, African print fabrics, tailoring and baskets.",
      "color": "green"
    },
    {
      "icon": "🎨",
      "title": "Inema Arts Center",
      "text": "A gallery and creative hub in Kacyiru with colourful murals, resident artists and events.",
      "color": "blue"
    },
    {
      "icon": "🧵",
      "title": "Nyamirambo",
      "text": "One of Kigali’s oldest and liveliest neighbourhoods, with colourful shops, mosques and street food. The Nyamirambo Women’s Centre offers guided walks and workshops.",
      "color": "amber"
    },
    {
      "icon": "🧺",
      "title": "Caplaki Craft Village",
      "text": "A good place to buy woven baskets, jewellery and carvings.",
      "color": "green"
    },
    {
      "icon": "☕",
      "title": "Coffee",
      "text": "Rwandan coffee is excellent. Try rooftop cafés such as Inzora for views too.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1689013398932-b576a11e07a1?q=80&w=800&auto=format&fit=crop",
      "alt": "A view over Kigali from a hilltop",
      "caption": "Kigali from a hilltop"
    },
    {
      "src": "https://images.unsplash.com/photo-1511283878565-0833bf39de9d?q=80&w=800&auto=format&fit=crop",
      "alt": "Silhouetted trees in a misty field under an orange sky near Kigali",
      "caption": "Sunrise near Kigali"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A compact capital on many hills.",
  "highlights": [
    {
      "icon": "🏛️",
      "title": "Convention Centre",
      "text": "A landmark building inspired by the King’s palace of old, lit up at night."
    },
    {
      "icon": "🕯️",
      "title": "Memorial and museums",
      "text": "Places of remembrance and learning."
    },
    {
      "icon": "🛍️",
      "title": "Markets",
      "text": "Kimironko for everyday life, Caplaki for crafts."
    },
    {
      "icon": "🎨",
      "title": "Art",
      "text": "Inema Arts Center, Ivuka Arts and more."
    },
    {
      "icon": "🍽️",
      "title": "Food",
      "text": "Brochettes, coffee and a good restaurant scene in Kiyovu and Kimihurura."
    },
    {
      "icon": "🌄",
      "title": "Hill views",
      "text": "Viewpoints across the green hills and valleys."
    }
  ],
  "seasonsIntro": "Kigali has pleasant weather most of the year.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Dry season",
      "text": "Warm, sunny days and cooler nights. Easy for walking and sightseeing."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "Afternoon showers, a green city and fewer visitors."
    },
    {
      "months": "December to February",
      "title": "Short dry season",
      "text": "Another comfortable period for travel."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "Heavy showers can interrupt plans, so bring a rain jacket."
    }
  ],
  "gettingIntro": "Kigali is where most trips begin and end.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Kigali International Airport has direct and connecting flights from Europe, the Middle East and Africa."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "A visa is available on arrival for visitors from all countries. Many African, Commonwealth and La Francophonie nationals get a free 30-day visa."
    },
    {
      "icon": "🏍️",
      "title": "Moto taxis",
      "text": "Moto taxis and ride-hailing cars are the easiest way to move around the hills."
    },
    {
      "icon": "🚗",
      "title": "Onward travel",
      "text": "The drive to Musanze for the gorillas takes about three hours, and Akagera is two to three hours away."
    }
  ],
  "itineraries": [
    {
      "title": "Kigali in One Day",
      "sub": "1 day",
      "days": [
        "Memorial in the morning, Kimironko Market, lunch, then Inema Arts Center and a rooftop coffee."
      ]
    },
    {
      "title": "Kigali and Gorillas",
      "sub": "4 days",
      "days": [
        "Arrive and explore Kigali.",
        "Drive to Musanze.",
        "Gorilla trek.",
        "Return to Kigali and depart."
      ]
    },
    {
      "title": "City and Parks",
      "sub": "7 days",
      "days": [
        "Arrive in Kigali.",
        "Kigali sights.",
        "Akagera.",
        "Akagera and return.",
        "Musanze.",
        "Gorilla trek.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Kigali has good lodging at every price.",
  "stay": [
    {
      "icon": "🌿",
      "title": "Kiyovu",
      "text": "A leafy hill near the centre with cafés, embassies and views. Good for first-timers."
    },
    {
      "icon": "🍸",
      "title": "Kimihurura",
      "text": "A smart area near the Convention Centre with restaurants and bars."
    },
    {
      "icon": "🎒",
      "title": "Nyamirambo",
      "text": "Lively and local, with budget stays."
    }
  ],
  "prep": [
    "Plastic bags are banned in Rwanda, so do not bring them.",
    "Dress modestly at the memorial and ask before taking photos.",
    "Bring a light rain jacket in the rainy months.",
    "Carry small notes for moto taxis and market purchases.",
    "Try local coffee and brochettes.",
    "Keep a copy of your passport, but your phone is fine for navigation."
  ],
  "faqs": [
    {
      "q": "How many days do I need in Kigali?",
      "a": "One full day covers the main sights, and two or three nights is ideal before heading to the gorillas."
    },
    {
      "q": "Is the memorial free?",
      "a": "Entry is by donation."
    },
    {
      "q": "Is Kigali easy to get around?",
      "a": "Yes. Moto taxis and ride-hailing cars reach most places quickly."
    },
    {
      "q": "Is Kigali safe for visitors?",
      "a": "Kigali is known as one of the cleaner and calmer capitals in the region, and most travellers find it easy."
    },
    {
      "q": "What should I buy?",
      "a": "African print fabric, baskets, coffee and local art make good souvenirs."
    },
    {
      "q": "How far is it to the gorillas?",
      "a": "About three hours by road to Musanze."
    }
  ],
  "related": [
    {
      "href": "/guides/rwanda",
      "label": "Rwanda Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/rwanda/volcanoes",
      "label": "Volcanoes National Park",
      "text": "Gorilla trekking in Rwanda."
    },
    {
      "href": "/guides/rwanda/akagera",
      "label": "Akagera National Park",
      "text": "Rwanda’s Big Five safari park."
    },
    {
      "href": "/guides/rwanda/nyungwe",
      "label": "Nyungwe Forest",
      "text": "Chimpanzees and the canopy walk."
    }
  ],
  "links": [
    {
      "label": "Visit Rwanda",
      "href": "https://visitrwanda.com"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1689013398932-b576a11e07a1?q=80&w=1600&auto=format&fit=crop",
      "alt": "A view over Kigali from a hilltop",
      "caption": "Kigali"
    },
    {
      "src": "https://images.unsplash.com/photo-1511283878565-0833bf39de9d?q=80&w=1600&auto=format&fit=crop",
      "alt": "Silhouetted trees in a misty field under an orange sky near Kigali",
      "caption": "Sunrise near Kigali"
    },
    {
      "src": "https://images.unsplash.com/photo-1687986261123-b17f08f2796c?q=80&w=1600&auto=format&fit=crop",
      "alt": "Sunset over the tall buildings of Kigali",
      "caption": "Sunset over Kigali"
    },
    {
      "src": "https://images.unsplash.com/photo-1786795468102-84cd1ac41cd8?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of Nyandungu Eco-Park in Kigali with paths and ponds",
      "caption": "Nyandungu Eco-Park"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1689013398932-b576a11e07a1?q=80&w=900&auto=format&fit=crop",
      "alt": "A view over Kigali from a hilltop",
      "caption": "Kigali from a hilltop"
    },
    {
      "src": "https://images.unsplash.com/photo-1511283878565-0833bf39de9d?q=80&w=900&auto=format&fit=crop",
      "alt": "Silhouetted trees in a misty field under an orange sky near Kigali",
      "caption": "Sunrise near Kigali"
    },
    {
      "src": "https://images.unsplash.com/photo-1687986261123-b17f08f2796c?q=80&w=900&auto=format&fit=crop",
      "alt": "Sunset over the tall buildings of Kigali",
      "caption": "Sunset over Kigali"
    },
    {
      "src": "https://images.unsplash.com/photo-1786795468102-84cd1ac41cd8?q=80&w=900&auto=format&fit=crop",
      "alt": "An aerial view of Nyandungu Eco-Park in Kigali with paths and ponds",
      "caption": "Nyandungu Eco-Park"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1687986261123-b17f08f2796c?q=80&w=1600&auto=format&fit=crop",
      "alt": "Sunset over the tall buildings of Kigali",
      "kicker": "Kigali",
      "title": "Sunset over Kigali"
    },
    {
      "src": "https://images.unsplash.com/photo-1786795468102-84cd1ac41cd8?q=80&w=1600&auto=format&fit=crop",
      "alt": "An aerial view of Nyandungu Eco-Park in Kigali with paths and ponds",
      "kicker": "Kigali",
      "title": "Nyandungu Eco-Park"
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
              href="/guides/rwanda"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Rwanda Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Rwanda Destination Guide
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
          <GuideTripCta country="Rwanda" links={d.links} />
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
              href="/guides/rwanda"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Rwanda Travel Guide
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
            href="/guides/rwanda"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Rwanda Travel Guide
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
