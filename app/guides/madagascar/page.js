import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Madagascar Travel Guide: Lemurs, Baobabs, Tsingy & Nosy Be | OSARE",
  description: "Plan a trip to Madagascar: the Avenue of the Baobabs, Tsingy de Bemaraha, Andasibe lemurs, Nosy Be and Isalo, with best time, entry rules and itineraries.",
  path: '/guides/madagascar',
})

const d = {
  "name": "Madagascar",
  "shortName": "Madagascar",
  "intro": "Madagascar is a huge island off the coast of East Africa, with animals and plants found nowhere else. It is famous for lemurs, giant baobab trees, sharp limestone forests and beaches on warm Indian Ocean islands.",
  "heroImage": "https://images.unsplash.com/photo-1570742544137-3a469196c32b?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "The Avenue of the Baobabs in Madagascar during the day",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Island in the Indian Ocean, off south-east Africa"
    },
    {
      "icon": "🏙️",
      "title": "Capital",
      "value": "Antananarivo"
    },
    {
      "icon": "🐒",
      "title": "Wildlife",
      "value": "Lemurs, chameleons and many species found nowhere else"
    },
    {
      "icon": "🌳",
      "title": "Baobabs",
      "value": "Six endemic baobab species"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Including Tsingy de Bemaraha, listed in 1990"
    },
    {
      "icon": "🏝️",
      "title": "Islands",
      "value": "Nosy Be and its islands"
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "value": "Most visitors can get a tourist visa on arrival or apply for an e-visa online for stays of up to 90 days. Fees apply and changed in 2026, so check the official e-visa portal."
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "April to November"
    }
  ],
  "why": [
    "Madagascar is unlike anywhere else. Most of its wildlife lives only here, from the singing indri lemurs of the east to the ring-tailed lemurs of the south.",
    "The landscapes are just as varied: giant baobabs lining a red dirt road, a forest of razor-sharp limestone, sandstone canyons with clear pools, and white-sand islands.",
    "Travel takes time, because roads are rough and distances are long, so plan carefully and give each region several days."
  ],
  "activitiesIntro": "Most trips combine lemurs, landscapes and a few beach days.",
  "activities": [
    {
      "icon": "🐒",
      "title": "Lemur watching",
      "text": "See indri at Andasibe and ring-tailed lemurs at Isalo.",
      "color": "green"
    },
    {
      "icon": "🌳",
      "title": "Baobabs at sunset",
      "text": "Visit the Avenue of the Baobabs near Morondava.",
      "color": "amber"
    },
    {
      "icon": "🪨",
      "title": "Tsingy",
      "text": "Walk and cross bridges in the Grand Tsingy.",
      "color": "amber"
    },
    {
      "icon": "🏝️",
      "title": "Island hopping",
      "text": "Take boat trips around Nosy Be.",
      "color": "blue"
    },
    {
      "icon": "🤿",
      "title": "Snorkelling",
      "text": "Swim with turtles at Nosy Tanikely.",
      "color": "blue"
    },
    {
      "icon": "🥾",
      "title": "Canyon hikes",
      "text": "Hike Isalo and swim in natural pools.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1570742544137-3a469196c32b?q=80&w=800&auto=format&fit=crop",
      "alt": "The Avenue of the Baobabs during the day",
      "caption": "Avenue of the Baobabs"
    },
    {
      "src": "https://images.unsplash.com/photo-1781642349028-9e6af4d1d22c?q=80&w=800&auto=format&fit=crop",
      "alt": "A lemur with green eyes sitting in a lush tree",
      "caption": "A lemur in Madagascar"
    }
  ],
  "highlightsTitle": "Top Places",
  "highlightsIntro": "The destinations most visitors include.",
  "highlights": [
    {
      "icon": "🌳",
      "title": "Avenue of the Baobabs",
      "text": "Giants at sunset."
    },
    {
      "icon": "🪨",
      "title": "Tsingy de Bemaraha",
      "text": "Limestone needles."
    },
    {
      "icon": "🐒",
      "title": "Andasibe-Mantadia",
      "text": "Indri lemurs."
    },
    {
      "icon": "🏝️",
      "title": "Nosy Be",
      "text": "Beaches and islands."
    },
    {
      "icon": "🏜️",
      "title": "Isalo",
      "text": "Canyons and pools."
    },
    {
      "icon": "🏙️",
      "title": "Antananarivo",
      "text": "The capital."
    }
  ],
  "seasonsIntro": "The dry season from April to November is best for most trips.",
  "seasons": [
    {
      "months": "April to November",
      "title": "Dry season",
      "text": "The best time to travel: dry, sunny and cooler, with the roads and trails in good condition."
    },
    {
      "months": "May to October",
      "title": "Hiking and lemurs",
      "text": "Comfortable weather for trails at Isalo and for wildlife viewing."
    },
    {
      "months": "July to November",
      "title": "Whales",
      "text": "Humpback whales pass the coast, with the peak around August and September."
    },
    {
      "months": "November to March",
      "title": "Rainy season",
      "text": "Hot, humid and green, with heavy rain and cyclones on the coast, and many roads hard to use."
    }
  ],
  "gettingIntro": "Most visitors fly into Antananarivo.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly to Antananarivo. Domestic flights reach Nosy Be, Morondava and other towns."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most visitors can get a tourist visa on arrival or apply for an e-visa online for stays of up to 90 days. Fees apply and changed in 2026, so check the official e-visa portal."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Roads are slow, and many are rough. Hire a car with a driver."
    },
    {
      "icon": "🧭",
      "title": "Tours",
      "text": "Guides are required in most parks."
    }
  ],
  "itineraries": [
    {
      "title": "Lemurs and Baobabs",
      "sub": "8 days",
      "days": [
        "Arrive in Antananarivo.",
        "Drive to Andasibe.",
        "Andasibe.",
        "Drive back.",
        "Fly to Morondava.",
        "Avenue of the Baobabs.",
        "Kirindy.",
        "Fly back and depart."
      ]
    },
    {
      "title": "Madagascar Highlights",
      "sub": "12 days",
      "days": [
        "Arrive in Antananarivo.",
        "Andasibe.",
        "Andasibe.",
        "Back to Antananarivo.",
        "Fly to Morondava.",
        "Baobabs.",
        "Tsingy.",
        "Tsingy.",
        "Back to Morondava.",
        "Fly to Antananarivo.",
        "Fly to Nosy Be.",
        "Depart."
      ]
    },
    {
      "title": "Wildlife and Beach",
      "sub": "10 days",
      "days": [
        "Arrive in Antananarivo.",
        "Andasibe.",
        "Andasibe.",
        "Fly to Nosy Be.",
        "Nosy Be.",
        "Island trip.",
        "Island trip.",
        "Nosy Be.",
        "Fly to Antananarivo.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Madagascar has lodges, bungalows and hotels.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Hotels",
      "text": "In towns and cities."
    },
    {
      "icon": "🌿",
      "title": "Eco-lodges",
      "text": "Near the parks."
    },
    {
      "icon": "🏖️",
      "title": "Beach bungalows",
      "text": "On the islands."
    }
  ],
  "prep": [
    "Check the visa options and the current fees.",
    "Ask your doctor about malaria prevention.",
    "Allow extra time, because travel is slow.",
    "Hire a local guide for the parks.",
    "Carry cash in local currency for small costs.",
    "Book domestic flights early."
  ],
  "faqs": [
    {
      "q": "When is the best time to visit Madagascar?",
      "a": "April to November, the dry season."
    },
    {
      "q": "Do I need a visa?",
      "a": "Most visitors can get a tourist visa on arrival or apply for an e-visa online for stays of up to 90 days. Fees apply and changed in 2026, so check the official e-visa portal."
    },
    {
      "q": "What is Madagascar best known for?",
      "a": "Lemurs, baobabs and wildlife found only on the island."
    },
    {
      "q": "How many days do I need?",
      "a": "Ten to fourteen days covers a few regions."
    },
    {
      "q": "Can I see lemurs easily?",
      "a": "Yes, at Andasibe, Isalo, Nosy Be and other parks."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/madagascar/avenue-of-the-baobabs",
      "label": "Avenue of the Baobabs",
      "text": "Giant baobabs at sunset near Morondava."
    },
    {
      "href": "/guides/madagascar/tsingy-de-bemaraha",
      "label": "Tsingy de Bemaraha",
      "text": "A forest of limestone needles."
    },
    {
      "href": "/guides/madagascar/andasibe-mantadia",
      "label": "Andasibe-Mantadia",
      "text": "Indri lemurs and rainforest."
    },
    {
      "href": "/guides/madagascar/nosy-be",
      "label": "Nosy Be",
      "text": "Beaches, islands and whale sharks."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1570742544137-3a469196c32b?q=80&w=1600&auto=format&fit=crop",
      "alt": "The Avenue of the Baobabs in Madagascar during the day",
      "caption": "Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1781642349028-9e6af4d1d22c?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lemur with green eyes sitting in a lush tree",
      "caption": "A lemur in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1732003314149-d64e24695ee5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A tropical beach seen from a hill",
      "caption": "A tropical beach in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1764933268558-3411b587f1e3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A village nestled in rolling hills",
      "caption": "Rolling hills in Madagascar"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1570742544137-3a469196c32b?q=80&w=900&auto=format&fit=crop",
      "alt": "The Avenue of the Baobabs during the day",
      "caption": "Avenue of the Baobabs"
    },
    {
      "src": "https://images.unsplash.com/photo-1781642349028-9e6af4d1d22c?q=80&w=900&auto=format&fit=crop",
      "alt": "A lemur with green eyes sitting in a lush tree",
      "caption": "A lemur in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1732003314149-d64e24695ee5?q=80&w=900&auto=format&fit=crop",
      "alt": "A tropical beach seen from a hill",
      "caption": "A tropical beach in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1764933268558-3411b587f1e3?q=80&w=900&auto=format&fit=crop",
      "alt": "A village nestled in rolling hills",
      "caption": "Rolling hills in Madagascar"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1732003314149-d64e24695ee5?q=80&w=1600&auto=format&fit=crop",
      "alt": "A tropical beach seen from a hill",
      "kicker": "Madagascar",
      "title": "A tropical beach in Madagascar"
    },
    {
      "src": "https://images.unsplash.com/photo-1764933268558-3411b587f1e3?q=80&w=1600&auto=format&fit=crop",
      "alt": "A village nestled in rolling hills",
      "kicker": "Madagascar",
      "title": "Rolling hills in Madagascar"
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
              Madagascar Travel Guide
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
          <GuideTripCta country="Madagascar" links={d.links} />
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
