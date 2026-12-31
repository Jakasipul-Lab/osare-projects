import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Akagera National Park Guide: Rwanda Big Five Safari & Lake Ihema Boat Trip | OSARE",
  description: "Plan a safari in Akagera National Park, Rwanda: lions, rhinos, elephants, the Lake Ihema boat trip, how to get there from Kigali, best time and itineraries.",
  path: '/guides/rwanda/akagera',
})

const d = {
  "name": "Akagera National Park",
  "shortName": "Akagera",
  "intro": "Akagera is Rwanda’s savannah park in the east: rolling plains, papyrus swamps and a chain of lakes. Once nearly emptied by conflict, it has been restored with lions and rhinos and is again the country’s only Big Five park.",
  "heroImage": "https://images.unsplash.com/photo-1664793484534-497c51a08efb?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Zebras standing in the grassland of Akagera National Park",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Eastern Rwanda, along the Tanzanian border and the Kagera River"
    },
    {
      "icon": "📏",
      "title": "Park size",
      "value": "About 1,122 km²"
    },
    {
      "icon": "🦁",
      "title": "Big Five",
      "value": "Lion, leopard, elephant, buffalo and rhino, all present"
    },
    {
      "icon": "🌊",
      "title": "Lakes",
      "value": "More than ten, including Lake Ihema"
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "value": "Nearly 500 species"
    },
    {
      "icon": "🚗",
      "title": "From Kigali",
      "value": "About 2 to 3 hours by road"
    },
    {
      "icon": "🎟️",
      "title": "Entry fee",
      "value": "Listed at US$100 per adult per day for international visitors in 2026"
    },
    {
      "icon": "🏛️",
      "title": "Founded",
      "value": "1934, managed with African Parks"
    }
  ],
  "why": [
    "Akagera is a conservation success story. Lions were reintroduced in 2015, and 18 eastern black rhinos came back in 2017, followed by more black rhinos in 2019 and 30 southern white rhinos in 2021. With elephants, leopards and buffalo already present, it is again a Big Five park.",
    "It is easy to reach and pleasant to visit. Kigali is two to three hours away, so you can come for a day or stay a couple of nights, and the park has far fewer vehicles than the famous parks in Kenya and Tanzania.",
    "The scenery adds to it. Open plains, acacia woodland, hills and a string of lakes give Akagera a different feel from the forests you see on a gorilla trip, which makes it a good contrast."
  ],
  "activitiesIntro": "Game drives and a boat trip are the main activities.",
  "activities": [
    {
      "icon": "🚙",
      "title": "Game drives",
      "text": "Morning and afternoon drives cover the plains and lake loops, with chances of zebra, giraffe, buffalo, antelope, elephants, rhinos and lions. Night drives are available for guests staying overnight.",
      "color": "amber"
    },
    {
      "icon": "🚤",
      "title": "Lake Ihema boat trip",
      "text": "Boat trips on Lake Ihema go past hippos, crocodiles and waterbirds. They have been listed at about US$40 per person, with several departures a day.",
      "color": "blue"
    },
    {
      "icon": "🐦",
      "title": "Birding",
      "text": "Look for the shoebill stork on the swamps and for many kingfishers, herons and eagles.",
      "color": "green"
    },
    {
      "icon": "🚶",
      "title": "Walking safaris",
      "text": "Guided walks give you a closer look at plants, tracks and small wildlife.",
      "color": "green"
    },
    {
      "icon": "🎣",
      "title": "Fishing",
      "text": "Catch-and-release fishing outings are available on Lake Shakani.",
      "color": "blue"
    },
    {
      "icon": "🏘️",
      "title": "Community visits",
      "text": "Cultural experiences near the park share local life.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1664793484534-497c51a08efb?q=80&w=800&auto=format&fit=crop",
      "alt": "Zebras on the grassland of Akagera National Park",
      "caption": "Zebras in Akagera"
    },
    {
      "src": "https://images.unsplash.com/photo-1677281786445-41e8ae2d694e?q=80&w=800&auto=format&fit=crop",
      "alt": "A group of zebras standing in a field with trees behind them",
      "caption": "Zebra herd in Akagera"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A mix of plains, wetlands and lakes.",
  "highlights": [
    {
      "icon": "🦁",
      "title": "Lions",
      "text": "Reintroduced in 2015 and now seen on the plains."
    },
    {
      "icon": "🦏",
      "title": "Rhinos",
      "text": "Both black and white rhinos live in the park."
    },
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "Herds move between the woodland and the lakes."
    },
    {
      "icon": "🦓",
      "title": "Zebras and giraffes",
      "text": "Common on the open plains."
    },
    {
      "icon": "🦛",
      "title": "Hippos and crocodiles",
      "text": "Best seen on a Lake Ihema boat trip."
    },
    {
      "icon": "🐦",
      "title": "Birdlife",
      "text": "Nearly 500 species, including the rare shoebill."
    }
  ],
  "seasonsIntro": "Akagera is open all year. Dry months are better for game viewing.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Dry season",
      "text": "Animals gather near water and the grass is short, so wildlife is easiest to see."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "Green landscapes and lots of birds, with a few showers."
    },
    {
      "months": "December to February",
      "title": "Short dry season",
      "text": "Good wildlife viewing, usually with hot, dry weather."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "The wettest period. Some tracks are muddy, but the park is quiet."
    }
  ],
  "gettingIntro": "Akagera is the easiest Rwandan park to reach from Kigali.",
  "getting": [
    {
      "icon": "🚗",
      "title": "Drive from Kigali",
      "text": "The drive takes about two to three hours. Most visitors come in through Kiyonza Gate in the south."
    },
    {
      "icon": "🗓️",
      "title": "Day trip or overnight",
      "text": "A long day trip is possible, but two days lets you see the north of the park and do a boat trip."
    },
    {
      "icon": "🎟️",
      "title": "Fees",
      "text": "Entry has been listed at US$100 per adult per day for international visitors, with lower rates for longer stays. Confirm the current price."
    },
    {
      "icon": "🚙",
      "title": "Vehicle",
      "text": "Most visitors go with a driver-guide in a 4x4. Ask your operator about vehicle and guide options."
    }
  ],
  "itineraries": [
    {
      "title": "Akagera Day Trip",
      "sub": "1 day",
      "days": [
        "Drive from Kigali, do a morning game drive, take a boat trip and return in the evening."
      ]
    },
    {
      "title": "Akagera Overnight",
      "sub": "2 days",
      "days": [
        "Drive in, afternoon game drive and sunset boat trip.",
        "Early morning game drive in the north, then return to Kigali."
      ]
    },
    {
      "title": "Gorillas and Big Five",
      "sub": "7 days",
      "days": [
        "Arrive in Kigali.",
        "Drive to Akagera.",
        "Game drives and boat trip.",
        "Return to Kigali and drive to Musanze.",
        "Gorilla trek.",
        "Rest or hike.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "There are lodges and camps both inside and outside the park.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Park lodges",
      "text": "Comfortable lodges and tented camps inside the park, with game drives close at hand."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Campsites such as Muyumbu give a budget option inside the park."
    },
    {
      "icon": "🏡",
      "title": "Outside the park",
      "text": "Guesthouses near the gate offer cheaper stays."
    }
  ],
  "prep": [
    "Bring binoculars, a hat, sunscreen and layers for cool mornings.",
    "Carry water and snacks for long game drives.",
    "Use insect repellent in the evenings and near the lakes.",
    "Keep your voice low and stay in your vehicle unless your guide says otherwise.",
    "Do not feed animals or leave the vehicle near hippos and crocodiles.",
    "Book boat trips and lodges ahead during June to September."
  ],
  "faqs": [
    {
      "q": "Is Akagera really a Big Five park?",
      "a": "Yes. Lions, leopards, elephants, buffalo and rhinos are all present after reintroductions in 2015, 2017, 2019 and 2021."
    },
    {
      "q": "How far is Akagera from Kigali?",
      "a": "About two to three hours by road."
    },
    {
      "q": "Can I do it as a day trip?",
      "a": "Yes, though staying a night gives you much more time and a second game drive."
    },
    {
      "q": "What is the boat trip like?",
      "a": "A relaxed ride on Lake Ihema past hippos, crocodiles and waterbirds, usually for about an hour."
    },
    {
      "q": "How much does it cost?",
      "a": "Entry has been listed at US$100 per adult per day for international visitors in 2026, and the boat trip at around US$40. Check current prices."
    },
    {
      "q": "When is the best time to go?",
      "a": "The dry months, June to September, give the best wildlife viewing."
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
      "href": "/guides/rwanda/nyungwe",
      "label": "Nyungwe Forest",
      "text": "Chimpanzees and the canopy walk."
    },
    {
      "href": "/guides/uganda/queen-elizabeth",
      "label": "Queen Elizabeth National Park",
      "text": "Savannah safari in Uganda."
    }
  ],
  "links": [
    {
      "label": "African Parks: Akagera",
      "href": "https://www.africanparks.org/node/64"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1664793484534-497c51a08efb?q=80&w=1600&auto=format&fit=crop",
      "alt": "Zebras standing in the grassland of Akagera National Park",
      "caption": "Akagera National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1677281786445-41e8ae2d694e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A group of zebras standing in a field with trees behind them",
      "caption": "Zebra herd in Akagera"
    },
    {
      "src": "https://images.unsplash.com/photo-1665069674630-bdbf943f7a6a?q=80&w=1600&auto=format&fit=crop",
      "alt": "A group of elephants walking down a dirt road in Akagera National Park",
      "caption": "Elephants on an Akagera track"
    },
    {
      "src": "https://images.unsplash.com/photo-1651860282296-47055c68580e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A landscape of trees and water in Akagera National Park",
      "caption": "Lake and woodland in Akagera"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1664793484534-497c51a08efb?q=80&w=900&auto=format&fit=crop",
      "alt": "Zebras on the grassland of Akagera National Park",
      "caption": "Zebras in Akagera"
    },
    {
      "src": "https://images.unsplash.com/photo-1677281786445-41e8ae2d694e?q=80&w=900&auto=format&fit=crop",
      "alt": "A group of zebras standing in a field with trees behind them",
      "caption": "Zebra herd in Akagera"
    },
    {
      "src": "https://images.unsplash.com/photo-1665069674630-bdbf943f7a6a?q=80&w=900&auto=format&fit=crop",
      "alt": "A group of elephants walking down a dirt road in Akagera National Park",
      "caption": "Elephants on an Akagera track"
    },
    {
      "src": "https://images.unsplash.com/photo-1651860282296-47055c68580e?q=80&w=900&auto=format&fit=crop",
      "alt": "A landscape of trees and water in Akagera National Park",
      "caption": "Lake and woodland in Akagera"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1665069674630-bdbf943f7a6a?q=80&w=1600&auto=format&fit=crop",
      "alt": "A group of elephants walking down a dirt road in Akagera National Park",
      "kicker": "Akagera",
      "title": "Elephants on an Akagera track"
    },
    {
      "src": "https://images.unsplash.com/photo-1651860282296-47055c68580e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A landscape of trees and water in Akagera National Park",
      "kicker": "Akagera",
      "title": "Lake and woodland in Akagera"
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
