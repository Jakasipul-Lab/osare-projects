import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Virunga National Park Guide: Nyiragongo Volcano, Gorillas & How to Get There | OSARE",
  description: "Plan a trip to Virunga National Park in the Democratic Republic of the Congo: the Nyiragongo lava lake hike, mountain gorillas, best time, how to get there from Goma, itineraries and FAQs.",
  path: '/guides/congo-drc/virunga',
})

const d = {
  "vendors": [
    {
      "name": "Umurage Eco Safaris",
      "text": "Gorilla trekking and day tours in Rwanda.",
      "href": "/safari/umurage-eco-safaris-rwanda-gorilla-trekking-and-day-tours-309ea479"
    },
    {
      "name": "Gorilla Encounters",
      "text": "Gorilla trekking trips.",
      "href": "/safari/gorilla-encounters-gorilla-trekking-761c65ea"
    },
    {
      "name": "Brovad Tours and Travel",
      "text": "Uganda gorilla tours.",
      "href": "/safari/brovad-tours-and-travel-uganda-gorilla-tours-822eff45"
    }
  ],
  "name": "Virunga National Park & Nyiragongo Volcano",
  "shortName": "Virunga",
  "intro": "Virunga is Africa’s oldest national park and one of its most dramatic: two active volcanoes, the world’s largest lava lake at the summit of Nyiragongo, mountain gorillas in the forest and Lake Kivu at the foot of it all. It lies in the east of the Democratic Republic of the Congo, beside the Rwandan and Ugandan borders.",
  "heroImage": "https://images.unsplash.com/photo-1519900328905-8dfa1aa9a294?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Lava fountaining inside the Nyiragongo crater in Virunga National Park",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "North Kivu Province, eastern Democratic Republic of the Congo"
    },
    {
      "icon": "🌋",
      "title": "Main attraction",
      "value": "Nyiragongo volcano and its lava lake"
    },
    {
      "icon": "🦍",
      "title": "Wildlife",
      "value": "Mountain gorillas, chimpanzees, elephants, hippos and many birds"
    },
    {
      "icon": "⛰️",
      "title": "Nyiragongo summit",
      "value": "3,470 m above sea level"
    },
    {
      "icon": "🥾",
      "title": "The hike",
      "value": "About 6.5 km each way from Kibati Ranger Post (1,870 m)"
    },
    {
      "icon": "⏱️",
      "title": "Climbing time",
      "value": "4 to 6 hours up, then about 4 hours down"
    },
    {
      "icon": "🏙️",
      "title": "Base town",
      "value": "Goma, on the shore of Lake Kivu"
    },
    {
      "icon": "🌐",
      "title": "Park size",
      "value": "About 7,770 km²"
    }
  ],
  "why": [
    "Few places on earth let you stand on the rim of an active volcano and look down into a lake of molten lava. Nyiragongo contains the largest lava lake in the world, and after dark the crater glows red and the mist above it lights up. It is a hard hike, and most people who make it call it the best thing they have done.",
    "Virunga is also gorilla country. The forested slopes of the Virunga volcanoes are home to mountain gorillas, one of the rarest great apes, and the same volcanic chain continues into Rwanda and Uganda. Gorilla trekking and the volcano climb are the two headline experiences.",
    "The setting is part of the story. The park stretches from snow-free volcanic peaks through rainforest and savannah to the shores of lakes, and Goma sits on Lake Kivu with Nyiragongo smoking behind it. The city was covered by lava in 2002 and today people build with the dark volcanic rock."
  ],
  "activitiesIntro": "The volcano is the signature experience, with gorillas and the lake as the other draws.",
  "activities": [
    {
      "icon": "🌋",
      "title": "Nyiragongo summit trek",
      "text": "Hikers start at Kibati Ranger Post at 1,870 m and climb about 6.5 km to the summit at 3,470 m. Most people spend the night in simple cabins on the crater rim, watch the lava lake after dark and walk down the next morning. It is steep and cold at the top, so fitness and warm clothes matter.",
      "color": "amber"
    },
    {
      "icon": "🦍",
      "title": "Mountain gorilla trekking",
      "text": "Rangers lead small groups to habituated gorilla families on the forested volcano slopes. Time with the gorillas is limited and you must keep your distance. Permit rules and prices are set by the park, so ask the official tourism office for the current terms.",
      "color": "green"
    },
    {
      "icon": "🔥",
      "title": "Nyamulagira volcano",
      "text": "Nyamulagira is the other very active volcano in the park, with lava activity inside its crater. Treks there are longer and more demanding and are arranged only through the park and its guides.",
      "color": "amber"
    },
    {
      "icon": "🌊",
      "title": "Lake Kivu",
      "text": "Goma and the northern shore of Lake Kivu give you a relaxed way to start or end a trip, with lakeside hotels and restaurants and views of the volcanoes.",
      "color": "blue"
    },
    {
      "icon": "🐘",
      "title": "Savannah and river wildlife",
      "text": "Lower parts of the park hold savannah and river habitat with elephants, hippos and many birds. Access depends on conditions, so ask your operator what is possible.",
      "color": "green"
    },
    {
      "icon": "🏙️",
      "title": "Goma city",
      "text": "Goma is a busy frontier town. Look for the lava-rock buildings from the 2002 eruption and visit the local markets with a guide.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1519900328905-8dfa1aa9a294?q=80&w=800&auto=format&fit=crop",
      "alt": "Lava fountaining inside the Nyiragongo crater",
      "caption": "Lava inside the Nyiragongo crater"
    },
    {
      "src": "https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=800&auto=format&fit=crop",
      "alt": "A mountain gorilla on green grass in Virunga",
      "caption": "A gorilla in Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1587553891280-5b1c6bd79801?q=80&w=800&auto=format&fit=crop",
      "alt": "A young mountain gorilla in the Virunga volcanoes",
      "caption": "A young mountain gorilla, Virunga"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Fire, forest and water all meet in this one park.",
  "highlights": [
    {
      "icon": "🌋",
      "title": "The lava lake",
      "text": "The world’s largest lava lake, glowing at the bottom of the Nyiragongo crater. The view is best after dark."
    },
    {
      "icon": "🦍",
      "title": "Mountain gorillas",
      "text": "Habituated gorilla families live on the forested slopes of the volcano chain."
    },
    {
      "icon": "🌌",
      "title": "Night on the crater rim",
      "text": "The cabins sit just below the summit, so you can wake at night to see the glow again."
    },
    {
      "icon": "🌿",
      "title": "Changing forest",
      "text": "The trek passes from lower forest through cooler, mossier vegetation towards the bare volcanic summit."
    },
    {
      "icon": "🪨",
      "title": "Lava landscapes",
      "text": "Black lava fields from past eruptions run down towards Goma and Lake Kivu."
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "text": "The forest and the lake shores are good for birdwatching, with local guides to identify them."
    }
  ],
  "seasonsIntro": "The volcano can be climbed in any season, but clear weather decides how good the view is.",
  "seasons": [
    {
      "months": "June to August",
      "title": "Main dry season",
      "text": "Usually the most reliable period for clear skies at the summit and easier trails. This is the time most visitors aim for."
    },
    {
      "months": "September to November",
      "title": "Wetter again",
      "text": "Rain returns gradually. Mist can hide the crater on some nights, so allow extra flexibility."
    },
    {
      "months": "December to February",
      "title": "Short dry spell",
      "text": "A second drier period in many years, with good chances of clear views. Weather still varies, so check forecasts."
    },
    {
      "months": "March to May",
      "title": "Long rains",
      "text": "The wettest months. Paths are slippery and cloud often covers the summit, so the lava lake may not be visible."
    }
  ],
  "gettingIntro": "Goma is the gateway. Most visitors reach it by crossing from Rwanda, but routes depend on current conditions.",
  "getting": [
    {
      "icon": "🚗",
      "title": "Via Gisenyi (Rwanda)",
      "text": "Many travellers fly into Kigali, drive to Gisenyi (Rubavu) on Lake Kivu and cross to Goma at the Grande Barrière border post. Trekkers on the Nyiragongo package are asked to be at the border by 7:00 am and check in with Virunga’s tourism office by 8:00 am."
    },
    {
      "icon": "✈️",
      "title": "Fly to Kinshasa",
      "text": "Kinshasa’s N’djili airport is the main international entry point, with an e-visa required before you travel. Flying on from Kinshasa to Goma on domestic airlines is not generally advised, so most visitors approach Goma by land from Rwanda."
    },
    {
      "icon": "📄",
      "title": "Visa and health papers",
      "text": "You need a visa, and a valid yellow fever vaccination certificate is required for entry. Carry the original certificate with your passport. Virunga’s tourism office can guide you on tourist visas."
    },
    {
      "icon": "🤝",
      "title": "Book through the official route",
      "text": "Treks are arranged through Virunga’s tourism office or an operator working with the park. Do not climb the volcano without a ranger guide."
    }
  ],
  "itineraries": [
    {
      "title": "Nyiragongo Weekend",
      "sub": "3 days",
      "days": [
        "Arrive in Goma, check in and rest.",
        "Hike to the crater rim, see the lava lake and sleep in the cabins.",
        "Walk down in the morning and head back to the border."
      ]
    },
    {
      "title": "Volcano and Lake Kivu",
      "sub": "5 days",
      "days": [
        "Arrive in Gisenyi and rest by the lake.",
        "Cross to Goma and prepare for the climb.",
        "Nyiragongo climb and night on the rim.",
        "Descend and relax in Goma.",
        "Return to Rwanda."
      ]
    },
    {
      "title": "Gorillas and Lava",
      "sub": "7 days",
      "days": [
        "Arrive in Kigali.",
        "Drive to Gisenyi and cross to Goma.",
        "Gorilla trek (when available).",
        "Rest day on Lake Kivu.",
        "Nyiragongo climb.",
        "Night on the crater rim and descent.",
        "Return to Rwanda and fly out."
      ]
    }
  ],
  "stayIntro": "There is one unusual place to sleep, and the rest is in Goma.",
  "stay": [
    {
      "icon": "🏔️",
      "title": "Summit cabins",
      "text": "Simple A-frame cabins on the crater rim hold small groups overnight. They are basic and cold, but the view of the glow is the reason to stay."
    },
    {
      "icon": "🏨",
      "title": "Goma hotels",
      "text": "Goma has lakeside hotels and guesthouses for the nights before and after your trek."
    },
    {
      "icon": "🏡",
      "title": "Gisenyi, Rwanda",
      "text": "Many visitors sleep across the border in Gisenyi, which has hotels along Lake Kivu."
    }
  ],
  "prep": [
    "Carry the original yellow fever vaccination certificate with your passport. Entry can be refused without it.",
    "Pack warm layers, a windproof jacket, gloves, a hat and a head torch. Temperatures near the summit can drop below freezing at night.",
    "Wear sturdy, broken-in hiking boots. Parts of the trail are loose volcanic rock.",
    "Ask about porters. Hiring one makes the steep climb easier and supports local people.",
    "Mountain gorillas can catch human illnesses, so tell your guide if you are unwell.",
    "Follow your ranger’s instructions at all times, especially near the crater edge and on any gorilla trek."
  ],
  "faqs": [
    {
      "q": "How do I book a Virunga trek?",
      "a": "Treks are arranged through Virunga’s official tourism office or an operator who works with the park. Ask for the current dates, group size and price."
    },
    {
      "q": "How hard is the Nyiragongo hike?",
      "a": "Hard but short. It is about 6.5 km each way with a climb from 1,870 m to 3,470 m, taking 4 to 6 hours up. Reasonable fitness helps, and porters are available."
    },
    {
      "q": "Will I see the lava lake?",
      "a": "Usually yes, but not always. Cloud and mist can hide it on some nights, which is why the dry months give better odds."
    },
    {
      "q": "Where do I sleep on the volcano?",
      "a": "In simple cabins on the crater rim, arranged as part of the trek package."
    },
    {
      "q": "Can I climb without a guide?",
      "a": "No. A ranger-guided group is required, and treks start at the Kibati Ranger Post."
    },
    {
      "q": "How much does it cost?",
      "a": "Prices are set by the park and change over time. Ask the official tourism office or an operator for the current package price."
    }
  ],
  "related": [
    {
      "href": "/guides/uganda/bwindi",
      "label": "Bwindi Impenetrable Forest",
      "text": "Mountain gorilla trekking in Uganda."
    },
    {
      "href": "/guides/tanzania/gombe",
      "label": "Gombe Stream",
      "text": "Chimpanzees on Lake Tanganyika."
    },
    {
      "href": "/guides/tanzania/mahale",
      "label": "Mahale Mountains",
      "text": "Remote chimpanzee trekking."
    },
    {
      "href": "/guides/uganda/kibale",
      "label": "Kibale Forest",
      "text": "Chimpanzee capital of East Africa."
    }
  ],
  "links": [
    {
      "label": "Virunga National Park (official)",
      "href": "https://virunga.org"
    }
  ],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1519900328905-8dfa1aa9a294?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lava fountaining inside the Nyiragongo crater in Virunga National Park",
      "caption": "Virunga National Park & Nyiragongo Volcano"
    },
    {
      "src": "https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain gorilla on green grass in Virunga",
      "caption": "A gorilla in Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1587553891280-5b1c6bd79801?q=80&w=1600&auto=format&fit=crop",
      "alt": "A young mountain gorilla in the Virunga volcanoes",
      "caption": "A young mountain gorilla, Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1554232682-b9ef9c92f8de?q=80&w=1600&auto=format&fit=crop",
      "alt": "Sunset inside the Nyamulagira crater with a hot plume rising from the lava lake",
      "caption": "Sunset inside the Nyamulagira crater"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lake Kivu, Virunga region",
      "caption": "Lake Kivu"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1519900328905-8dfa1aa9a294?q=80&w=900&auto=format&fit=crop",
      "alt": "Lava fountaining inside the Nyiragongo crater",
      "caption": "Lava inside the Nyiragongo crater"
    },
    {
      "src": "https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=900&auto=format&fit=crop",
      "alt": "A mountain gorilla on green grass in Virunga",
      "caption": "A gorilla in Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1587553891280-5b1c6bd79801?q=80&w=900&auto=format&fit=crop",
      "alt": "A young mountain gorilla in the Virunga volcanoes",
      "caption": "A young mountain gorilla, Virunga"
    },
    {
      "src": "https://images.unsplash.com/photo-1554232682-b9ef9c92f8de?q=80&w=900&auto=format&fit=crop",
      "alt": "Sunset inside the Nyamulagira crater with a hot plume rising from the lava lake",
      "caption": "Sunset inside the Nyamulagira crater"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=900&auto=format&fit=crop",
      "alt": "Lake Kivu, Virunga region",
      "caption": "Lake Kivu"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1554232682-b9ef9c92f8de?q=80&w=1600&auto=format&fit=crop",
      "alt": "Sunset inside the Nyamulagira crater with a hot plume rising from the lava lake",
      "kicker": "Virunga",
      "title": "Sunset inside the Nyamulagira crater"
    },
    {
      "src": "https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=1600&auto=format&fit=crop",
      "alt": "Lake Kivu, Virunga region",
      "kicker": "Virunga",
      "title": "Lake Kivu"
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
