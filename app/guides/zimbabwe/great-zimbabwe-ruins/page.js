import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Great Zimbabwe Ruins: Guide to the Medieval Stone City | OSARE",
  description: "Visit Great Zimbabwe near Masvingo: the Hill Complex, the Great Enclosure, UNESCO status, history, how to get there and the best time.",
  path: '/guides/zimbabwe/great-zimbabwe-ruins',
})

const d = {
  "name": "Great Zimbabwe Ruins",
  "shortName": "Great Zimbabwe",
  "intro": "Great Zimbabwe is a medieval stone city near Masvingo that gave the country its name. Its massive dry-stone walls were built without mortar by the ancestors of the Shona people and are among the most important archaeological sites in sub-Saharan Africa.",
  "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Great-Zimbabwe.jpg?width=1800",
  "heroAlt": "The Great Enclosure and the valley ruins at Great Zimbabwe",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Near Masvingo, in south-eastern Zimbabwe"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "World Heritage site since 1986"
    },
    {
      "icon": "🧱",
      "title": "Construction",
      "value": "Dry-stone walls built without mortar"
    },
    {
      "icon": "📅",
      "title": "Founded",
      "value": "In the 11th century by the Bantu Shona people"
    },
    {
      "icon": "🏙️",
      "title": "Importance",
      "value": "The largest medieval stone city in sub-Saharan Africa"
    },
    {
      "icon": "🚗",
      "title": "From Harare",
      "value": "A long day’s drive south"
    },
    {
      "icon": "⏱️",
      "title": "Visit time",
      "value": "Half a day to a full day"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "Great Zimbabwe was the centre of a powerful kingdom that traded in gold and ivory across the Indian Ocean. The word “zimbabwe” comes from a Shona phrase meaning stone houses, and the ruins are a source of national pride.",
    "The site has several parts. The Hill Complex, the oldest section, sits on a rocky hill with sweeping views. The Great Enclosure in the valley has a huge curved outer wall. Smaller ruins lie between them.",
    "A visit is a chance to understand a side of African history that is often overlooked, and a local guide adds a lot to the experience."
  ],
  "activitiesIntro": "Plan a morning to climb the hill and walk the enclosure.",
  "activities": [
    {
      "icon": "⛰️",
      "title": "Hill Complex",
      "text": "Climb the granite hill to the oldest ruins and enjoy the views.",
      "color": "amber"
    },
    {
      "icon": "🧱",
      "title": "Great Enclosure",
      "text": "Walk inside the huge walled enclosure in the valley.",
      "color": "green"
    },
    {
      "icon": "🏛️",
      "title": "Site museum",
      "text": "See artefacts and learn about the city’s history.",
      "color": "blue"
    },
    {
      "icon": "🗺️",
      "title": "Guided tour",
      "text": "Take a local guide to explain the layout and the stories behind the walls.",
      "color": "amber"
    },
    {
      "icon": "📷",
      "title": "Photography",
      "text": "Capture the curved walls and the granite.",
      "color": "green"
    },
    {
      "icon": "🏞️",
      "title": "Lake Mutirikwi",
      "text": "Visit the nearby lake and game park.",
      "color": "blue"
    }
  ],
  "photos": [],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Walls, towers and views.",
  "highlights": [
    {
      "icon": "⛰️",
      "title": "Hill Complex",
      "text": "The oldest part of the city."
    },
    {
      "icon": "🧱",
      "title": "Great Enclosure",
      "text": "A huge curved stone wall."
    },
    {
      "icon": "🗼",
      "title": "Conical tower",
      "text": "A famous stone tower inside the enclosure."
    },
    {
      "icon": "🏛️",
      "title": "Museum",
      "text": "Artefacts from the site."
    },
    {
      "icon": "🌄",
      "title": "Views",
      "text": "Wide views from the hill."
    },
    {
      "icon": "🏞️",
      "title": "Lake Mutirikwi",
      "text": "Lake and wildlife nearby."
    }
  ],
  "seasonsIntro": "Dry months are best for walking and for the clearest views.",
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
  "gettingIntro": "Great Zimbabwe is a day’s drive from Harare or Bulawayo.",
  "getting": [
    {
      "icon": "🚗",
      "title": "From Harare",
      "text": "A long drive of several hours south to Masvingo."
    },
    {
      "icon": "🚗",
      "title": "From Bulawayo",
      "text": "A drive of about 4 to 5 hours."
    },
    {
      "icon": "🧭",
      "title": "Guides",
      "text": "Hire a local guide at the site."
    },
    {
      "icon": "🏞️",
      "title": "Entry",
      "text": "Entry fees are paid at the gate, so carry cash."
    }
  ],
  "itineraries": [
    {
      "title": "Great Zimbabwe Day Trip",
      "sub": "1 day",
      "days": [
        "Visit the Hill Complex, the enclosure and the museum."
      ]
    },
    {
      "title": "Masvingo Overnight",
      "sub": "2 days",
      "days": [
        "Drive to Masvingo, visit the ruins.",
        "Lake Mutirikwi and return."
      ]
    },
    {
      "title": "Heritage Route",
      "sub": "5 days",
      "days": [
        "Arrive in Harare.",
        "Drive to Great Zimbabwe.",
        "Great Zimbabwe ruins.",
        "Drive to Bulawayo.",
        "Matobo Hills."
      ]
    }
  ],
  "stayIntro": "Hotels and lodges are in Masvingo and near the lake.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Masvingo hotels",
      "text": "Hotels in town."
    },
    {
      "icon": "🌿",
      "title": "Lodges",
      "text": "Lodges near Lake Mutirikwi."
    },
    {
      "icon": "⛺",
      "title": "Camping",
      "text": "Campsites near the ruins."
    }
  ],
  "prep": [
    "Wear comfortable shoes for climbing.",
    "Bring a hat, sun cream and water.",
    "Hire a local guide.",
    "Carry cash in US dollars.",
    "Start early to avoid the heat.",
    "Respect the site and stay on the paths."
  ],
  "faqs": [
    {
      "q": "What is Great Zimbabwe?",
      "a": "A medieval stone city built from the 11th century, near Masvingo."
    },
    {
      "q": "Who built it?",
      "a": "The ancestors of the Shona people."
    },
    {
      "q": "Is it a UNESCO site?",
      "a": "Yes, inscribed in 1986."
    },
    {
      "q": "How long should I stay?",
      "a": "Half a day to a full day."
    },
    {
      "q": "How far is it from Harare?",
      "a": "A long day’s drive south, so many visitors stay overnight in Masvingo."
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
      "href": "/guides/zimbabwe/matobo-hills",
      "label": "Matobo Hills",
      "text": "Granite hills, rock art and rhino tracking."
    },
    {
      "href": "/guides/zimbabwe/victoria-falls",
      "label": "Victoria Falls",
      "text": "The largest curtain of falling water on Earth."
    },
    {
      "href": "/guides/zimbabwe/hwange-national-park",
      "label": "Hwange National Park",
      "text": "Zimbabwe’s largest park and its great elephant herds."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Great-Zimbabwe.jpg?width=1800",
      "alt": "The Great Enclosure and the valley ruins at Great Zimbabwe",
      "caption": "The Great Enclosure"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/The_Great_Zimbabwe_Hill_Complex.jpg?width=1800",
      "alt": "The Hill Complex at Great Zimbabwe",
      "caption": "The Hill Complex"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Conical_Tower_-_Great_Enclosure_III_%2833736918448%29.jpg?width=1800",
      "alt": "The conical tower inside the Great Enclosure",
      "caption": "The Conical Tower"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Great_Zimbabwe_-_aerial_view.jpg?width=1800",
      "alt": "An aerial view of the Great Zimbabwe ruins",
      "caption": "Great Zimbabwe from the air"
    },
    {
      "src": "https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=1800&auto=format&fit=crop",
      "alt": "Victoria Falls at sunrise in Zimbabwe",
      "caption": "Victoria Falls, Zimbabwe’s other World Heritage site"
    }
  ],
  "bands": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Conical_Tower_-_Great_Enclosure_V_%2833736897638%29.jpg?width=1800",
      "alt": "The conical tower and the curved wall of the Great Enclosure",
      "kicker": "Great Zimbabwe",
      "title": "Walls built without mortar"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/The_Great_Zimbabwe_Hill_Complex.jpg?width=1800",
      "alt": "The Hill Complex at Great Zimbabwe",
      "kicker": "The Hill Complex",
      "title": "The oldest part of the city"
    }
  ],
  "gallery": [
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Conical_Tower_-_Great_Enclosure_III_%2833736918448%29.jpg?width=900",
      "alt": "The conical tower inside the Great Enclosure at Great Zimbabwe",
      "caption": "The Conical Tower. Photo: Andrew Moore, CC BY-SA 2.0, via Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Great_Zimbabwe_-_aerial_view.jpg?width=900",
      "alt": "An aerial view of the Great Zimbabwe ruins",
      "caption": "Great Zimbabwe from the air. Photo: avialpert, CC BY-SA 2.0, via Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Great-Zimbabwe.jpg?width=900",
      "alt": "The Great Enclosure and the valley ruins at Great Zimbabwe",
      "caption": "The Great Enclosure and the valley ruins. Photo: Jan Derk, public domain, via Wikimedia Commons"
    },
    {
      "src": "https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=800&auto=format&fit=crop",
      "alt": "Victoria Falls at sunrise in Zimbabwe",
      "caption": "Zimbabwe’s other World Heritage site: Victoria Falls"
    },
    {
      "src": "https://images.unsplash.com/photo-1657644894968-cc7dd0c56842?q=80&w=800&auto=format&fit=crop",
      "alt": "A giraffe eating from a tree in Hwange National Park",
      "caption": "The savannah wildlife of Zimbabwe"
    },
    {
      "src": "https://images.unsplash.com/photo-1488158302608-a31885ac02ff?q=80&w=800&auto=format&fit=crop",
      "alt": "A herd of elephants drinking at a lake in Hwange National Park",
      "caption": "Elephants in Hwange, a day’s drive away"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/The_Great_Zimbabwe_Hill_Complex.jpg?width=900",
      "alt": "The Hill Complex at Great Zimbabwe",
      "caption": "The Hill Complex. Photo: Andrew Moore, CC BY-SA 2.0, via Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Conical_Tower_-_Great_Enclosure_V_%2833736897638%29.jpg?width=900",
      "alt": "The conical tower and the curved wall of the Great Enclosure",
      "caption": "The Great Enclosure wall. Photo: Andrew Moore, CC BY-SA 2.0, via Wikimedia Commons"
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
