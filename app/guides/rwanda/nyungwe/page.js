import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Nyungwe Forest National Park Guide: Chimpanzee Trekking & Canopy Walk | OSARE",
  description: "Plan a trip to Nyungwe Forest National Park in Rwanda: chimpanzee trekking, the canopy walkway, colobus monkeys, how to get there, best time and itineraries.",
  path: '/guides/rwanda/nyungwe',
})

const d = {
  "name": "Nyungwe Forest National Park",
  "shortName": "Nyungwe",
  "intro": "Nyungwe is Rwanda’s great rainforest: a huge, cool, misty park in the south-west, rich in primates and birds, with chimpanzee trekking and a canopy walkway that takes you out over the treetops. It is the natural next stop after gorillas.",
  "heroImage": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A road beside the forest in Nyungwe, Rwanda",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "South-west Rwanda, above Lake Kivu, next to Kibira National Park in Burundi"
    },
    {
      "icon": "📏",
      "title": "Park size",
      "value": "About 1,015 km²"
    },
    {
      "icon": "⛰️",
      "title": "Altitude",
      "value": "Roughly 1,630 m to 2,870 m"
    },
    {
      "icon": "🐒",
      "title": "Primates",
      "value": "13 species, nearly a quarter of Africa’s primates"
    },
    {
      "icon": "🌉",
      "title": "Canopy walkway",
      "value": "Nearly 160 m long and over 70 m above the forest floor"
    },
    {
      "icon": "🚗",
      "title": "From Kigali",
      "value": "About 5 to 6 hours by road"
    },
    {
      "icon": "🏛️",
      "title": "Status",
      "value": "National park since 2004, managed with African Parks since 2020"
    },
    {
      "icon": "🎟️",
      "title": "Chimp permit",
      "value": "Listed at about US$100 per person (check current price)"
    }
  ],
  "why": [
    "Nyungwe is the largest montane rainforest in East and Central Africa, and walking in it feels very different from the open hills elsewhere in Rwanda. The forest is cool, damp and full of sound, with tree ferns, orchids, streams and waterfalls.",
    "It is famous for primates. Thirteen species live here, including chimpanzees, which can be trekked in the early morning, and large troops of colobus monkeys that are often seen on the trails near the road.",
    "The canopy walkway is the other highlight. It is a suspended bridge high above the forest, with views over the treetops and a good chance of birds at eye level."
  ],
  "activitiesIntro": "Chimpanzees and the canopy walk are the two headline activities, with hiking and birding to fill more days.",
  "activities": [
    {
      "icon": "🐒",
      "title": "Chimpanzee trekking",
      "text": "Trekking starts very early in the morning, takes about half a day and is limited to groups of up to eight people. Permits are issued by the Rwanda Development Board and are listed at around US$100 per person, which includes park entry, a guide and a ranger. Book ahead because permits sell out.",
      "color": "green"
    },
    {
      "icon": "🌉",
      "title": "Canopy walkway",
      "text": "A suspension walkway over the forest, reached by a short trail from the visitor area. It carries a separate fee, listed at about US$40 for non-residents, and a minimum group size applies.",
      "color": "amber"
    },
    {
      "icon": "🐵",
      "title": "Colobus monkey tracking",
      "text": "Large groups of Angolan colobus monkeys can be tracked, often with the chance to watch them feed and move through the trees.",
      "color": "green"
    },
    {
      "icon": "🥾",
      "title": "Forest trails",
      "text": "There are more than 12 trails, from short waterfall walks to long hikes. Guides are available at the park headquarters.",
      "color": "blue"
    },
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "Nyungwe has many Albertine Rift endemic birds, and guided birding walks are on offer.",
      "color": "amber"
    },
    {
      "icon": "🌙",
      "title": "Night walks",
      "text": "Special night treks can be arranged to look for nocturnal animals and sounds.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "A wet, green forest packed with life.",
  "highlights": [
    {
      "icon": "🐒",
      "title": "Chimpanzees",
      "text": "Around 500 chimpanzees live in the park, with groups habituated for trekking."
    },
    {
      "icon": "🐵",
      "title": "Colobus monkeys",
      "text": "Big troops that are easy to spot along the trails."
    },
    {
      "icon": "🌳",
      "title": "Ancient forest",
      "text": "Tall trees, ferns, orchids and mossy trunks."
    },
    {
      "icon": "💦",
      "title": "Waterfalls",
      "text": "Short walks lead to forest waterfalls."
    },
    {
      "icon": "🦜",
      "title": "Endemic birds",
      "text": "Many Albertine Rift specialities for birders."
    },
    {
      "icon": "🌫️",
      "title": "Cloud forest mood",
      "text": "Early morning mist makes the scenery very atmospheric."
    }
  ],
  "seasonsIntro": "Nyungwe is wet at any time, so waterproofs matter. The dry months make trails easier.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Long dry season",
      "text": "The best window for hiking and chimpanzee trekking."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "More rain and mist, but a greener forest and fewer visitors."
    },
    {
      "months": "December to February",
      "title": "Short dry season",
      "text": "Drier trails with good conditions for walking."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "The wettest period, with slippery trails and heavy rain."
    }
  ],
  "gettingIntro": "Nyungwe sits at the far south-west of Rwanda, so plan a full day of travel to reach it.",
  "getting": [
    {
      "icon": "🚗",
      "title": "Drive from Kigali",
      "text": "It is about 5 to 6 hours by road from Kigali. Many travellers break the journey at Huye or at Lake Kivu."
    },
    {
      "icon": "🌊",
      "title": "From Lake Kivu",
      "text": "Nyungwe towers above Lake Kivu, so it fits well at the end of a Kibuye or Rusizi stay."
    },
    {
      "icon": "🎟️",
      "title": "Booking",
      "text": "Activities can be arranged through the Rwanda Development Board or the Nyungwe park headquarters. Book chimpanzee trekking ahead of time."
    },
    {
      "icon": "⏰",
      "title": "Early start",
      "text": "Chimpanzee trekking starts around dawn, so sleep near the park the night before."
    }
  ],
  "itineraries": [
    {
      "title": "Nyungwe Overnight",
      "sub": "2 days",
      "days": [
        "Drive from Kigali to Nyungwe and take the canopy walk.",
        "Chimpanzee trek at dawn, then drive back."
      ]
    },
    {
      "title": "Gorillas then Chimps",
      "sub": "6 days",
      "days": [
        "Arrive in Kigali.",
        "Volcanoes National Park gorilla trek.",
        "Drive to Lake Kivu.",
        "Continue to Nyungwe.",
        "Chimpanzee trek and canopy walk.",
        "Return to Kigali and depart."
      ]
    },
    {
      "title": "Rwanda Primate Safari",
      "sub": "8 days",
      "days": [
        "Arrive in Kigali.",
        "Drive to Musanze.",
        "Gorilla trek.",
        "Golden monkey tracking or volcano hike.",
        "Lake Kivu.",
        "Nyungwe.",
        "Chimpanzee trek.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Accommodation ranges from camping to high-end forest lodges.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Forest lodges",
      "text": "Upmarket lodges set in or beside the forest, many with tea-plantation or forest views."
    },
    {
      "icon": "🏡",
      "title": "Mid-range guesthouses",
      "text": "Simple lodges near the park gate suit most travellers."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Camping is available at the park, listed at about US$15 per person per night."
    }
  ],
  "prep": [
    "Bring a proper rain jacket, waterproof boots and warm layers. The forest is cool and wet.",
    "Wear long trousers and gaiters if you have them, because trails can be muddy.",
    "Bring your own water bottle and snacks, because the park offers few supplies.",
    "People who are ill may be refused chimpanzee treks, because chimpanzees catch human illnesses.",
    "At this altitude, take it easy on the canopy walk if you have breathing problems.",
    "Book your chimpanzee permit early, especially for June to September."
  ],
  "faqs": [
    {
      "q": "How much is chimpanzee trekking?",
      "a": "The permit has been listed at about US$100 per person for foreign non-residents. Check with the Rwanda Development Board for the current price."
    },
    {
      "q": "How many people can trek together?",
      "a": "Groups are limited to eight people."
    },
    {
      "q": "Can I see chimpanzees every time?",
      "a": "Sightings are likely but never guaranteed, because the chimpanzees are wild."
    },
    {
      "q": "Is the canopy walk scary?",
      "a": "It is a suspended walkway high above the forest, so people afraid of heights may find it hard. Guides walk it with you."
    },
    {
      "q": "How long should I stay?",
      "a": "Two nights is enough for chimpanzees and the canopy walk. Add a third for hikes and birding."
    },
    {
      "q": "Is Nyungwe worth the long drive?",
      "a": "Yes if you like forests and primates, and it combines well with gorillas and Lake Kivu."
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
      "href": "/guides/uganda/kibale",
      "label": "Kibale Forest",
      "text": "Chimpanzee trekking in Uganda."
    }
  ],
  "links": [
    {
      "label": "Nyungwe National Park (official)",
      "href": "https://visitnyungwe.org"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road beside the forest in Nyungwe, Rwanda",
      "caption": "Nyungwe Forest National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lake Kivu, which lies below the Nyungwe highlands",
      "caption": "Lake Kivu, below Nyungwe"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=900&auto=format&fit=crop",
      "alt": "A road beside the forest in Nyungwe, Rwanda",
      "caption": "The road through Nyungwe"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=900&auto=format&fit=crop",
      "alt": "Lake Kivu, which lies below the Nyungwe highlands",
      "caption": "Lake Kivu, below Nyungwe"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1489640818597-89b1edc97db5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A road beside the forest in Nyungwe, Rwanda",
      "kicker": "Nyungwe",
      "title": "The road through Nyungwe"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lake Kivu, which lies below the Nyungwe highlands",
      "kicker": "Nyungwe",
      "title": "Lake Kivu, below Nyungwe"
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
