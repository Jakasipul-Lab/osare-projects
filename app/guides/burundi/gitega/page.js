import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Gitega, Gishora Drummers & the Source of the Nile, Burundi | OSARE",
  description: "Visit Gitega, the Gishora royal drummers and the pyramid at the Source of the Nile in Rutovu, Burundi: getting there, best time and itineraries.",
  path: '/guides/burundi/gitega',
})

const d = {
  "name": "Gitega & the Source of the Nile",
  "shortName": "Gitega",
  "intro": "Central and southern Burundi is the cultural heartland: Gitega with its museum, the Gishora royal drummers and the stone pyramid at Rutovu that marks the southernmost source of the Nile.",
  "heroImage": "https://images.unsplash.com/photo-1672575659057-a2061f9a576b?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Green fields and mountains in Burundi",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Central Burundi (Gitega) and the south (Rutovu)"
    },
    {
      "icon": "🏛️",
      "title": "Gitega",
      "value": "The political capital of Burundi"
    },
    {
      "icon": "🥁",
      "title": "Gishora",
      "value": "Royal drum sanctuary in Gitega province"
    },
    {
      "icon": "💧",
      "title": "Nile pyramid",
      "value": "At Rutovu, about 120 km from Bujumbura"
    },
    {
      "icon": "🎶",
      "title": "UNESCO",
      "value": "The ritual drumming is on the intangible heritage list"
    },
    {
      "icon": "🚗",
      "title": "From Bujumbura",
      "value": "Gitega is a few hours by road"
    },
    {
      "icon": "⏱️",
      "title": "Visit time",
      "value": "1 to 2 days"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "June to September"
    }
  ],
  "why": [
    "This is the side of Burundi that is not about wildlife. The drummers of Gishora are the country’s signature cultural experience, with a group of men carrying heavy drums and performing in perfect time.",
    "The Source of the Nile is a pleasant outing. Burundians say a spring here is the southernmost source of the Nile, and a pyramid has been built on the spot, although Rwanda’s Nyungwe also claims a source and the truth is debated.",
    "Between the two you also see countryside, villages and hills that most visitors to Africa never reach."
  ],
  "activitiesIntro": "Culture and countryside make up this trip.",
  "activities": [
    {
      "icon": "🥁",
      "title": "Gishora drum sanctuary",
      "text": "Watch royal drummers rehearse or perform at the sanctuary near Gitega.",
      "color": "amber"
    },
    {
      "icon": "🏛️",
      "title": "Gitega museum and town",
      "text": "Visit the national museum and walk the town.",
      "color": "green"
    },
    {
      "icon": "💧",
      "title": "Source of the Nile",
      "text": "Climb to the pyramid at Rutovu and enjoy the views.",
      "color": "blue"
    },
    {
      "icon": "🌄",
      "title": "Countryside drive",
      "text": "Hills, farms and village life along the way.",
      "color": "green"
    },
    {
      "icon": "🛍️",
      "title": "Crafts",
      "text": "Look for baskets, pottery and woven goods.",
      "color": "amber"
    },
    {
      "icon": "📸",
      "title": "Photography",
      "text": "Drummers and landscapes make strong pictures.",
      "color": "blue"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1672575659057-a2061f9a576b?q=80&w=800&auto=format&fit=crop",
      "alt": "Green fields and mountains in Burundi",
      "caption": "Green fields and mountains"
    },
    {
      "src": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=800&auto=format&fit=crop",
      "alt": "Green hills and mountains near Cankuzo, Burundi",
      "caption": "Hill country in eastern Burundi"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Culture, history and rolling hills.",
  "highlights": [
    {
      "icon": "🥁",
      "title": "Royal drummers",
      "text": "Drums carried on the head and played in unison."
    },
    {
      "icon": "💧",
      "title": "Nile pyramid",
      "text": "A stone marker at a spring in Rutovu."
    },
    {
      "icon": "🏛️",
      "title": "National museum",
      "text": "History and crafts in Gitega."
    },
    {
      "icon": "🌄",
      "title": "Highland farms",
      "text": "Terraces and village views."
    },
    {
      "icon": "🌊",
      "title": "Waterfalls",
      "text": "The Karera falls near Rutana are a pretty add-on."
    },
    {
      "icon": "🍌",
      "title": "Local food",
      "text": "Beans, plantain and fresh produce at markets."
    }
  ],
  "seasonsIntro": "Roads are easier in the dry months.",
  "seasons": [
    {
      "months": "June to September",
      "title": "Dry season",
      "text": "The easiest months for the long drives to Gitega and Rutovu and for the pyramid climb."
    },
    {
      "months": "October to November",
      "title": "Short rains",
      "text": "Green hills and showers in the afternoon. Start early to finish the drive in the dry."
    },
    {
      "months": "December to January",
      "title": "Short dry season",
      "text": "Often dry, a good second window for a culture trip."
    },
    {
      "months": "February to May",
      "title": "Main rains",
      "text": "The wettest months, with slow, muddy country roads. Ask your operator to confirm drum times."
    }
  ],
  "gettingIntro": "Plan this as a road trip with a driver from Bujumbura.",
  "getting": [
    {
      "icon": "🚗",
      "title": "Gitega",
      "text": "A few hours by road from Bujumbura."
    },
    {
      "icon": "💧",
      "title": "Rutovu",
      "text": "About 120 km from Bujumbura, usually combined with Gitega or done as a long day."
    },
    {
      "icon": "🧭",
      "title": "Guide",
      "text": "Arrange a driver-guide who knows the drum sites."
    },
    {
      "icon": "📞",
      "title": "Drum visits",
      "text": "Ask your operator to confirm times for Gishora before you go."
    }
  ],
  "itineraries": [
    {
      "title": "Drummers Day Trip",
      "sub": "1 day",
      "days": [
        "Drive to Gishora from Bujumbura, watch the drummers, return."
      ]
    },
    {
      "title": "Culture and Nile",
      "sub": "2 days",
      "days": [
        "Drive to Gitega and Gishora.",
        "Source of the Nile at Rutovu, then return."
      ]
    },
    {
      "title": "Burundi Highlights",
      "sub": "4 days",
      "days": [
        "Arrive and see the lake.",
        "Gitega and Gishora.",
        "Rutovu.",
        "Return and depart."
      ]
    }
  ],
  "stayIntro": "Facilities are modest outside Bujumbura.",
  "stay": [
    {
      "icon": "🏡",
      "title": "Gitega guesthouses",
      "text": "Simple rooms in the city."
    },
    {
      "icon": "🏨",
      "title": "Bujumbura hotels",
      "text": "Many do the trip as a day tour."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Ask your operator."
    }
  ],
  "prep": [
    "Bring cash for entry, tips and crafts.",
    "Wear comfortable shoes for the pyramid climb.",
    "Ask before taking photos of people.",
    "Start early to cover long roads.",
    "Bring water and snacks.",
    "Carry a rain jacket in the wet months."
  ],
  "faqs": [
    {
      "q": "What is Gishora?",
      "a": "A royal drum sanctuary near Gitega where drummers perform."
    },
    {
      "q": "Why are the drummers famous?",
      "a": "Their ritual drumming is on UNESCO’s intangible heritage list."
    },
    {
      "q": "Is this really the source of the Nile?",
      "a": "Burundi says it is the southernmost source. Rwanda’s Nyungwe also claims one, so it is debated."
    },
    {
      "q": "Where is the pyramid?",
      "a": "At Rutovu in southern Burundi, about 120 km from Bujumbura."
    },
    {
      "q": "Can I do it as a day trip?",
      "a": "Gishora can be a long day trip from Bujumbura. Rutovu is better with an overnight."
    },
    {
      "q": "Is Gitega the capital?",
      "a": "Yes, it is the political capital of Burundi."
    }
  ],
  "related": [
    {
      "href": "/guides/burundi/bujumbura",
      "label": "Bujumbura & Lake Tanganyika",
      "text": "Beaches and the lakeside capital."
    },
    {
      "href": "/guides/burundi/rusizi",
      "label": "Rusizi National Park",
      "text": "Hippos and birds near Bujumbura."
    },
    {
      "href": "/guides/burundi/kibira",
      "label": "Kibira National Park",
      "text": "Montane rainforest with chimpanzees."
    },
    {
      "href": "/guides/burundi",
      "label": "Burundi Travel Guide",
      "text": "The whole country at a glance."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1672575659057-a2061f9a576b?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green fields and mountains in Burundi",
      "caption": "Gitega & the Source of the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=1600&auto=format&fit=crop",
      "alt": "Green hills and mountains near Cankuzo, Burundi",
      "caption": "Hill country in eastern Burundi"
    },
    {
      "src": "https://images.unsplash.com/photo-1672575659188-e7dd57652db3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A green hill covered with grass in Burundi",
      "caption": "Grassy hills in Burundi"
    },
    {
      "src": "https://images.unsplash.com/photo-1675975680141-154c90876e8e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A large waterfall with a tree in front of it in Burundi",
      "caption": "A waterfall in Burundi"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1672575659057-a2061f9a576b?q=80&w=900&auto=format&fit=crop",
      "alt": "Green fields and mountains in Burundi",
      "caption": "Green fields and mountains"
    },
    {
      "src": "https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=900&auto=format&fit=crop",
      "alt": "Green hills and mountains near Cankuzo, Burundi",
      "caption": "Hill country in eastern Burundi"
    },
    {
      "src": "https://images.unsplash.com/photo-1672575659188-e7dd57652db3?q=80&w=900&auto=format&fit=crop",
      "alt": "A green hill covered with grass in Burundi",
      "caption": "Grassy hills in Burundi"
    },
    {
      "src": "https://images.unsplash.com/photo-1675975680141-154c90876e8e?q=80&w=900&auto=format&fit=crop",
      "alt": "A large waterfall with a tree in front of it in Burundi",
      "caption": "A waterfall in Burundi"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1672575659188-e7dd57652db3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A green hill covered with grass in Burundi",
      "kicker": "Gitega",
      "title": "Grassy hills in Burundi"
    },
    {
      "src": "https://images.unsplash.com/photo-1675975680141-154c90876e8e?q=80&w=1600&auto=format&fit=crop",
      "alt": "A large waterfall with a tree in front of it in Burundi",
      "kicker": "Gitega",
      "title": "A waterfall in Burundi"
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
              href="/guides/burundi"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Burundi Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Burundi Destination Guide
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
          <GuideTripCta country="Burundi" links={d.links} />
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
              href="/guides/burundi"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Burundi Travel Guide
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
            href="/guides/burundi"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Burundi Travel Guide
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
