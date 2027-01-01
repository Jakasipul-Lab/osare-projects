import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Kampala Travel Guide: Things to Do, Kasubi Tombs, Food & Transport | OSARE",
  description: "Plan Kampala, Uganda: Kasubi Tombs, the National Mosque, Namugongo, Owino Market, food, areas to stay, transport and trips to Entebbe, Jinja, Nairobi and Kigali.",
  path: '/guides/uganda/kampala',
})

const d = {
  "name": "Kampala",
  "shortName": "Kampala",
  "intro": "Uganda's capital is a city of hills, markets, music and royal history. Climb the National Mosque minaret for the view, visit the Buganda royal tombs, eat a Rolex on the street and use Kampala as the starting point for the rest of Uganda.",
  "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Kampala_sunset_20221101.jpg?width=1600",
  "heroAlt": "Sunset over Kampala seen from the minaret of the Uganda National Mosque",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Central Uganda, spread over hills north of Lake Victoria"
    },
    {
      "icon": "✈️",
      "title": "Airport",
      "value": "Entebbe International Airport, by road from Kampala"
    },
    {
      "icon": "👑",
      "title": "Kasubi Tombs",
      "value": "Buganda royal tombs, a UNESCO World Heritage site"
    },
    {
      "icon": "🕌",
      "title": "National Mosque",
      "value": "50.5 m minaret with 272 steps and a city view"
    },
    {
      "icon": "⛪",
      "title": "Namugongo",
      "value": "Martyrs' Shrine, about 15 km out of the city"
    },
    {
      "icon": "🏛️",
      "title": "Uganda Museum",
      "value": "Founded in 1908, the oldest museum in East Africa"
    },
    {
      "icon": "🗣️",
      "title": "Language and money",
      "value": "English and Luganda; Ugandan shilling (UGX)"
    },
    {
      "icon": "☀️",
      "title": "Drier months",
      "value": "December to February and June to August"
    }
  ],
  "why": [
    "Kampala is busy, green and very Ugandan. It is spread over a series of hills, with markets, restaurants, music venues, religious sites and areas with very different characters. It is also the capital of the Buganda Kingdom, so royal history sits next to modern business districts.",
    "The big sights are easy to combine in a day. The Uganda National Mosque, formerly the Gaddafi Mosque, stands on Old Kampala Hill and has a minaret you can climb for a view over the whole city. The Kasubi Tombs hold the Buganda kings, and the Namugongo shrine commemorates the Uganda Martyrs who were executed in the 1880s.",
    "Food is a reason to stay longer. Try matoke (cooking bananas), groundnut sauce, grilled meat, fresh fish from Lake Victoria and the Rolex, a chapati rolled around an omelette that is Uganda's favourite street snack. Uganda is also well known for its coffee.",
    "Kampala is also the hub for onward travel. Gorilla and chimp trips, Jinja and the Nile, Murchison Falls, and buses to Nairobi and Kigali all start here."
  ],
  "activitiesIntro": "The places most visitors see in one to three days.",
  "activities": [
    {
      "icon": "🕌",
      "title": "Uganda National Mosque",
      "text": "Climb the minaret for a 360-degree view. Dress modestly and ask about tour times.",
      "color": "amber"
    },
    {
      "icon": "👑",
      "title": "Kasubi Tombs",
      "text": "A UNESCO site on Kasubi Hill with the tombs of Buganda kings. It was rebuilt after a fire, so ask your operator whether it is open.",
      "color": "green"
    },
    {
      "icon": "⛪",
      "title": "Namugongo Martyrs' Shrine",
      "text": "A round church modelled on a hut, with 22 copper pillars. Pilgrims gather here each year on Martyrs' Day, 3 June.",
      "color": "blue"
    },
    {
      "icon": "🛍️",
      "title": "Owino Market",
      "text": "The city's biggest and busiest market, officially St. Balikuddembe Market. Go with a guide and keep your things close.",
      "color": "amber"
    },
    {
      "icon": "🏛️",
      "title": "Uganda Museum",
      "text": "East Africa's oldest museum, with history and culture exhibits. Check that it is open before you go.",
      "color": "green"
    },
    {
      "icon": "⛪",
      "title": "Namirembe and Rubaga cathedrals",
      "text": "Two hilltop cathedrals with views. Namirembe is the oldest cathedral in Uganda.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kampala_Kasubi_Tombs.jpg?width=1200",
      "alt": "The thatched Kasubi Tombs in Kampala",
      "caption": "The Kasubi Tombs in 2007, before the 2010 fire. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/BahaiTempleKampala.JPG?width=1200",
      "alt": "The Bahá'í House of Worship on Kikaaya Hill in Kampala",
      "caption": "The Bahá'í House of Worship on Kikaaya Hill. Photo: NicholasJB, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Lubaga_cathedral.jpg?width=1200",
      "alt": "Rubaga Cathedral in Kampala",
      "caption": "Rubaga (Lubaga) Cathedral. Photo: Wikimedia Commons"
    }
  ],
  "highlightsTitle": "Kampala's Neighbourhoods",
  "highlightsIntro": "Different sides of the city, useful when you choose where to stay.",
  "highlights": [
    {
      "icon": "🏙️",
      "title": "Central Kampala",
      "text": "The busy heart of the city with shops, offices and markets."
    },
    {
      "icon": "🌳",
      "title": "Kololo",
      "text": "Greener and quieter, with embassies, hotels and restaurants."
    },
    {
      "icon": "🍽️",
      "title": "Ntinda",
      "text": "A lively area for restaurants, businesses and local life."
    },
    {
      "icon": "☕",
      "title": "Kisementi",
      "text": "Cafés, shopping and restaurants."
    },
    {
      "icon": "🌅",
      "title": "Muyenga",
      "text": "A hillside area with views and a relaxed feel."
    },
    {
      "icon": "🏢",
      "title": "Bugolobi",
      "text": "A modern commercial and residential area with restaurants."
    }
  ],
  "seasonsIntro": "Kampala has two rainy seasons, and you can visit all year. December to February and June to August are the drier times.",
  "seasons": [
    {
      "months": "December to February",
      "title": "Dry and warm",
      "text": "A good time for sightseeing and for onward trips to the parks."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "Heavy showers and traffic delays. Fewer visitors and lower prices."
    },
    {
      "months": "June to August",
      "title": "Second dry season",
      "text": "Drier weather. Martyrs' Day at Namugongo on 3 June draws huge crowds."
    },
    {
      "months": "September to November",
      "title": "Short rains",
      "text": "Showers are common, usually in the afternoon."
    }
  ],
  "gettingIntro": "Most visitors arrive at Entebbe and reach Kampala by road.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Entebbe International Airport is the main entry point. Ask your hotel for a transfer or book a driver in advance."
    },
    {
      "icon": "🏍️",
      "title": "Around the city",
      "text": "Boda bodas (motorcycle taxis), taxis and ride apps are widely used. Traffic is heavy at rush hour."
    },
    {
      "icon": "🚌",
      "title": "Long-distance buses",
      "text": "Buses run from Kampala to Jinja, Nairobi, Kigali and other cities."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most visitors apply for an e-visa online at visas.immigration.go.ug. Check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Kampala in One Day",
      "sub": "1 day",
      "days": [
        "Morning at the Uganda National Mosque and the minaret view.",
        "Lunch with a Rolex or matoke and a walk through a market.",
        "Afternoon at the Kasubi Tombs or a cathedral, then dinner in Kololo."
      ]
    },
    {
      "title": "City and Surroundings",
      "sub": "3 days",
      "days": [
        "Mosque, Old Kampala and Owino Market.",
        "Kasubi Tombs, Namirembe and Rubaga cathedrals.",
        "Namugongo shrine, then a lake day trip toward Entebbe."
      ]
    },
    {
      "title": "Kampala and Beyond",
      "sub": "7 days",
      "days": [
        "Arrive at Entebbe and settle in Kampala.",
        "City day: mosque, tombs and markets.",
        "Drive to Jinja for the source of the Nile.",
        "Rafting or a boat trip at Jinja.",
        "Return to Kampala.",
        "Onward to a national park by road or flight.",
        "Depart from Entebbe."
      ]
    }
  ],
  "stayIntro": "Choose the area that suits your trip.",
  "stay": [
    {
      "icon": "🌳",
      "title": "Kololo",
      "text": "Quiet and green, close to restaurants and embassies."
    },
    {
      "icon": "🏙️",
      "title": "Central Kampala",
      "text": "Close to markets and business, but noisy."
    },
    {
      "icon": "🌅",
      "title": "Muyenga and Bugolobi",
      "text": "Relaxed hillside and residential areas with good food."
    }
  ],
  "prep": [
    "Dress modestly at the mosque, cathedrals and shrines. Women may be given a scarf at the mosque.",
    "Agree the fare before a boda boda ride and wear a helmet if offered.",
    "Keep valuables out of sight in markets and crowds.",
    "Use ride apps or trusted drivers at night.",
    "Take malaria tablets and insect repellent. Ask your doctor about vaccinations.",
    "Carry some Ugandan shillings for markets and street food."
  ],
  "faqs": [
    {
      "q": "How many days do I need in Kampala?",
      "a": "One day covers the mosque, a market and one cultural site. Two to three days lets you add Namugongo, the cathedrals and a day trip."
    },
    {
      "q": "What is the Gaddafi Mosque?",
      "a": "The Uganda National Mosque on Old Kampala Hill. It was begun in 1972, finished in the 2000s with funds from Libya and renamed in 2013. Visitors can climb the minaret for a city view."
    },
    {
      "q": "What are the Kasubi Tombs?",
      "a": "The burial place of the Buganda kings, listed by UNESCO. The main building was damaged by fire in 2010, so check with your operator whether it is open."
    },
    {
      "q": "What should I eat in Kampala?",
      "a": "Matoke, groundnut sauce, grilled meat, fresh fish and a Rolex, a chapati wrapped around an omelette."
    },
    {
      "q": "How do I get from Entebbe to Kampala?",
      "a": "By road, either by hotel transfer, taxi or a pre-booked driver. Allow extra time at rush hour."
    },
    {
      "q": "Where can I go from Kampala?",
      "a": "Jinja and the Nile, Entebbe, Murchison Falls, Bwindi and Queen Elizabeth National Park, or by bus to Nairobi and Kigali."
    }
  ],
  "related": [
    {
      "href": "/guides/uganda",
      "label": "Uganda Travel Guide",
      "text": "Gorillas, the Nile and the national parks."
    },
    {
      "href": "/guides/uganda/jinja",
      "label": "Jinja",
      "text": "The source of the Nile and adventure sports."
    },
    {
      "href": "/guides/uganda/bwindi",
      "label": "Bwindi",
      "text": "Gorilla trekking in the forest."
    },
    {
      "href": "/guides/uganda/murchison-falls",
      "label": "Murchison Falls",
      "text": "Big waterfall and safari on the Nile."
    }
  ],
  "links": [
    {
      "label": "Uganda Tourism Board",
      "href": "https://www.visituganda.com"
    },
    {
      "label": "Uganda e-Visa (Immigration)",
      "href": "https://visas.immigration.go.ug"
    },
    {
      "label": "Uganda Wildlife Authority",
      "href": "https://www.ugandawildlife.org"
    }
  ],
  "slides": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kampala_sunset_20221101.jpg?width=1600",
      "alt": "Sunset over Kampala seen from the minaret of the Uganda National Mosque",
      "caption": "Kampala"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kampala_Kasubi_Tombs.jpg?width=1200",
      "alt": "The thatched Kasubi Tombs in Kampala",
      "caption": "The Kasubi Tombs in 2007, before the 2010 fire. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/BahaiTempleKampala.JPG?width=1200",
      "alt": "The Bahá'í House of Worship on Kikaaya Hill in Kampala",
      "caption": "The Bahá'í House of Worship on Kikaaya Hill. Photo: NicholasJB, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Lubaga_cathedral.jpg?width=1200",
      "alt": "Rubaga Cathedral in Kampala",
      "caption": "Rubaga (Lubaga) Cathedral. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Namirembe_Cathedral_Image19.jpg?width=1200",
      "alt": "Namirembe Cathedral on its hill in Kampala",
      "caption": "Namirembe Cathedral, the oldest cathedral in Uganda. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Laika_ac_Gaddafi_National_Mosque,_Kampala_(6693328097).jpg?width=1200",
      "alt": "The Uganda National Mosque on Old Kampala Hill",
      "caption": "The Uganda National Mosque on Old Kampala Hill. Photo: Laika ac, Wikimedia Commons, CC BY-SA 2.0"
    }
  ],
  "gallery": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Kampala_Kasubi_Tombs.jpg?width=1200",
      "alt": "The thatched Kasubi Tombs in Kampala",
      "caption": "The Kasubi Tombs in 2007, before the 2010 fire. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/BahaiTempleKampala.JPG?width=1200",
      "alt": "The Bahá'í House of Worship on Kikaaya Hill in Kampala",
      "caption": "The Bahá'í House of Worship on Kikaaya Hill. Photo: NicholasJB, Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Lubaga_cathedral.jpg?width=1200",
      "alt": "Rubaga Cathedral in Kampala",
      "caption": "Rubaga (Lubaga) Cathedral. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Namirembe_Cathedral_Image19.jpg?width=1200",
      "alt": "Namirembe Cathedral on its hill in Kampala",
      "caption": "Namirembe Cathedral, the oldest cathedral in Uganda. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Laika_ac_Gaddafi_National_Mosque,_Kampala_(6693328097).jpg?width=1200",
      "alt": "The Uganda National Mosque on Old Kampala Hill",
      "caption": "The Uganda National Mosque on Old Kampala Hill. Photo: Laika ac, Wikimedia Commons, CC BY-SA 2.0"
    }
  ],
  "bands": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Namirembe_Cathedral_Image19.jpg?width=1200",
      "alt": "Namirembe Cathedral on its hill in Kampala",
      "kicker": "Kampala",
      "title": "Namirembe Cathedral, the oldest cathedral in Uganda. Photo: Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Laika_ac_Gaddafi_National_Mosque,_Kampala_(6693328097).jpg?width=1200",
      "alt": "The Uganda National Mosque on Old Kampala Hill",
      "kicker": "Kampala",
      "title": "The Uganda National Mosque on Old Kampala Hill. Photo: Laika ac, Wikimedia Commons, CC BY-SA 2.0"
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
              href="/guides/uganda"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Uganda Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Uganda Destination Guide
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
          <GuideTripCta country="Uganda" links={d.links} />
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
              href="/guides/uganda"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Uganda Travel Guide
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
            href="/guides/uganda"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Uganda Travel Guide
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
