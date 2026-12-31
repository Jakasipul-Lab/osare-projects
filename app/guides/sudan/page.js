import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Sudan Travel Guide: Mero\u00eb Pyramids, Jebel Barkal, Khartoum & Red Sea | OSARE",
  description: "Plan a trip to Sudan: the Mero\u00eb pyramids, Jebel Barkal, the meeting of the Niles in Khartoum and Red Sea diving, with best time, itineraries and FAQs.",
  path: '/guides/sudan',
})

const photo = (id, width) => `https://images.unsplash.com/${id}?q=80&w=${width}&auto=format&fit=crop`

// Banner photos at the top. They change by themselves.
const SLIDES = [
  { id: 'photo-1685677821127-169deb7fb349', alt: 'The Nubian pyramids of Meroë in the Sudanese desert', caption: 'Meroë pyramids', href: '/guides/sudan/meroe-pyramids' },
  { id: 'photo-1581011277401-9f2953225051', alt: 'Table coral in clear blue water in the Red Sea', caption: 'Red Sea', href: '/guides/sudan/red-sea-diving-port-sudan' },
  { id: 'photo-1633215357805-310e47d9c72e', alt: 'People riding camels across the Sudanese desert', caption: 'Camels in the desert' },
  { id: 'photo-1764685761992-a6bfb9f241ef', alt: 'Ancient pyramids rising from the desert in northern Sudan', caption: 'Northern Sudan', href: '/guides/sudan/jebel-barkal-karima' },
  { id: 'photo-1620487792776-a257eb0c5f2c', alt: 'A boat at Tuti Island on the Nile in Khartoum', caption: 'Tuti Island, Khartoum', href: '/guides/sudan/khartoum-nile-confluence' },
].map((p) => ({ ...p, src: photo(p.id, 1800) }))

// The four Sudan guides, shown near the top.
const PLACES = [
  { id: 'photo-1572797014531-848668d68478', alt: 'Ancient stone pyramids in the Meroë desert', href: '/guides/sudan/meroe-pyramids', title: 'Meroë Pyramids', text: 'More than 200 pyramids in the open desert.', label: 'bg-amber-500' },
  { id: 'photo-1764685762021-35a8cc910c6b', alt: 'Ancient stone ruins with tall pillars', href: '/guides/sudan/jebel-barkal-karima', title: 'Jebel Barkal & Karima', text: 'The sacred mountain, temples and royal pyramids.', label: 'bg-rose-600' },
  { id: 'photo-1620487792776-a257eb0c5f2c', alt: 'A boat on Tuti Island, Khartoum', href: '/guides/sudan/khartoum-nile-confluence', title: 'Khartoum & the Nile', text: 'Where the Blue and White Nile meet.', label: 'bg-emerald-600' },
  { id: 'photo-1581011277401-9f2953225051', alt: 'Table coral in clear blue water in the Red Sea', href: '/guides/sudan/red-sea-diving-port-sudan', title: 'Red Sea & Port Sudan', text: 'Coral reefs, diving and old Suakin.', label: 'bg-sky-600' },
]

// All photos, shown as a row to slide at the bottom.
const GALLERY = [
  { id: 'photo-1685677821127-169deb7fb349', alt: 'The Nubian pyramids of Meroë, Sudan', caption: 'The pyramids of Meroë' },
  { id: 'photo-1591861597881-ccd8bb6053b6', alt: 'Small fish above a vibrant coral reef in the Red Sea', caption: 'Red Sea reef life' },
  { id: 'photo-1764685762015-64e977de2be6', alt: 'Ancient stone lion statues in a desert landscape', caption: 'Stone lions in the desert' },
  { id: 'photo-1633215357805-310e47d9c72e', alt: 'People riding camels across the Sudanese desert', caption: 'Camels in the desert' },
  { id: 'photo-1705676112042-4fb11cade8d4', alt: 'An aerial view of a desert town with a mountain in the background', caption: 'Desert town and mountain' },
  { id: 'photo-1620487792776-a257eb0c5f2c', alt: 'A boat on Tuti Island, Khartoum', caption: 'Tuti Island, Khartoum' },
  { id: 'photo-1764685761993-4bbb0cf4ba49', alt: 'Ancient pyramids in a vast desert landscape', caption: 'Pyramids in the open desert' },
  { id: 'photo-1764685762021-35a8cc910c6b', alt: 'Ancient stone ruins with tall pillars', caption: 'Temple pillars' },
  { id: 'photo-1572797014531-848668d68478', alt: 'Ancient stone pyramids in the Meroë desert', caption: 'Meroë desert' },
  { id: 'photo-1581011277401-9f2953225051', alt: 'Table coral in clear blue water in the Red Sea', caption: 'Table coral, Red Sea' },
  { id: 'photo-1764685761992-a6bfb9f241ef', alt: 'Ancient pyramids rising from a sandy desert landscape', caption: 'Pyramids at the edge of the sand' },
]

const d = {
  "intro": "Sudan is the home of ancient Kush, with more pyramids than Egypt, a sacred mountain at Jebel Barkal, the meeting of the Blue and White Nile at Khartoum and coral reefs on the Red Sea. For history travellers it is one of the least crowded and most rewarding countries in Africa.",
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
      "text": "Walk among more than 200 pyramids on the east bank of the Nile, with the best light at sunrise and sunset."
    },
    {
      "icon": "⛰️",
      "title": "Jebel Barkal",
      "text": "Climb the sacred sandstone butte beside Karima and visit the pyramids and temples at its foot."
    },
    {
      "icon": "🌊",
      "title": "Where the Niles meet",
      "text": "See the Blue and White Nile join at Khartoum and visit Tuti Island."
    },
    {
      "icon": "🤿",
      "title": "Red Sea diving",
      "text": "Dive Sanganeb Atoll and other reefs off Port Sudan."
    },
    {
      "icon": "🏛️",
      "title": "Ancient cities",
      "text": "Visit Naqa, Musawwarat es-Sufra and Kerma, the great Kushite sites."
    },
    {
      "icon": "🐪",
      "title": "Desert and camels",
      "text": "Ride across the Nubian desert and sleep under the stars."
    }
  ],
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
      "text": "Khartoum airport reopened to scheduled flights in 2026, and Port Sudan is the other main airport. Routes change often, so check the timetable with the airline before you book."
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
  "links": []
}

export default function Page() {
  return (
    <main className="min-h-screen bg-orange-50 text-gray-900">
      {/* Banner */}
      <HeroSlider slides={SLIDES}>
        <div className="mx-auto w-full max-w-7xl px-6 pb-8 pt-32">
          <Link href="/guides" className="text-sm font-semibold text-amber-300 hover:underline">
            ← Travel Guides
          </Link>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            🇸🇩 Land of the Black Pharaohs
          </p>
          <h1 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-7xl">Sudan Travel Guide</h1>
          <p className="mt-5 max-w-3xl text-lg font-medium leading-8 text-white sm:text-xl">
            More pyramids than Egypt, a sacred mountain, the meeting of the two Niles and coral reefs
            on the Red Sea.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#trips-stays"
              className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 shadow-lg hover:bg-amber-300"
            >
              See Trips & Stays
            </a>
            <a
              href="#plan"
              className="rounded-xl border border-white/50 bg-white/15 px-6 py-3 text-center font-semibold hover:bg-white/25"
            >
              Plan this trip
            </a>
          </div>
        </div>
      </HeroSlider>

      {/* Top places, near the top */}
      <Band id="places" colors="from-amber-400 via-orange-500 to-rose-600">
        <BandTitle title="🔺 Top places in Sudan" text="Tap a photo to open the full guide." />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLACES.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white text-gray-900 shadow-lg transition hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={photo(p.id, 900)}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover saturate-[1.2] transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-extrabold">{p.title}</h3>
                <p className="mt-2 flex-1 leading-6 text-gray-700">{p.text}</p>
                <span className={`mt-4 rounded-xl px-4 py-3 text-center font-bold text-white ${p.label}`}>
                  Read the guide →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Band>

      {/* Trip request, near the top */}
      <section id="plan" className="scroll-mt-16 bg-gradient-to-r from-emerald-800 to-green-600 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold">Want to see Sudan?</h2>
            <p className="mt-2 text-lg font-medium">Tell us what you want to see. Asking is free.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/request-a-trip?destination=Sudan"
              className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300"
            >
              Request a Sudan trip
            </Link>
            <a
              href={`https://wa.me/254758378729?text=${encodeURIComponent('Hello OSARE, I am planning a trip to Sudan.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/60 bg-white/15 px-6 py-3 text-center font-bold hover:bg-white/25"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <Section title="📌 Sudan at a glance" label="bg-amber-600">
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {d.facts.map((f, i) => (
            <div key={f.title} className={`rounded-2xl p-5 ${TINTS[i % TINTS.length]}`}>
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 font-extrabold">{f.title}</h3>
              <p className="mt-1 leading-6 text-gray-800">{f.value}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TRIPS & STAYS (near the top) */}
      <div id="trips-stays" className="scroll-mt-6">
        <GuideTripCta country="Sudan" links={d.links} wide />
      </div>

      {/* Why visit */}
      <Section title="🌍 Why visit Sudan" label="bg-rose-600">
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-8 text-gray-800">
            <p className="font-semibold">{d.intro}</p>
            {d.why.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <img
            src={photo('photo-1633215357805-310e47d9c72e', 1200)}
            alt="People riding camels across the Sudanese desert"
            loading="lazy"
            className="h-80 w-full rounded-3xl object-cover shadow-lg saturate-[1.2] lg:h-full"
          />
        </div>
      </Section>

      {/* What to do */}
      <Band id="things-to-do" colors="from-sky-600 via-cyan-600 to-teal-600">
        <BandTitle title="🧭 What to do" text={d.activitiesIntro} />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {d.activities.map((a) => (
            <WhiteCard key={a.title} icon={a.icon} title={a.title} text={a.text} />
          ))}
        </div>
      </Band>

      {/* Highlights */}
      <Section title="🦁 Sights to include" label="bg-violet-600" text={d.highlightsIntro}>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {d.highlights.map((h, i) => (
            <div key={h.title} className={`rounded-2xl p-6 ${TINTS[i % TINTS.length]}`}>
              <div className="text-3xl">{h.icon}</div>
              <h3 className="mt-3 text-lg font-extrabold">{h.title}</h3>
              <p className="mt-2 leading-7 text-gray-800">{h.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Big photo */}
      <section className="relative isolate flex min-h-[60vh] items-end overflow-hidden bg-sky-900 text-white">
        <img
          src={photo('photo-1591861597881-ccd8bb6053b6', 1800)}
          alt="Small fish above a vibrant coral reef in the Red Sea"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover saturate-[1.2]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0c4a6e]/90 via-[#0c4a6e]/25 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-6 py-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">Red Sea</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-5xl">Reefs with room to breathe</h2>
          <Link
            href="/guides/sudan/red-sea-diving-port-sudan"
            className="mt-6 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 hover:bg-amber-300"
          >
            Explore the Red Sea
          </Link>
        </div>
      </section>

      {/* Seasons */}
      <Section title="🗓️ Best time to visit" label="bg-orange-600" text={d.seasonsIntro}>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {d.seasons.map((x, i) => (
            <div key={x.months} className={`rounded-2xl p-6 ${TINTS[i % TINTS.length]}`}>
              <p className="font-extrabold">{x.months}</p>
              <h3 className="mt-1 text-lg font-bold">{x.title}</h3>
              <p className="mt-2 leading-7 text-gray-800">{x.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Itineraries */}
      <Band id="itineraries" colors="from-emerald-700 via-green-600 to-lime-700">
        <BandTitle
          title="🗺️ Sample itineraries"
          text="Ideas to adapt with your operator. Flight days and weather can change the order."
        />
        <div className="mt-8 grid items-start gap-5 lg:grid-cols-3">
          {d.itineraries.map((it) => (
            <div key={it.title} className="rounded-3xl bg-white p-6 text-gray-900 shadow-lg">
              <h3 className="text-xl font-extrabold">{it.title}</h3>
              <p className="mt-1 font-bold text-orange-700">{it.sub}</p>
              <ol className="mt-4 space-y-3">
                {it.days.map((day, i) => (
                  <li key={day} className="flex gap-3 leading-6 text-gray-800">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{day}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Band>

      {/* Getting there */}
      <Section title="🚙 How to get there" label="bg-sky-700" text={d.gettingIntro}>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {d.getting.map((g, i) => (
            <div key={g.title} className={`rounded-2xl p-6 ${TINTS[(i + 1) % TINTS.length]}`}>
              <div className="text-3xl">{g.icon}</div>
              <h3 className="mt-3 text-lg font-extrabold">{g.title}</h3>
              <p className="mt-2 leading-7 text-gray-800">{g.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Where to stay */}
      <Section title="🏕️ Where to stay" label="bg-emerald-700" text={d.stayIntro}>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {d.stay.map((x, i) => (
            <div key={x.title} className={`rounded-2xl p-6 ${TINTS[(i + 2) % TINTS.length]}`}>
              <div className="text-3xl">{x.icon}</div>
              <h3 className="mt-3 text-lg font-extrabold">{x.title}</h3>
              <p className="mt-2 leading-7 text-gray-800">{x.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Packing */}
      <Section title="🎒 Packing and preparation" label="bg-amber-600">
        <ul className="mt-6 grid gap-3 rounded-3xl bg-amber-100 p-6 sm:grid-cols-2">
          {d.prep.map((t) => (
            <li key={t} className="flex gap-3 leading-7 text-gray-800">
              <span className="font-bold text-emerald-700">✔</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Questions */}
      <Section id="faq" title="❓ Common questions" label="bg-violet-600">
        <div className="mt-6 space-y-3">
          {d.faqs.map((f) => (
            <details key={f.q} className="rounded-2xl bg-violet-100 p-5">
              <summary className="cursor-pointer font-bold">{f.q}</summary>
              <p className="mt-3 leading-7 text-gray-800">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* All photos */}
      <Band id="photos" colors="from-violet-700 via-fuchsia-700 to-orange-600">
        <BandTitle title="📸 Sudan in pictures" text="Slide to see them all." />
        <div className="mt-8">
          <SwipeStrip label="Sudan photos">
            {GALLERY.map((p) => (
              <figure key={p.id} className="w-full overflow-hidden rounded-3xl bg-white text-gray-900 shadow-lg">
                <img
                  src={photo(p.id, 900)}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover saturate-[1.2]"
                />
                <figcaption className="p-4 font-bold">{p.caption}</figcaption>
              </figure>
            ))}
          </SwipeStrip>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/request-a-trip?destination=Sudan"
            className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300"
          >
            Request a Sudan trip
          </Link>
          <Link
            href="/guides"
            className="rounded-xl border border-white/50 bg-white/15 px-6 py-3 text-center font-semibold hover:bg-white/25"
          >
            More travel guides
          </Link>
        </div>
      </Band>
    </main>
  )
}

// Soft colours for the small cards.
const TINTS = ['bg-amber-200', 'bg-sky-200', 'bg-rose-200', 'bg-emerald-200']

function Band({ id, colors, children }) {
  return (
    <section id={id} className={`scroll-mt-16 bg-gradient-to-br text-white ${colors}`}>
      <div className="mx-auto max-w-7xl px-6 py-14">{children}</div>
    </section>
  )
}

function BandTitle({ title, text }) {
  return (
    <div className="[text-shadow:0_2px_8px_rgba(0,0,0,0.45)]">
      <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {text ? <p className="mt-3 max-w-3xl text-lg font-semibold">{text}</p> : null}
    </div>
  )
}

function Section({ id, title, label, text, children }) {
  return (
    <section id={id} className="mx-auto max-w-7xl scroll-mt-16 px-6 py-10">
      <h2 className={`inline-block rounded-xl px-5 py-2 text-xl font-extrabold text-white shadow sm:text-3xl ${label}`}>
        {title}
      </h2>
      {text ? <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-800">{text}</p> : null}
      {children}
    </section>
  )
}

function WhiteCard({ icon, title, text }) {
  return (
    <article className="rounded-3xl bg-white p-6 text-gray-900 shadow-lg">
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-3 text-xl font-extrabold">{title}</h3>
      <p className="mt-2 leading-7 text-gray-800">{text}</p>
    </article>
  )
}
