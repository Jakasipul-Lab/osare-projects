import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kisumu Travel Guide: Lake Victoria, Kit Mikayi & Kakamega Forest | OSARE",
  description: "Plan a trip to Kisumu in Kenya: Lake Victoria sunsets, Hippo Point, Impala Sanctuary, Kit Mikayi, Ndere Island and Kakamega Forest, with how to get there and when to go.",
  path: '/guides/kenya/kisumu',
})

const d = {
  "name": "Kisumu",
  "shortName": "Kisumu",
  "intro": "Kisumu is a port city on Lake Victoria in western Kenya. It is a base for sunsets over Africa’s largest lake, fishing villages, a lakeside wildlife sanctuary, the balancing rocks of Kit Mikayi, birdlife on Ndere Island and the rainforest at Kakamega.",
  "heroImage": "https://images.unsplash.com/photo-1751561484224-71ecfb3086d9?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Fishermen sailing a boat on Lake Victoria at Kisumu, Kenya",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Western Kenya, on the shore of Lake Victoria"
    },
    {
      "icon": "✈️",
      "title": "Airport",
      "value": "Kisumu International Airport, with flights from Nairobi and Mombasa"
    },
    {
      "icon": "🚗",
      "title": "From Nairobi",
      "value": "About 355 km north-west by road"
    },
    {
      "icon": "⛰️",
      "title": "Altitude",
      "value": "About 1,131 m above sea level"
    },
    {
      "icon": "🌅",
      "title": "Famous for",
      "value": "Lake sunsets and fishing villages"
    },
    {
      "icon": "🪨",
      "title": "Kit Mikayi",
      "value": "About 29 km west of the city"
    },
    {
      "icon": "🌳",
      "title": "Kakamega",
      "value": "Kenya’s only tropical rainforest"
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "value": "Most visitors need an electronic travel authorisation (eTA), applied for online before travel. Check the official Kenya eTA website for your nationality."
    }
  ],
  "why": [
    "Kisumu is a relaxed lakeside city with a very different feel from the coast or the Mara. The lake, the Luo culture and the fishing villages are the main draw, and most sights are within an hour of the city.",
    "Within a short drive you can watch the sunset at Hippo Point, walk with impalas beside the water, climb among the boulders at Kit Mikayi and take a boat to a bird island. Kakamega Forest adds a full rainforest day or overnight trip.",
    "Kisumu also fits well into a longer Kenya journey, for example between Nairobi and the Maasai Mara, or on the way to Uganda."
  ],
  "activitiesIntro": "Most visitors spend two or three days.",
  "activities": [
    {
      "icon": "🌅",
      "title": "Lake sunset",
      "text": "Watch the sun go down over Lake Victoria at Hippo Point.",
      "color": "amber"
    },
    {
      "icon": "🎣",
      "title": "Dunga fishing village",
      "text": "See colourful boats and the morning catch.",
      "color": "blue"
    },
    {
      "icon": "🦌",
      "title": "Impala Sanctuary",
      "text": "Walk lakeshore trails with impalas and zebras.",
      "color": "green"
    },
    {
      "icon": "🪨",
      "title": "Kit Mikayi",
      "text": "Visit the sacred balancing rocks.",
      "color": "amber"
    },
    {
      "icon": "🐦",
      "title": "Ndere Island",
      "text": "Take a boat to a bird island.",
      "color": "blue"
    },
    {
      "icon": "🌳",
      "title": "Kakamega Forest",
      "text": "Walk through Kenya’s only tropical rainforest.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1751561484224-71ecfb3086d9?q=80&w=800&auto=format&fit=crop",
      "alt": "Fishermen sailing a boat on Lake Victoria at Kisumu, Kenya",
      "caption": "Fishing boat on Lake Victoria"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kit-Mikayi.JPG?width=1200",
      "alt": "Kit Mikayi, a stack of balancing rocks near Kisumu, Kenya",
      "caption": "Kit Mikayi near Kisumu. Photo: Valerius Tygart, CC BY-SA 3.0, via Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1751568928692-29cd75fe607f?q=80&w=800&auto=format&fit=crop",
      "alt": "A boat sailing into the sunset at Dunga Beach, Kisumu",
      "caption": "Sunset at Dunga Beach"
    },
    {
      "src": "https://images.unsplash.com/photo-1737748932065-72ad714316b2?q=80&w=800&auto=format&fit=crop",
      "alt": "A sailboat on Lake Victoria at Kisumu, Kenya",
      "caption": "Sailing on Lake Victoria"
    },
    {
      "src": "https://images.unsplash.com/photo-1708515944258-5e21aa75ccca?q=80&w=800&auto=format&fit=crop",
      "alt": "Green forest and a trail in Kakamega Forest National Reserve",
      "caption": "Kakamega Forest"
    },
    {
      "src": "https://images.unsplash.com/photo-1708674971811-02cbb4dfa51b?q=80&w=800&auto=format&fit=crop",
      "alt": "A group of people walking along a path in Kakamega Forest",
      "caption": "Walking a forest path"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The sights most visitors include.",
  "highlights": [
    {
      "icon": "🌅",
      "title": "Hippo Point and Dunga",
      "text": "Sunsets and fishing boats."
    },
    {
      "icon": "🦌",
      "title": "Kisumu Impala Sanctuary",
      "text": "A lakeshore walk."
    },
    {
      "icon": "🪨",
      "title": "Kit Mikayi",
      "text": "Balancing rocks."
    },
    {
      "icon": "🐦",
      "title": "Ndere Island",
      "text": "Birds and monkeys."
    },
    {
      "icon": "🌳",
      "title": "Kakamega Forest",
      "text": "Rainforest wildlife."
    },
    {
      "icon": "🏛️",
      "title": "Kisumu Museum",
      "text": "Luo culture and lake life."
    }
  ],
  "seasonsIntro": "June to September and December to February are the drier, more comfortable months.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Drier months",
      "text": "Generally the best weather for sightseeing, boat trips and the forest."
    },
    {
      "months": "December to February",
      "title": "Warm and dry",
      "text": "Hot, sunny days and clear sunsets over the lake."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "Heavier rain and humid days. Green scenery, but muddy roads and forest paths."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "Showers are common, often in the afternoon or evening."
    }
  ],
  "gettingIntro": "Fly or drive from Nairobi.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Kisumu International Airport has regular flights from Nairobi and Mombasa."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Kisumu is about 355 km north-west of Nairobi. Allow a full day by road."
    },
    {
      "icon": "⛴️",
      "title": "By lake",
      "text": "Ferries link Kisumu with Kendu Bay, Homa Bay and Mbita, so Kisumu connects to the Homa Bay area."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most visitors need an electronic travel authorisation (eTA), applied for online before travel. Check the official Kenya eTA website for your nationality."
    }
  ],
  "itineraries": [
    {
      "title": "Kisumu Weekend",
      "sub": "2 days",
      "days": [
        "Impala Sanctuary, Hippo Point sunset.",
        "Dunga village and a lake boat trip."
      ]
    },
    {
      "title": "Kisumu and Kit Mikayi",
      "sub": "3 days",
      "days": [
        "Arrive and see Hippo Point at sunset.",
        "Kit Mikayi and Impala Sanctuary.",
        "Dunga fishing village and depart."
      ]
    },
    {
      "title": "Lake and Forest",
      "sub": "5 days",
      "days": [
        "Arrive in Kisumu and see the sunset.",
        "Impala Sanctuary and the museum.",
        "Kit Mikayi.",
        "Kakamega Forest.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Hotels and lodges around the lakeshore and the city centre.",
  "stay": [
    {
      "icon": "🏨",
      "title": "City hotels",
      "text": "In Milimani and the centre, close to restaurants."
    },
    {
      "icon": "🌿",
      "title": "Lakeshore lodges",
      "text": "Near Hippo Point and the Impala Sanctuary."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "At the Impala Sanctuary and Hippo Point."
    }
  ],
  "prep": [
    "Check the Kenya eTA and health entry rules before you book.",
    "Ask your doctor about malaria prevention.",
    "Bring insect repellent and sun protection.",
    "Carry some cash for small entry and boat costs.",
    "Take a light rain jacket, especially from March to May.",
    "Book boat trips and guides through a local operator."
  ],
  "faqs": [
    {
      "q": "What is Kisumu best known for?",
      "a": "Lake Victoria, its fishing villages, sunsets and the Luo culture."
    },
    {
      "q": "How many days do I need in Kisumu?",
      "a": "Two or three days cover the main sights, and a fourth day adds Kakamega Forest."
    },
    {
      "q": "How do I get to Kisumu?",
      "a": "Fly from Nairobi or Mombasa, or drive about 355 km from Nairobi."
    },
    {
      "q": "What is the best time to visit?",
      "a": "June to September and December to February are drier."
    },
    {
      "q": "Do I need a visa?",
      "a": "Most visitors need an electronic travel authorisation (eTA), applied for online before travel. Check the official Kenya eTA website for your nationality."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "operatorsTitle": "Tour Operators Around Kisumu and Homa Bay",
  "operatorsIntro": "Local operators who can plan your lake, forest and village trips.",
  "operators": [
    {
      "name": "Zaira Tours Travel Co. Ltd",
      "tag": "Safari tour operator",
      "town": "Kisumu",
      "text": "Safari and local trips from Kisumu.",
      "href": "/safari/zaira-tours-travel-co-ltd-zaira-tours-travel-co-ltd-05dda753",
      "price": ""
    },
    {
      "name": "Lukundo Safaris",
      "tag": "Safari operator",
      "town": "Homa Bay",
      "text": "Safari trips from Homa Bay, close to Ruma National Park and Lake Victoria.",
      "href": "/safari/lukundo-safaris-lukundo-safaris-98928cad",
      "price": ""
    },
    {
      "name": "Calvin Tours and Safaris Ltd",
      "tag": "Tour company",
      "town": "Kisumu",
      "text": "Local and international air ticketing and tours from Kisumu.",
      "href": "/safari/calvin-tours-and-safaris-ltd-calvin-tours-and-safaris-ltd-6fbd99b8",
      "price": ""
    }
  ],
  "operatorsNote": "More operators in Kisumu and Homa Bay are being added.",
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1737748932065-72ad714316b2?q=80&w=1600&auto=format&fit=crop",
      "alt": "A sailboat on Lake Victoria at Kisumu, Kenya",
      "kicker": "Lake Victoria",
      "title": "Africa’s largest lake on your doorstep"
    },
    {
      "src": "https://images.unsplash.com/photo-1708515944258-5e21aa75ccca?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green forest and a trail in Kakamega Forest National Reserve",
      "kicker": "Kakamega Forest",
      "title": "A rainforest a short drive away"
    }
  ],
  "related": [
    {
      "href": "/guides/kenya/kisumu/hippo-point-dunga",
      "label": "Hippo Point and Dunga",
      "text": "Sunsets, fishing boats and a wetland boardwalk."
    },
    {
      "href": "/guides/kenya/kisumu/kisumu-impala-sanctuary",
      "label": "Kisumu Impala Sanctuary",
      "text": "A lakeshore walk with impalas and birds."
    },
    {
      "href": "/guides/kenya/kisumu/kit-mikayi",
      "label": "Kit Mikayi",
      "text": "The sacred balancing rocks of the Luo."
    },
    {
      "href": "/guides/kenya/kisumu/kakamega-forest",
      "label": "Kakamega Forest",
      "text": "Kenya’s only tropical rainforest."
    }
  ],
  "links": []
}

export default function Page() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="relative isolate flex min-h-[85vh] items-end overflow-hidden bg-green-950 text-white">
        {d.heroImage && (
          <img
            src={d.heroImage}
            alt={d.heroAlt}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-950/60 via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-28 sm:pb-20">
          <div className="max-w-4xl">
            <Link
              href="/guides/kenya"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Kenya Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Kisumu Travel Guide
            </p>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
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
                See Trips & Stays
              </a>
              <a
                href="#faq"
                className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 font-semibold backdrop-blur hover:bg-white/20"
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

        {/* Trips and stays (moved up) */}
        <div id="trips-stays" className="mb-14 scroll-mt-6">
          <GuideTripCta country="Kenya" links={d.links} />
        </div>

        {d.operators && d.operators.length > 0 && (
          <section id="local-operators" className="mb-14 scroll-mt-6">
            <SectionHeading icon="🧭" title={d.operatorsTitle} />
            <p className="mb-6 text-gray-600">{d.operatorsIntro}</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {d.operators.map((o) => (
                <a
                  key={o.href}
                  href={o.href}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
                >
                  <div className="flex h-28 items-center justify-center bg-gradient-to-br from-green-800 to-green-600 text-5xl font-extrabold text-white/90">
                    {o.name.charAt(0)}
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wide text-orange-600">
                      {o.tag}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-gray-900">{o.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">📍 {o.town}</p>
                    <p className="mt-2 text-sm text-gray-600">{o.text}</p>
                    {o.price && (
                      <p className="mt-3 text-sm font-bold text-green-700">From {o.price}</p>
                    )}
                    <span className="mt-4 inline-block rounded-xl bg-green-700 px-4 py-2 text-sm font-bold text-white group-hover:bg-green-800">
                      Request a quote
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-gray-500">{d.operatorsNote}</p>
          </section>
        )}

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
              href="/guides/kenya"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Kenya Travel Guide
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
            href="/guides/kenya"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Kenya Travel Guide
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
