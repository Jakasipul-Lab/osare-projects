import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "South Sudan Travel Guide: Great Nile Migration, Nimule, Imatong Mountains & Juba | OSARE",
  description: "Plan a trip to South Sudan: the Great Nile Migration, Nimule National Park, the Imatong Mountains and Juba, with best time, entry, itineraries and FAQs.",
  path: '/guides/south-sudan',
})

const d = {
  "name": "South Sudan",
  "shortName": "South Sudan",
  "intro": "South Sudan is home to the largest land mammal migration on Earth, an annual movement of about six million antelope, along with the White Nile, the rapids of Nimule and the cloud forests of the Imatong Mountains. It is a place for adventurous travellers who want wild Africa with almost no crowds.",
  "heroImage": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "A kob antelope in the savannah near the Nile",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "East-central Africa, bordering Uganda, Kenya, Ethiopia, Sudan, DR Congo and the Central African Republic"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Juba, on the White Nile"
    },
    {
      "icon": "🦌",
      "title": "Big draw",
      "value": "The Great Nile Migration of about six million antelope"
    },
    {
      "icon": "⛰️",
      "title": "Highest point",
      "value": "Mount Kinyeti, 3,187 m, in the Imatong Mountains"
    },
    {
      "icon": "🌊",
      "title": "River",
      "value": "The White Nile runs through the country"
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "value": "E-visa for most visitors, through Juba airport or designated border crossings"
    },
    {
      "icon": "💵",
      "title": "Money",
      "value": "Bring US dollars in cash"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "December to February"
    }
  ],
  "why": [
    "South Sudan holds one of the great wildlife spectacles of the planet. An aerial survey announced in 2024 confirmed that about six million white-eared kob, Mongalla gazelle, tiang and Bohor reedbuck move across the Boma and Badingilo landscape each year, the largest land mammal migration on Earth.",
    "Away from the herds there is a lot to discover. The White Nile enters the country over the Fula Rapids at Nimule, the Sudd is one of the world’s largest wetlands, and the Imatong Mountains rise to cloud forests and waterfalls on the Ugandan border. Cattle camps and traditional cultures add a living side to the landscape.",
    "It is a new frontier for travel. Services are basic, trips are arranged by local operators and there are very few other visitors. For travellers who want something truly different from the well-known safari circuits, that is exactly the appeal."
  ],
  "activitiesIntro": "Most trips combine Juba with Nimule and the mountains, with the migration as the big expedition.",
  "activities": [
    {
      "icon": "🦌",
      "title": "Great Nile Migration",
      "text": "Travel with an operator to the Boma and Badingilo landscape to see the herds, usually as an expedition.",
      "color": "amber"
    },
    {
      "icon": "🌊",
      "title": "Fula Rapids",
      "text": "Walk beside the White Nile as it rushes through granite channels at Nimule National Park.",
      "color": "blue"
    },
    {
      "icon": "🐘",
      "title": "Wildlife at Nimule",
      "text": "Look for elephants, hippos and kob on a park walk or drive.",
      "color": "green"
    },
    {
      "icon": "⛰️",
      "title": "Mount Kinyeti",
      "text": "Hike through cloud forest in the Imatong Mountains towards the highest peak.",
      "color": "green"
    },
    {
      "icon": "🌅",
      "title": "Jebel Kujur",
      "text": "Climb the rocky hill above Juba at dawn for a view over the city and the Nile.",
      "color": "amber"
    },
    {
      "icon": "🐄",
      "title": "Cattle camps",
      "text": "Visit cattle camps with a local guide and learn about the life of pastoral communities.",
      "color": "amber"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=800&auto=format&fit=crop",
      "alt": "Uganda kob in Murchison Falls National Park; its close relative, the white-eared kob, migrates through South Sudan",
      "caption": "Uganda kob, a close relative of the white-eared kob"
    },
    {
      "src": "https://images.unsplash.com/photo-1712642436580-c591b32a6353?q=80&w=800&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; hippos also live along the White Nile in South Sudan",
      "caption": "A hippo on the Nile"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "🦌",
      "title": "Boma & Badingilo",
      "text": "The heart of the Great Nile Migration."
    },
    {
      "icon": "🌊",
      "title": "Nimule National Park",
      "text": "Nile rapids, elephants and the easiest park to reach."
    },
    {
      "icon": "⛰️",
      "title": "Imatong Mountains",
      "text": "Cloud forest and Mount Kinyeti."
    },
    {
      "icon": "🏙️",
      "title": "Juba",
      "text": "The capital, markets and Jebel Kujur."
    },
    {
      "icon": "🌿",
      "title": "The Sudd",
      "text": "A vast wetland on the White Nile, rich in birds."
    },
    {
      "icon": "🐄",
      "title": "Cattle camps",
      "text": "Pastoral life on the Nile plains."
    }
  ],
  "seasonsIntro": "The dry months from December to February are the best time to travel, and wildlife viewing is at its easiest.",
  "seasons": [
    {
      "months": "December to February",
      "title": "Dry season",
      "text": "The best time for most visitors, with firm tracks, clear skies and easier wildlife viewing."
    },
    {
      "months": "March to April",
      "title": "Heat building",
      "text": "Hot days, with the first rains arriving towards the end of the period."
    },
    {
      "months": "May to October",
      "title": "Rainy season",
      "text": "Heavy rains, green landscapes and soft roads. Herds of antelope gather in the south during these months."
    },
    {
      "months": "November",
      "title": "Shoulder month",
      "text": "Rains ease and travel becomes comfortable again."
    }
  ],
  "gettingIntro": "Trips are arranged with a local operator who handles permits, transport and camps.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Juba International Airport is the main entry point, with regional flights from Nairobi, Entebbe, Addis Ababa and other hubs."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "Most visitors apply for an e-visa online before travel. The e-visa covers entry through Juba airport and designated land borders, so check the exact entry points when you apply. The fee was around US$100 for a tourist visa at the time of writing."
    },
    {
      "icon": "🚗",
      "title": "By road from Uganda",
      "text": "Nimule is the main border crossing from Uganda, and the paved road from Nimule to Juba takes about 3 to 4 hours."
    },
    {
      "icon": "🚙",
      "title": "Inside the country",
      "text": "A 4x4 with a driver-guide is the usual way to travel beyond the main roads."
    }
  ],
  "itineraries": [
    {
      "title": "Juba and Nimule",
      "sub": "4 days",
      "days": [
        "Arrive in Juba and explore the city.",
        "Dawn walk up Jebel Kujur, then drive to Nimule.",
        "Park walk and the Fula Rapids.",
        "Return to Juba and depart."
      ]
    },
    {
      "title": "Rapids and Mountains",
      "sub": "8 days",
      "days": [
        "Arrive in Juba.",
        "Drive to Nimule National Park.",
        "Fula Rapids and wildlife walk.",
        "Return towards Juba.",
        "Drive towards Torit and the Imatong foothills.",
        "Hike in the Imatong forest.",
        "Return towards Juba.",
        "Depart."
      ]
    },
    {
      "title": "Great Nile Migration Expedition",
      "sub": "7 days",
      "days": [
        "Arrive in Juba and prepare with your operator.",
        "Travel to the Boma and Badingilo landscape.",
        "Wildlife viewing on foot and by vehicle.",
        "Wildlife viewing and a visit to a local community.",
        "Further viewing as the herds move.",
        "Return towards Juba.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Accommodation is limited and best arranged by your operator.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Juba hotels",
      "text": "Hotels and guesthouses in the capital."
    },
    {
      "icon": "🏡",
      "title": "Lodges near Nimule",
      "text": "Simple lodges at the border town, used by many visitors."
    },
    {
      "icon": "⛺",
      "title": "Expedition camps",
      "text": "Tented camps in remote areas, arranged by your operator."
    }
  ],
  "prep": [
    "Apply for your e-visa early and carry a printed copy.",
    "Bring US dollars in cash, in clean notes, because cards are rarely accepted.",
    "Pack sun protection, insect repellent and a hat.",
    "Check vaccination requirements with your doctor, including yellow fever.",
    "Ask before photographing people and ask your guide about local rules.",
    "Travel with a local operator who knows the routes and the communities."
  ],
  "faqs": [
    {
      "q": "What is the Great Nile Migration?",
      "a": "Each year about six million white-eared kob, Mongalla gazelle, tiang and Bohor reedbuck move across the Boma and Badingilo landscape in South Sudan, the largest land mammal migration on Earth."
    },
    {
      "q": "When is the best time to visit?",
      "a": "December to February is the most comfortable and gives the best access. The rains from May to October make roads difficult."
    },
    {
      "q": "Do I need a visa?",
      "a": "Most visitors need an e-visa, applied for online before travel. Citizens of some neighbouring countries may be exempt, so check the current rules."
    },
    {
      "q": "How do I get around?",
      "a": "With a local operator and a 4x4. Shared minibuses run the paved road between Juba and Nimule."
    },
    {
      "q": "How many days do I need?",
      "a": "Four days covers Juba and Nimule. A week or more adds the mountains or the migration."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on routes before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/south-sudan/boma-badingilo-great-nile-migration",
      "label": "Boma & Badingilo",
      "text": "The largest land mammal migration on Earth."
    },
    {
      "href": "/guides/south-sudan/nimule-national-park-fula-rapids",
      "label": "Nimule & Fula Rapids",
      "text": "Nile rapids, hippos and elephants on the Uganda border."
    },
    {
      "href": "/guides/south-sudan/imatong-mountains-mount-kinyeti",
      "label": "Imatong Mountains",
      "text": "Cloud forest and Mount Kinyeti, the highest peak."
    },
    {
      "href": "/guides/south-sudan/juba-jebel-kujur",
      "label": "Juba & Jebel Kujur",
      "text": "The capital, the Nile and a dawn hill walk."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=1600&auto=format&fit=crop",
      "alt": "A kob antelope in the savannah near the Nile",
      "caption": "South Sudan"
    },
    {
      "src": "https://images.unsplash.com/photo-1712642436580-c591b32a6353?q=80&w=1600&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; hippos also live along the White Nile in South Sudan",
      "caption": "A hippo on the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=1600&auto=format&fit=crop",
      "alt": "The Nile at Murchison Falls in Uganda, before it flows north into South Sudan",
      "caption": "The Nile at Murchison Falls, Uganda"
    },
    {
      "src": "https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=1600&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; the same river carries hippos through Nimule",
      "caption": "Hippos live along the Nile"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=900&auto=format&fit=crop",
      "alt": "Uganda kob in Murchison Falls National Park; its close relative, the white-eared kob, migrates through South Sudan",
      "caption": "Uganda kob, a close relative of the white-eared kob"
    },
    {
      "src": "https://images.unsplash.com/photo-1712642436580-c591b32a6353?q=80&w=900&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; hippos also live along the White Nile in South Sudan",
      "caption": "A hippo on the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=900&auto=format&fit=crop",
      "alt": "The Nile at Murchison Falls in Uganda, before it flows north into South Sudan",
      "caption": "The Nile at Murchison Falls, Uganda"
    },
    {
      "src": "https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=900&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; the same river carries hippos through Nimule",
      "caption": "Hippos live along the Nile"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=1600&auto=format&fit=crop",
      "alt": "The Nile at Murchison Falls in Uganda, before it flows north into South Sudan",
      "kicker": "South Sudan",
      "title": "The Nile at Murchison Falls, Uganda"
    },
    {
      "src": "https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=1600&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; the same river carries hippos through Nimule",
      "kicker": "South Sudan",
      "title": "Hippos live along the Nile"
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
              href="/guides"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Travel Guides
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              South Sudan Travel Guide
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
          <GuideTripCta country="South Sudan" links={d.links} />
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
