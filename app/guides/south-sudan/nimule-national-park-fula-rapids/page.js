import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Nimule National Park & Fula Rapids: South Sudan Guide | OSARE",
  description: "Visit Nimule National Park in South Sudan: the Fula Rapids on the White Nile, elephants, hippos, how to get there from Juba and Uganda, and the best time.",
  path: '/guides/south-sudan/nimule-national-park-fula-rapids',
})

const d = {
  "name": "Nimule National Park & Fula Rapids",
  "shortName": "Nimule",
  "intro": "Nimule National Park lies on the Uganda border, where the White Nile roars through the Fula Rapids between granite islands. It is the most accessible national park in South Sudan, with elephants, hippos and kob and a gentle welcome for first-time visitors.",
  "heroImage": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "The Nile flowing over rocks and falls",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Eastern Equatoria, on the border with Uganda"
    },
    {
      "icon": "🏞️",
      "title": "Size",
      "value": "About 410 km²"
    },
    {
      "icon": "📅",
      "title": "Established",
      "value": "1954"
    },
    {
      "icon": "🌊",
      "title": "River",
      "value": "The White Nile forms the park’s eastern edge for about 48 km"
    },
    {
      "icon": "🐘",
      "title": "Wildlife",
      "value": "Elephants, hippos, Uganda kob and many birds"
    },
    {
      "icon": "🚗",
      "title": "From Juba",
      "value": "3 to 4 hours by paved road"
    },
    {
      "icon": "🛂",
      "title": "Border",
      "value": "Nimule is a designated entry point for the e-visa"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "December to February"
    }
  ],
  "why": [
    "Nimule is the easiest way to experience South Sudan’s wild side. The park is close to the Ugandan border, so it is a natural first stop for travellers arriving by road and a short drive from Juba.",
    "The Fula Rapids are the highlight. The Nile narrows and tumbles between granite outcrops, with mist in the air and fish eagles overhead. Hippos and crocodiles live in the river, so walks and views are done from the bank with a guide.",
    "The park joins forest reserves on the Uganda side, so it is also a good place for birdwatching. It is a calm and scenic introduction to the country."
  ],
  "activitiesIntro": "Plan a day or two for walks, river views and wildlife.",
  "activities": [
    {
      "icon": "🌊",
      "title": "Fula Rapids",
      "text": "Walk to the viewpoints and watch the Nile thunder through the granite channels.",
      "color": "blue"
    },
    {
      "icon": "🐘",
      "title": "Wildlife walk",
      "text": "Look for elephants, hippos and kob with park rangers.",
      "color": "green"
    },
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "Spot fish eagles, waterbirds and forest birds along the river.",
      "color": "amber"
    },
    {
      "icon": "🚤",
      "title": "River trips",
      "text": "Take a boat or airboat trip with an operator where available.",
      "color": "blue"
    },
    {
      "icon": "🌅",
      "title": "Sunset on the Nile",
      "text": "Watch the light fade over the river from the bank.",
      "color": "amber"
    },
    {
      "icon": "🏘️",
      "title": "Nimule town",
      "text": "Visit the border town, its market and local restaurants.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=800&auto=format&fit=crop",
      "alt": "The Nile at Murchison Falls in Uganda, before it flows north into South Sudan",
      "caption": "The Nile in Uganda, upstream of Nimule"
    },
    {
      "src": "https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=800&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; the same river carries hippos through Nimule",
      "caption": "Hippos live along the Nile"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Rapids, wildlife and river scenery.",
  "highlights": [
    {
      "icon": "🌊",
      "title": "Fula Rapids",
      "text": "The Nile squeezed between granite outcrops."
    },
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "Common along the river and in the pools."
    },
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "Seen in the park and along the river."
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "text": "Fish eagles and many waterbirds."
    },
    {
      "icon": "🌳",
      "title": "Riverine forest",
      "text": "Green forest along the Nile."
    },
    {
      "icon": "🏞️",
      "title": "Easy access",
      "text": "The most visited park in South Sudan."
    }
  ],
  "seasonsIntro": "The dry months are best for walking and for clear views of the rapids.",
  "seasons": [
    {
      "months": "December to February",
      "title": "Dry season",
      "text": "The best time for most visitors, with firm tracks, clear skies and comfortable walks to the Fula Rapids viewpoints."
    },
    {
      "months": "March to April",
      "title": "Heat building",
      "text": "Hot days at the border, with the first rains arriving towards the end of the period."
    },
    {
      "months": "May to October",
      "title": "Rainy season",
      "text": "Green scenery and a high river, but heavy rain makes tracks soft and walks slippery."
    },
    {
      "months": "November",
      "title": "Shoulder month",
      "text": "Rains ease and travel becomes comfortable again."
    }
  ],
  "gettingIntro": "Nimule is easy to reach by road from Juba or from Uganda.",
  "getting": [
    {
      "icon": "🚗",
      "title": "From Juba",
      "text": "The paved road takes about 3 to 4 hours by car, and shared minibuses also run the route."
    },
    {
      "icon": "🛂",
      "title": "From Uganda",
      "text": "Nimule is the main land crossing from northern Uganda. Check that your e-visa lists this border."
    },
    {
      "icon": "🥾",
      "title": "In the park",
      "text": "Walk with a ranger or guide, and never go near the water alone."
    },
    {
      "icon": "🧭",
      "title": "Operators",
      "text": "An operator can arrange transport, lodging and a park guide."
    }
  ],
  "itineraries": [
    {
      "title": "Nimule Day Trip",
      "sub": "1 day",
      "days": [
        "Drive from Juba, walk to the Fula Rapids and return."
      ]
    },
    {
      "title": "Nimule Overnight",
      "sub": "2 days",
      "days": [
        "Drive to Nimule, rapids walk at sunset.",
        "Morning wildlife walk, then return to Juba."
      ]
    },
    {
      "title": "Juba and Nimule",
      "sub": "4 days",
      "days": [
        "Arrive in Juba.",
        "Jebel Kujur at dawn, then drive to Nimule.",
        "Park walk and rapids.",
        "Return to Juba."
      ]
    }
  ],
  "stayIntro": "Simple lodges in Nimule town are the usual choice.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Border-town lodges",
      "text": "Basic rooms close to the park."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Arranged through an operator."
    },
    {
      "icon": "🏡",
      "title": "Guesthouses",
      "text": "Local guesthouses in Nimule."
    }
  ],
  "prep": [
    "Do not swim in the river, because it has hippos and crocodiles.",
    "Wear sturdy shoes for the rocks.",
    "Bring binoculars for birds.",
    "Carry insect repellent and sun protection.",
    "Bring US dollars in cash.",
    "Walk with a guide or ranger."
  ],
  "faqs": [
    {
      "q": "What are the Fula Rapids?",
      "a": "A stretch of the White Nile where the river narrows and rushes between granite outcrops."
    },
    {
      "q": "Is Nimule the easiest park to visit?",
      "a": "Yes. It is on the Uganda border and a few hours from Juba on a paved road."
    },
    {
      "q": "Which animals can I see?",
      "a": "Elephants, hippos, Uganda kob and many birds."
    },
    {
      "q": "How long should I stay?",
      "a": "A day trip covers the rapids, and one night gives time for a wildlife walk."
    },
    {
      "q": "How do I get there from Juba?",
      "a": "By car or shared minibus on the paved road, about 3 to 4 hours."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on routes before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/south-sudan",
      "label": "South Sudan Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/south-sudan/juba-jebel-kujur",
      "label": "Juba & Jebel Kujur",
      "text": "The capital, the Nile and a dawn hill walk."
    },
    {
      "href": "/guides/south-sudan/imatong-mountains-mount-kinyeti",
      "label": "Imatong Mountains",
      "text": "Cloud forest and Mount Kinyeti, the highest peak."
    },
    {
      "href": "/guides/uganda/murchison-falls",
      "label": "Murchison Falls, Uganda",
      "text": "Where the Nile heads north into South Sudan."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=1600&auto=format&fit=crop",
      "alt": "The Nile flowing over rocks and falls",
      "caption": "Nimule National Park & Fula Rapids"
    },
    {
      "src": "https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=1600&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; the same river carries hippos through Nimule",
      "caption": "Hippos live along the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1712642436580-c591b32a6353?q=80&w=1600&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; hippos also live along the White Nile in South Sudan",
      "caption": "A hippo on the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=1600&auto=format&fit=crop",
      "alt": "Uganda kob in Murchison Falls National Park; its close relative, the white-eared kob, migrates through South Sudan",
      "caption": "Kob live in the Nile grasslands"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=900&auto=format&fit=crop",
      "alt": "The Nile at Murchison Falls in Uganda, before it flows north into South Sudan",
      "caption": "The Nile in Uganda, upstream of Nimule"
    },
    {
      "src": "https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=900&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; the same river carries hippos through Nimule",
      "caption": "Hippos live along the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1712642436580-c591b32a6353?q=80&w=900&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; hippos also live along the White Nile in South Sudan",
      "caption": "A hippo on the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=900&auto=format&fit=crop",
      "alt": "Uganda kob in Murchison Falls National Park; its close relative, the white-eared kob, migrates through South Sudan",
      "caption": "Kob live in the Nile grasslands"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1712642436580-c591b32a6353?q=80&w=1600&auto=format&fit=crop",
      "alt": "A hippo on the Nile in Uganda; hippos also live along the White Nile in South Sudan",
      "kicker": "Nimule",
      "title": "A hippo on the Nile"
    },
    {
      "src": "https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=1600&auto=format&fit=crop",
      "alt": "Uganda kob in Murchison Falls National Park; its close relative, the white-eared kob, migrates through South Sudan",
      "kicker": "Nimule",
      "title": "Kob live in the Nile grasslands"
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
              href="/guides/south-sudan"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← South Sudan Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              South Sudan Destination Guide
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
              href="/guides/south-sudan"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              South Sudan Travel Guide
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
            href="/guides/south-sudan"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to South Sudan Travel Guide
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
