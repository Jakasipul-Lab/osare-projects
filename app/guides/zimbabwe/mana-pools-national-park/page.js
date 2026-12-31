import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Mana Pools Zimbabwe: Walking Safaris, Canoeing & Travel Guide | OSARE",
  description: "Plan a trip to Mana Pools National Park, Zimbabwe: walking safaris, canoeing on the Zambezi, UNESCO status, best time and how to get there.",
  path: '/guides/zimbabwe/mana-pools-national-park',
})

const d = {
  "name": "Mana Pools National Park",
  "shortName": "Mana Pools",
  "intro": "Mana Pools lies on the lower Zambezi, a UNESCO World Heritage site known for walking among wildlife and for canoeing past hippos and elephants. It is one of Africa’s wildest and most beautiful safari areas.",
  "heroImage": "https://images.unsplash.com/photo-1792133604406-35c60b4e14da?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Elephants at the edge of the Zambezi at Mana Pools",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Northern Zimbabwe, on the Zambezi, bordering Zambia"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "World Heritage site since 1984, with the Sapi and Chewore Safari Areas"
    },
    {
      "icon": "📏",
      "title": "Size",
      "value": "Park 219,600 ha, the whole site about 676,600 ha"
    },
    {
      "icon": "🥾",
      "title": "Speciality",
      "value": "Guided walking safaris and canoeing"
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "value": "More than 350 species"
    },
    {
      "icon": "🐘",
      "title": "Wildlife",
      "value": "Elephants, buffalo, lions, hippos, crocodiles and wild dog"
    },
    {
      "icon": "🛩️",
      "title": "Access",
      "value": "Small aircraft or a long drive from Harare or Kariba"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Mana Pools is unlike any other park in Zimbabwe. Instead of staying in a vehicle, visitors can walk among elephants and other wildlife with a qualified guide. The setting is superb: floodplains, riverside forests and the wide Zambezi, with the escarpment behind.",
    "The park is also known for its elephants, which stand on their hind legs to reach acacia pods, and for the pools left behind by the river that draw wildlife in the dry season.",
    "It is remote and not for everyone, but it rewards travellers with a true wilderness feel and a close connection to the land."
  ],
  "activitiesIntro": "Walking and canoeing are the highlights.",
  "activities": [
    {
      "icon": "🥾",
      "title": "Walking safari",
      "text": "Walk with a licensed guide among elephants, zebras and antelope.",
      "color": "green"
    },
    {
      "icon": "🛶",
      "title": "Canoeing",
      "text": "Paddle the Zambezi with a guide and see hippos and elephants from the water.",
      "color": "blue"
    },
    {
      "icon": "🚙",
      "title": "Game drives",
      "text": "Drive the riverside tracks for lions and wild dog.",
      "color": "amber"
    },
    {
      "icon": "🐦",
      "title": "Birdwatching",
      "text": "Look for the many river and forest birds.",
      "color": "blue"
    },
    {
      "icon": "🌅",
      "title": "Sunset on the river",
      "text": "Watch the light fade over the Zambezi and the Zambian hills.",
      "color": "amber"
    },
    {
      "icon": "📷",
      "title": "Photography",
      "text": "Capture elephants and light on the floodplain.",
      "color": "green"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "River, floodplain and big wildlife.",
  "highlights": [
    {
      "icon": "🐘",
      "title": "Elephants",
      "text": "Including those that reach for pods."
    },
    {
      "icon": "🦁",
      "title": "Lions",
      "text": "Prides along the river."
    },
    {
      "icon": "🦛",
      "title": "Hippos",
      "text": "In the Zambezi and in the pools."
    },
    {
      "icon": "🐊",
      "title": "Crocodiles",
      "text": "On the sandbanks."
    },
    {
      "icon": "🐦",
      "title": "Birds",
      "text": "More than 350 species."
    },
    {
      "icon": "🌾",
      "title": "Floodplain",
      "text": "Wide, open plains beside the river."
    }
  ],
  "seasonsIntro": "Visit in the dry season. Roads can become impassable in the rains.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "The best time for wildlife. Animals gather at waterholes and rivers, the bush is thinner and days are comfortable."
    },
    {
      "months": "November to December",
      "title": "Hot, first rains",
      "text": "Hot days as the rains start. Green landscapes and good birding, but some roads become difficult."
    },
    {
      "months": "January to April",
      "title": "Green season",
      "text": "Lush scenery, fewer visitors and lower prices. Victoria Falls is at its fullest from February to May."
    },
    {
      "months": "Year-round",
      "title": "Victoria Falls",
      "text": "The falls can be seen all year, with a very full flow in the wet season and clearer views later in the year."
    }
  ],
  "gettingIntro": "Mana Pools is remote, so trips are best arranged with an operator.",
  "getting": [
    {
      "icon": "🛩️",
      "title": "By air",
      "text": "Small aircraft fly to airstrips near the camps from Harare and Kariba."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "A long drive from Harare, usually in a 4x4. Roads are difficult in the rains."
    },
    {
      "icon": "🧭",
      "title": "Operator",
      "text": "A specialist operator arranges camps, guides, permits and transport."
    },
    {
      "icon": "🏞️",
      "title": "Season",
      "text": "Many camps close in the wet season."
    }
  ],
  "itineraries": [
    {
      "title": "Mana Pools Taster",
      "sub": "3 days",
      "days": [
        "Fly to Mana Pools, game drive and walk.",
        "Canoe on the Zambezi and walk.",
        "Morning walk and fly out."
      ]
    },
    {
      "title": "Mana Pools Safari",
      "sub": "5 days",
      "days": [
        "Arrive at the camp.",
        "Walking safari.",
        "Canoeing.",
        "Game drives.",
        "Depart."
      ]
    },
    {
      "title": "Falls and Mana Pools",
      "sub": "8 days",
      "days": [
        "Arrive at Victoria Falls.",
        "Victoria Falls.",
        "Drive to Hwange.",
        "Hwange.",
        "Fly to Mana Pools.",
        "Walking safari.",
        "Canoeing.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Camps are small, tented and set along the river.",
  "stay": [
    {
      "icon": "⛺",
      "title": "Tented camps",
      "text": "Small camps with private tents and river views."
    },
    {
      "icon": "🌿",
      "title": "Campsites",
      "text": "Basic public campsites for self-sufficient travellers."
    },
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "A few lodges on the edge of the park."
    }
  ],
  "prep": [
    "Walk only with a licensed guide.",
    "Wear neutral colours and sturdy shoes.",
    "Bring binoculars, sun protection and a hat.",
    "Ask your doctor about malaria prevention.",
    "Pack light for small aircraft.",
    "Carry cash in US dollars."
  ],
  "faqs": [
    {
      "q": "Why is Mana Pools special?",
      "a": "It allows guided walking among wildlife, and its Zambezi setting is exceptional. It is a UNESCO World Heritage site."
    },
    {
      "q": "Can I canoe on the Zambezi?",
      "a": "Yes, with a qualified guide."
    },
    {
      "q": "When is the best time to visit?",
      "a": "May to October. Roads can become impassable in the rains."
    },
    {
      "q": "How do I get there?",
      "a": "Small aircraft or a long drive by 4x4, arranged through an operator."
    },
    {
      "q": "Is it good for first-time visitors?",
      "a": "It suits adventurous travellers who want a wild experience. Hwange is easier for a first safari."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on access before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/zimbabwe",
      "label": "Zimbabwe Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/zimbabwe/hwange-national-park",
      "label": "Hwange National Park",
      "text": "Zimbabwe’s largest park and its great elephant herds."
    },
    {
      "href": "/guides/zimbabwe/victoria-falls",
      "label": "Victoria Falls",
      "text": "The largest curtain of falling water on Earth."
    },
    {
      "href": "/guides/zimbabwe/matobo-hills",
      "label": "Matobo Hills",
      "text": "Granite hills, rock art and rhino tracking."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1792133604406-35c60b4e14da?q=80&w=1600&auto=format&fit=crop",
      "alt": "Elephants at the edge of the Zambezi at Mana Pools",
      "caption": "Mana Pools National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1653046693456-72e55468c386?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lion yawning at Mana Pools National Park",
      "caption": "A lion at Mana Pools National Park"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1792133604406-35c60b4e14da?q=80&w=900&auto=format&fit=crop",
      "alt": "A herd of elephants on a riverbank at Mana Pools",
      "caption": "Elephants beside the Zambezi at Mana Pools"
    },
    {
      "src": "https://images.unsplash.com/photo-1653046693456-72e55468c386?q=80&w=900&auto=format&fit=crop",
      "alt": "A lion yawning at Mana Pools National Park",
      "caption": "A lion at Mana Pools National Park"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1792133604406-35c60b4e14da?q=80&w=1600&auto=format&fit=crop",
      "alt": "A herd of elephants on a riverbank at Mana Pools",
      "kicker": "Mana Pools",
      "title": "Elephants beside the Zambezi at Mana Pools"
    },
    {
      "src": "https://images.unsplash.com/photo-1653046693456-72e55468c386?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lion yawning at Mana Pools National Park",
      "kicker": "Mana Pools",
      "title": "A lion at Mana Pools National Park"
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
              href="/guides/zimbabwe"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Zimbabwe Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Zimbabwe Destination Guide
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
          <GuideTripCta country="Zimbabwe" links={d.links} />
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
              href="/guides/zimbabwe"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Zimbabwe Travel Guide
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
            href="/guides/zimbabwe"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Zimbabwe Travel Guide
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
