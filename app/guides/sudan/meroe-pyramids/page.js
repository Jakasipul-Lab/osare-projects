import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Mero\u00eb Pyramids Sudan: Guide to the World\u2019s Largest Pyramid Field | OSARE",
  description: "Visit the Mero\u00eb pyramids in Sudan: more than 200 Kushite pyramids, UNESCO status, Naqa, Musawwarat, getting there from Khartoum and the best time.",
  path: '/guides/sudan/meroe-pyramids',
})

const d = {
  "name": "Meroë Pyramids",
  "shortName": "Meroë",
  "intro": "Meroë was the capital of the Kingdom of Kush, and its royal cemeteries hold the largest group of pyramids in the world. The steep, narrow pyramids rise from the desert on a ridge above the Nile, with few visitors and a very different feel from Giza.",
  "heroImage": "https://images.unsplash.com/photo-1572797014531-848668d68478?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Ancient stone pyramids in the desert at Meroë, Sudan",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "East bank of the Nile in northern Sudan, near the village of Begrawiya"
    },
    {
      "icon": "🔺",
      "title": "Pyramids",
      "value": "More than 200 across Meroë and the royal cemeteries"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Archaeological Sites of the Island of Meroë, which includes Naqa and Musawwarat es-Sufra"
    },
    {
      "icon": "👑",
      "title": "North cemetery",
      "value": "41 tombs, 38 belonging to rulers from about 250 BC to AD 320"
    },
    {
      "icon": "📏",
      "title": "Style",
      "value": "Smaller and steeper than Egyptian pyramids"
    },
    {
      "icon": "🚗",
      "title": "From Khartoum",
      "value": "Roughly 3 to 4 hours by road"
    },
    {
      "icon": "⏱️",
      "title": "Visit time",
      "value": "Half a day to a full day"
    },
    {
      "icon": "☀️",
      "title": "Best time",
      "value": "Sunrise or late afternoon, November to February"
    }
  ],
  "why": [
    "Meroë is the best-preserved pyramid field in Sudan. The pyramids sit in three main cemeteries, and the northern group on a ridge is the one most people photograph at sunrise.",
    "Unlike Egypt, you can wander among them almost alone. The Kushite kings and queens were buried beneath these pyramids, and many chapels still carry carved scenes.",
    "The pyramids are part of a wider story. Meroë was a great city of the Kingdom of Kush, and nearby sites like Naqa and Musawwarat es-Sufra add temples and a great walled enclosure."
  ],
  "activitiesIntro": "Plan sunrise or sunset at the pyramids, and add the nearby temple sites.",
  "activities": [
    {
      "icon": "🌅",
      "title": "Sunrise at the north cemetery",
      "text": "Walk up to the northern group at dawn, when the light is soft and the dunes are empty.",
      "color": "amber"
    },
    {
      "icon": "🔺",
      "title": "South and west cemeteries",
      "text": "Visit the other pyramid fields and compare their styles.",
      "color": "green"
    },
    {
      "icon": "🏛️",
      "title": "Royal city ruins",
      "text": "Explore what remains of the city of Meroë, including the royal baths.",
      "color": "blue"
    },
    {
      "icon": "🦁",
      "title": "Naqa",
      "text": "See the Lion Temple at Naqa, dedicated to the lion god Apedemak.",
      "color": "amber"
    },
    {
      "icon": "🏺",
      "title": "Musawwarat es-Sufra",
      "text": "Visit the Great Enclosure, a maze of walls and ramps in the desert.",
      "color": "green"
    },
    {
      "icon": "🐪",
      "title": "Camel ride",
      "text": "Ride a camel between the pyramid groups.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1572797014531-848668d68478?q=80&w=800&auto=format&fit=crop",
      "alt": "Ancient stone pyramids in the Meroë desert",
      "caption": "Pyramids in the Meroë desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=800&auto=format&fit=crop",
      "alt": "The Pyramids of Meroë (West) at Kabushiya",
      "caption": "The western pyramids at Kabushiya"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Pyramids, temples and desert views.",
  "highlights": [
    {
      "icon": "🔺",
      "title": "Steep pyramids",
      "text": "Narrow, tall pyramids built for Kushite kings and queens."
    },
    {
      "icon": "🏛️",
      "title": "Funeral chapels",
      "text": "Carved scenes on the pyramid chapels."
    },
    {
      "icon": "🦁",
      "title": "Naqa Lion Temple",
      "text": "A temple of the lion god."
    },
    {
      "icon": "🏺",
      "title": "Great Enclosure",
      "text": "A walled complex at Musawwarat es-Sufra."
    },
    {
      "icon": "🌅",
      "title": "Desert light",
      "text": "Sunrise and sunset colours on the stone."
    },
    {
      "icon": "🌾",
      "title": "Nile fields",
      "text": "The green Nile valley beside the desert."
    }
  ],
  "seasonsIntro": "Visit in the cooler months, and go early or late in the day.",
  "seasons": [
    {
      "months": "November to February",
      "title": "Cool season",
      "text": "The best time for the pyramids, with comfortable days and cool nights for sunrise and sunset visits."
    },
    {
      "months": "March to April",
      "title": "Warming up",
      "text": "Hotter days on open desert with little shade. Go at dawn and late afternoon."
    },
    {
      "months": "May to September",
      "title": "Very hot",
      "text": "Extreme heat at the pyramids, with dust storms and few visitors. Midday sightseeing is hard."
    },
    {
      "months": "October",
      "title": "Shoulder month",
      "text": "Temperatures ease and the desert becomes comfortable again."
    }
  ],
  "gettingIntro": "Meroë lies north-east of Khartoum, and most visitors go with a driver-guide.",
  "getting": [
    {
      "icon": "🚗",
      "title": "From Khartoum",
      "text": "About 3 to 4 hours by road, usually as an overnight trip."
    },
    {
      "icon": "⛺",
      "title": "Camp or rest house",
      "text": "Stay near the pyramids so you can be there at sunrise."
    },
    {
      "icon": "🧭",
      "title": "Guide",
      "text": "A local guide explains the chapels and the history."
    },
    {
      "icon": "🏜️",
      "title": "Nearby sites",
      "text": "Naqa and Musawwarat es-Sufra are reached by desert tracks from the Meroë area."
    }
  ],
  "itineraries": [
    {
      "title": "Meroë Overnight",
      "sub": "2 days",
      "days": [
        "Drive from Khartoum and watch sunset at the pyramids.",
        "Sunrise at the north cemetery, then return."
      ]
    },
    {
      "title": "Meroë, Naqa and Musawwarat",
      "sub": "3 days",
      "days": [
        "Drive to Meroë and visit the south cemetery.",
        "Sunrise at the north cemetery, then Naqa and Musawwarat.",
        "Return to Khartoum."
      ]
    },
    {
      "title": "Pyramid Trail",
      "sub": "6 days",
      "days": [
        "Arrive in Khartoum.",
        "Drive to Meroë.",
        "Naqa and Musawwarat.",
        "Drive towards Karima.",
        "Jebel Barkal and Nuri.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Facilities are simple and close to the sites.",
  "stay": [
    {
      "icon": "🏡",
      "title": "Rest houses",
      "text": "Simple rooms near the pyramids."
    },
    {
      "icon": "⛺",
      "title": "Desert camp",
      "text": "Tents arranged by your operator."
    },
    {
      "icon": "🏨",
      "title": "Khartoum hotels",
      "text": "Base yourself in the city and go as a long trip."
    }
  ],
  "prep": [
    "Bring a hat, sun cream and plenty of water.",
    "Wear sturdy shoes for the sand.",
    "Dress modestly.",
    "Bring a head scarf for wind and dust.",
    "Carry cash for site fees and tips.",
    "Ask your guide where photography is allowed."
  ],
  "faqs": [
    {
      "q": "How many pyramids are at Meroë?",
      "a": "There are more than 200 pyramids across the Kushite royal cemeteries, with Meroë the largest group."
    },
    {
      "q": "Are they like the Egyptian pyramids?",
      "a": "They are smaller and much steeper, and the burial chambers lie beneath them."
    },
    {
      "q": "Who built them?",
      "a": "The kings and queens of the Kingdom of Kush."
    },
    {
      "q": "How long should I stay?",
      "a": "One night near the pyramids lets you see them at sunset and sunrise."
    },
    {
      "q": "Is it a UNESCO site?",
      "a": "Yes. It is listed with Naqa and Musawwarat es-Sufra."
    },
    {
      "q": "What is the best time of day?",
      "a": "Sunrise and late afternoon."
    }
  ],
  "related": [
    {
      "href": "/guides/sudan",
      "label": "Sudan Travel Guide",
      "text": "The whole country at a glance."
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
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1572797014531-848668d68478?q=80&w=1600&auto=format&fit=crop",
      "alt": "Ancient stone pyramids in the desert at Meroë, Sudan",
      "caption": "Meroë Pyramids"
    },
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=1600&auto=format&fit=crop",
      "alt": "The Pyramids of Meroë (West) at Kabushiya",
      "caption": "The western pyramids at Kabushiya"
    },
    {
      "src": "https://images.unsplash.com/photo-1764685761993-4bbb0cf4ba49?q=80&w=1600&auto=format&fit=crop",
      "alt": "Ancient pyramids in a vast desert landscape near Merowe",
      "caption": "Ancient pyramids in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1764685762015-64e977de2be6?q=80&w=1600&auto=format&fit=crop",
      "alt": "Ancient stone lion statues in a desert landscape",
      "caption": "Stone lions in the desert"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1572797014531-848668d68478?q=80&w=900&auto=format&fit=crop",
      "alt": "Ancient stone pyramids in the Meroë desert",
      "caption": "Pyramids in the Meroë desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=900&auto=format&fit=crop",
      "alt": "The Pyramids of Meroë (West) at Kabushiya",
      "caption": "The western pyramids at Kabushiya"
    },
    {
      "src": "https://images.unsplash.com/photo-1764685761993-4bbb0cf4ba49?q=80&w=900&auto=format&fit=crop",
      "alt": "Ancient pyramids in a vast desert landscape near Merowe",
      "caption": "Ancient pyramids in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1764685762015-64e977de2be6?q=80&w=900&auto=format&fit=crop",
      "alt": "Ancient stone lion statues in a desert landscape",
      "caption": "Stone lions in the desert"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1764685761993-4bbb0cf4ba49?q=80&w=1600&auto=format&fit=crop",
      "alt": "Ancient pyramids in a vast desert landscape near Merowe",
      "kicker": "Meroë",
      "title": "Ancient pyramids in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1764685762015-64e977de2be6?q=80&w=1600&auto=format&fit=crop",
      "alt": "Ancient stone lion statues in a desert landscape",
      "kicker": "Meroë",
      "title": "Stone lions in the desert"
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
