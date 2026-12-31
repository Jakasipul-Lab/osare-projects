import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Zimbabwe Travel Guide: Victoria Falls, Hwange, Mana Pools & Great Zimbabwe | OSARE",
  description: "Plan a trip to Zimbabwe: Victoria Falls, Hwange elephants, Mana Pools walking safaris, Matobo Hills and Great Zimbabwe, with best time, visas, itineraries and FAQs.",
  path: '/guides/zimbabwe',
})

const d = {
  "name": "Zimbabwe",
  "shortName": "Zimbabwe",
  "intro": "Zimbabwe is home to Victoria Falls, one of the great natural wonders of the world, together with huge elephant herds in Hwange, walking safaris along the Zambezi at Mana Pools, granite hills full of rock art at Matobo and the stone ruins of Great Zimbabwe. It has five UNESCO World Heritage sites and some of Africa’s best guides.",
  "heroImage": "https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Victoria Falls at sunrise in Zimbabwe",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Southern Africa, bordering Zambia, Botswana, South Africa and Mozambique"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Harare"
    },
    {
      "icon": "💦",
      "title": "Icon",
      "value": "Victoria Falls, 108 m high and 1,708 m wide"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO sites",
      "value": "Five: Victoria Falls, Mana Pools, Matobo Hills, Great Zimbabwe and Khami"
    },
    {
      "icon": "🐘",
      "title": "Wildlife",
      "value": "Hwange holds between 45,000 and 60,000 elephants"
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "value": "Visa on arrival or e-visa for most visitors; KAZA Univisa for Zimbabwe and Zambia"
    },
    {
      "icon": "💵",
      "title": "Money",
      "value": "US dollars are widely used, so carry cash"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October for wildlife"
    }
  ],
  "why": [
    "Zimbabwe packs a great deal into one country. Victoria Falls is the largest curtain of falling water on Earth, Hwange has one of Africa’s biggest elephant populations, Mana Pools lets you walk among wildlife beside the Zambezi, and the Matobo Hills hold the largest collection of rock paintings in southern Africa.",
    "It is also a country of guides. Zimbabwean safari guides have a reputation for being among the best and most passionate in the business, and walking safaris and canoe trips are a speciality.",
    "Victoria Falls makes an easy start. The town has an airport, many hotels and a long list of activities, and from there you can add Hwange, a river trip on the Zambezi or a short crossing to Zambia."
  ],
  "activitiesIntro": "Most trips combine Victoria Falls with a park such as Hwange or Mana Pools.",
  "activities": [
    {
      "icon": "💦",
      "title": "See Victoria Falls",
      "text": "Walk the rainforest path along the cliffs facing the falls and cross the old bridge over the Zambezi.",
      "color": "blue"
    },
    {
      "icon": "🐘",
      "title": "Hwange game drives",
      "text": "Watch elephants, lions and giraffes around waterholes on game drives and walks.",
      "color": "green"
    },
    {
      "icon": "🛶",
      "title": "Zambezi canoeing",
      "text": "Paddle past hippos and elephants on the Zambezi at Mana Pools with an expert guide.",
      "color": "blue"
    },
    {
      "icon": "🥾",
      "title": "Walking safari",
      "text": "Walk with a licensed guide through Mana Pools or a private concession near Hwange.",
      "color": "green"
    },
    {
      "icon": "🎨",
      "title": "Matobo rock art",
      "text": "Visit caves with ancient paintings and track rhinos on foot.",
      "color": "amber"
    },
    {
      "icon": "🏛️",
      "title": "Great Zimbabwe",
      "text": "Explore the walls and enclosures of the medieval stone city near Masvingo.",
      "color": "amber"
    }
  ],
  "photos": [],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "💦",
      "title": "Victoria Falls",
      "text": "The Smoke That Thunders, on the Zambezi."
    },
    {
      "icon": "🐘",
      "title": "Hwange National Park",
      "text": "Zimbabwe’s largest park, famous for elephants."
    },
    {
      "icon": "🛶",
      "title": "Mana Pools",
      "text": "Walking and canoe safaris on the Zambezi."
    },
    {
      "icon": "🪨",
      "title": "Matobo Hills",
      "text": "Granite hills, rock art and rhinos."
    },
    {
      "icon": "🏛️",
      "title": "Great Zimbabwe",
      "text": "Medieval stone ruins near Masvingo."
    },
    {
      "icon": "🌊",
      "title": "Lake Kariba",
      "text": "A huge lake on the Zambezi with houseboats and fishing."
    }
  ],
  "seasonsIntro": "The dry months from May to October are the best time for wildlife. Victoria Falls is fullest after the rains.",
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
  "gettingIntro": "Most visitors fly to Victoria Falls or Harare.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Victoria Falls International Airport and Harare have regional and international flights. Many travellers also arrive from Livingstone in Zambia or Kasane in Botswana."
    },
    {
      "icon": "🛂",
      "title": "Visa",
      "text": "Many visitors can buy a visa on arrival or apply for an e-visa at evisa.gov.zw. The KAZA Univisa costs US$50, covers Zimbabwe and Zambia and is valid for 30 days. Carry US dollars in cash for fees."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Roads link Victoria Falls, Hwange, Bulawayo and Harare. Self-drive is possible, but many visitors prefer a driver-guide."
    },
    {
      "icon": "🛩️",
      "title": "Domestic flights",
      "text": "Light aircraft serve remote camps such as those at Mana Pools and Lake Kariba."
    }
  ],
  "itineraries": [
    {
      "title": "Victoria Falls Break",
      "sub": "3 days",
      "days": [
        "Arrive at Victoria Falls and walk the cliff path.",
        "Zambezi sunset cruise or an adventure activity.",
        "Hwange day trip or a visit to the Zambian side."
      ]
    },
    {
      "title": "Falls and Hwange",
      "sub": "6 days",
      "days": [
        "Arrive at Victoria Falls.",
        "Victoria Falls and the Zambezi.",
        "Drive to Hwange.",
        "Game drives and a walk.",
        "Game drives.",
        "Return to Victoria Falls and depart."
      ]
    },
    {
      "title": "Zimbabwe Highlights",
      "sub": "10 days",
      "days": [
        "Arrive at Victoria Falls.",
        "Victoria Falls.",
        "Drive to Hwange.",
        "Hwange game drives.",
        "Travel to Matobo.",
        "Matobo rock art and rhino tracking.",
        "Travel to Great Zimbabwe.",
        "Great Zimbabwe.",
        "Fly to Mana Pools or return to Harare.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Zimbabwe has everything from historic hotels to remote tented camps.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Hotels and lodges",
      "text": "Victoria Falls has hotels for every budget, including historic ones."
    },
    {
      "icon": "⛺",
      "title": "Safari camps",
      "text": "Tented camps in Hwange and Mana Pools, often with guided walks."
    },
    {
      "icon": "🚤",
      "title": "Houseboats",
      "text": "Floating stays on Lake Kariba."
    }
  ],
  "prep": [
    "Carry US dollars in cash, in small notes, for fees and tips.",
    "Apply for your e-visa online or bring cash for a visa on arrival.",
    "Bring a rain jacket for Victoria Falls in the wet season.",
    "Pack neutral colours, a hat and sunscreen for safari.",
    "Ask your doctor about malaria prevention and vaccinations.",
    "Book camps early for July to October."
  ],
  "faqs": [
    {
      "q": "When is the best time to visit Zimbabwe?",
      "a": "May to October for wildlife, when animals gather at water. Victoria Falls is fullest from February to May."
    },
    {
      "q": "Do I need a visa?",
      "a": "Most visitors need one. You can get a visa on arrival at major entry points or apply for an e-visa online. The KAZA Univisa covers Zimbabwe and Zambia."
    },
    {
      "q": "How many days do I need?",
      "a": "Three days covers Victoria Falls. A week adds Hwange, and ten days or more adds Matobo and Great Zimbabwe or Mana Pools."
    },
    {
      "q": "Which currency should I bring?",
      "a": "US dollars in cash are widely used."
    },
    {
      "q": "Can I visit Zimbabwe and Zambia together?",
      "a": "Yes. The border at Victoria Falls is open all day and night, and the KAZA Univisa allows travel between the two countries."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on routes and park access before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/zimbabwe/victoria-falls",
      "label": "Victoria Falls",
      "text": "The largest curtain of falling water on Earth."
    },
    {
      "href": "/guides/zimbabwe/hwange-national-park",
      "label": "Hwange National Park",
      "text": "Zimbabwe’s largest park and its great elephant herds."
    },
    {
      "href": "/guides/zimbabwe/mana-pools-national-park",
      "label": "Mana Pools",
      "text": "Walking safaris and canoeing on the Zambezi."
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
      "src": "https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=1800&auto=format&fit=crop",
      "alt": "Victoria Falls at sunrise in Zimbabwe",
      "caption": "Victoria Falls"
    },
    {
      "src": "https://images.unsplash.com/photo-1488158302608-a31885ac02ff?q=80&w=1800&auto=format&fit=crop",
      "alt": "A herd of elephants drinking at a lake in Hwange National Park",
      "caption": "Hwange National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1653046693456-72e55468c386?q=80&w=1800&auto=format&fit=crop",
      "alt": "A lion yawning at Mana Pools National Park",
      "caption": "Mana Pools"
    },
    {
      "src": "https://images.unsplash.com/photo-1657644894968-cc7dd0c56842?q=80&w=1800&auto=format&fit=crop",
      "alt": "A giraffe eating from a tree in Hwange National Park",
      "caption": "Hwange wildlife"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Great-Zimbabwe.jpg?width=1800",
      "alt": "The Great Enclosure and the valley ruins at Great Zimbabwe",
      "caption": "Great Zimbabwe"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1488158302608-a31885ac02ff?q=80&w=1800&auto=format&fit=crop",
      "alt": "A herd of elephants drinking at a lake in Hwange National Park",
      "kicker": "Hwange National Park",
      "title": "Zimbabwe’s great elephant herds"
    },
    {
      "src": "https://images.unsplash.com/photo-1653046693456-72e55468c386?q=80&w=1800&auto=format&fit=crop",
      "alt": "A lion yawning at Mana Pools National Park",
      "kicker": "Mana Pools",
      "title": "Big cats beside the Zambezi"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=900&auto=format&fit=crop",
      "alt": "Victoria Falls at sunrise in Zimbabwe",
      "caption": "Victoria Falls at sunrise"
    },
    {
      "src": "https://images.unsplash.com/photo-1488158302608-a31885ac02ff?q=80&w=900&auto=format&fit=crop",
      "alt": "A herd of elephants drinking at a lake in Hwange National Park",
      "caption": "Elephants drinking at a waterhole in Hwange"
    },
    {
      "src": "https://images.unsplash.com/photo-1653046693456-72e55468c386?q=80&w=900&auto=format&fit=crop",
      "alt": "A lion yawning at Mana Pools National Park",
      "caption": "A lion at Mana Pools National Park"
    },
    {
      "src": "https://images.unsplash.com/photo-1657644894968-cc7dd0c56842?q=80&w=900&auto=format&fit=crop",
      "alt": "A giraffe eating from a tree in Hwange National Park",
      "caption": "A giraffe feeding in Hwange National Park"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Great-Zimbabwe.jpg?width=900",
      "alt": "The Great Enclosure and the valley ruins at Great Zimbabwe",
      "caption": "The Great Enclosure at Great Zimbabwe. Photo: Jan Derk, public domain, via Wikimedia Commons"
    },
    {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/The_Great_Zimbabwe_Hill_Complex.jpg?width=900",
      "alt": "The Hill Complex at Great Zimbabwe",
      "caption": "The Hill Complex at Great Zimbabwe. Photo: Andrew Moore, CC BY-SA 2.0, via Wikimedia Commons"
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
              Zimbabwe Travel Guide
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
