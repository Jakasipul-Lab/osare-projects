import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Lake Malawi & Cape Maclear: Snorkelling, Islands & Travel Guide | OSARE",
  description: "Visit Lake Malawi and Cape Maclear: clear water, cichlids, kayaking to Mumbo Island, Likoma, best time and how to get there.",
  path: '/guides/malawi/lake-malawi-cape-maclear',
})

const d = {
  "name": "Lake Malawi and Cape Maclear",
  "shortName": "Lake Malawi",
  "intro": "Lake Malawi is the southernmost of the great lakes of the Rift Valley, with clear water, sandy beaches and hundreds of colourful cichlid fish. Cape Maclear, at the southern end, is the best-known base and lies inside Lake Malawi National Park, a UNESCO World Heritage site.",
  "heroImage": "https://images.unsplash.com/photo-1775123465209-68d1af71060d?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Two people kayaking on a calm blue lake near mountains",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Southern end of Lake Malawi, near Monkey Bay"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Lake Malawi National Park, inscribed 1984"
    },
    {
      "icon": "🐠",
      "title": "Fish",
      "value": "800 to 1,000 species of cichlids, many found nowhere else"
    },
    {
      "icon": "🏝️",
      "title": "Islands",
      "value": "Mumbo, Domwe and, further north, Likoma and Chizumulu"
    },
    {
      "icon": "👀",
      "title": "Visibility",
      "value": "Up to about 30 m at Likoma from August to November"
    },
    {
      "icon": "🛶",
      "title": "Activities",
      "value": "Snorkelling, kayaking, sailing and diving"
    },
    {
      "icon": "⛴️",
      "title": "Ferry",
      "value": "The MV Ilala serves the lake and islands"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "The lake is the heart of Malawi. The water is clear, warm and calm, and snorkelling at places like Otter Point and Thumbi West Island shows bright cichlids close to the surface.",
    "Cape Maclear is a fishing village with beach lodges, boat trips and kayaking to Mumbo Island. Further north, Likoma Island has a cathedral about the size of Winchester Cathedral and some of the best diving on the lake.",
    "It is a relaxed place to spend several days after a safari or hike."
  ],
  "activitiesIntro": "Plan three to five nights.",
  "activities": [
    {
      "icon": "🤿",
      "title": "Snorkelling",
      "text": "Swim with cichlids around the islands.",
      "color": "blue"
    },
    {
      "icon": "🛶",
      "title": "Kayaking",
      "text": "Paddle from Cape Maclear to Mumbo Island.",
      "color": "blue"
    },
    {
      "icon": "⛵",
      "title": "Sailing",
      "text": "Sail on the lake at sunset.",
      "color": "amber"
    },
    {
      "icon": "🏝️",
      "title": "Island stay",
      "text": "Stay on Mumbo or Likoma for a quiet escape.",
      "color": "green"
    },
    {
      "icon": "🎣",
      "title": "Fishing villages",
      "text": "Watch dugout canoes go out at sunset.",
      "color": "amber"
    },
    {
      "icon": "🥾",
      "title": "Hikes",
      "text": "Walk the hills of the national park.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1775123465209-68d1af71060d?q=80&w=800&auto=format&fit=crop",
      "alt": "Two people kayaking on a calm blue lake",
      "caption": "A calm lake in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1663506501703-94e951c561ea?q=80&w=800&auto=format&fit=crop",
      "alt": "A group of boats in the water",
      "caption": "Boats in Malawi"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Clear water, fish and islands.",
  "highlights": [
    {
      "icon": "🐠",
      "title": "Cichlids",
      "text": "Bright fish at the reefs."
    },
    {
      "icon": "🏝️",
      "title": "Islands",
      "text": "Mumbo, Domwe and Likoma."
    },
    {
      "icon": "🏖️",
      "title": "Beaches",
      "text": "Sand and clear water."
    },
    {
      "icon": "🌅",
      "title": "Sunsets",
      "text": "Over the lake."
    },
    {
      "icon": "⛪",
      "title": "Likoma cathedral",
      "text": "A large cathedral on a small island."
    },
    {
      "icon": "🛶",
      "title": "Dugout canoes",
      "text": "Used by local fishermen."
    }
  ],
  "seasonsIntro": "The dry months give calm and clear water.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Dry season",
      "text": "The best time overall: dry, sunny and cooler, with calm water for kayaking and sailing."
    },
    {
      "months": "August to November",
      "title": "Clearest water",
      "text": "Visibility for snorkelling and diving is best in these months."
    },
    {
      "months": "November to April",
      "title": "Rainy season",
      "text": "Warm, green and humid, with fewer visitors and lower prices. Some roads are harder to use."
    }
  ],
  "gettingIntro": "Cape Maclear is a few hours from Lilongwe.",
  "getting": [
    {
      "icon": "✈️",
      "title": "By air",
      "text": "Fly to Lilongwe and drive about 4 to 5 hours, or take a transfer."
    },
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Roads from Lilongwe and Blantyre to Monkey Bay and Cape Maclear."
    },
    {
      "icon": "⛴️",
      "title": "By ferry",
      "text": "The MV Ilala runs between lake towns and islands."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Most nationalities now need a visa. Many can get one on arrival, and you can also apply online in advance at evisa.gov.mw. Rules changed in 2026, so check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Lake Weekend",
      "sub": "3 days",
      "days": [
        "Arrive at Cape Maclear.",
        "Snorkel and kayak.",
        "Depart."
      ]
    },
    {
      "title": "Lake Week",
      "sub": "6 days",
      "days": [
        "Arrive.",
        "Snorkelling.",
        "Mumbo Island.",
        "Beach day.",
        "Boat trip.",
        "Depart."
      ]
    },
    {
      "title": "Lake and Likoma",
      "sub": "8 days",
      "days": [
        "Arrive in Lilongwe.",
        "Cape Maclear.",
        "Cape Maclear.",
        "Mumbo.",
        "Fly to Likoma.",
        "Likoma.",
        "Likoma.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Beach lodges and island camps.",
  "stay": [
    {
      "icon": "🏖️",
      "title": "Beach lodges",
      "text": "Lodges at Cape Maclear."
    },
    {
      "icon": "🏝️",
      "title": "Island camps",
      "text": "Camps on Mumbo and Domwe."
    },
    {
      "icon": "🏨",
      "title": "Resorts",
      "text": "Resorts along the southern shore."
    }
  ],
  "prep": [
    "Bring a snorkel mask and reef-safe sunscreen.",
    "Ask your doctor about malaria and bilharzia advice.",
    "Carry kwacha, as there may be no reliable ATMs.",
    "Do not leave valuables on the beach.",
    "Book early for July to October.",
    "Use a torch at night."
  ],
  "faqs": [
    {
      "q": "Why is Lake Malawi special?",
      "a": "It has hundreds of cichlid species, clear water and a UNESCO national park."
    },
    {
      "q": "Where is the best snorkelling?",
      "a": "Around Cape Maclear, Otter Point and the islands."
    },
    {
      "q": "When is the best time to go?",
      "a": "May to October."
    },
    {
      "q": "How do I get there?",
      "a": "Fly to Lilongwe and drive, or take a transfer."
    },
    {
      "q": "Is it safe to swim?",
      "a": "Many travellers swim and snorkel, but ask your lodge about local advice on bilharzia."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/malawi",
      "label": "Malawi Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/malawi/liwonde-national-park",
      "label": "Liwonde National Park",
      "text": "Boat safaris on the Shire River."
    },
    {
      "href": "/guides/malawi/majete-wildlife-reserve",
      "label": "Majete Wildlife Reserve",
      "text": "A Big Five conservation success."
    },
    {
      "href": "/guides/malawi/nyika-national-park",
      "label": "Nyika National Park",
      "text": "A high plateau with leopards and zebras."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1775123465209-68d1af71060d?q=80&w=1600&auto=format&fit=crop",
      "alt": "Two people kayaking on a calm blue lake near mountains",
      "caption": "Lake Malawi and Cape Maclear"
    },
    {
      "src": "https://images.unsplash.com/photo-1663506501703-94e951c561ea?q=80&w=1600&auto=format&fit=crop",
      "alt": "A group of boats in the water",
      "caption": "Boats in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1612286710224-dd9eb9d8349a?q=80&w=1600&auto=format&fit=crop",
      "alt": "A white boat on the sea near palm trees",
      "caption": "A boat near palm trees"
    },
    {
      "src": "https://images.unsplash.com/photo-1632264441136-353ed2e904ca?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain range at sunset",
      "caption": "Malawi at sunset"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1775123465209-68d1af71060d?q=80&w=900&auto=format&fit=crop",
      "alt": "Two people kayaking on a calm blue lake",
      "caption": "A calm lake in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1663506501703-94e951c561ea?q=80&w=900&auto=format&fit=crop",
      "alt": "A group of boats in the water",
      "caption": "Boats in Malawi"
    },
    {
      "src": "https://images.unsplash.com/photo-1612286710224-dd9eb9d8349a?q=80&w=900&auto=format&fit=crop",
      "alt": "A white boat on the sea near palm trees",
      "caption": "A boat near palm trees"
    },
    {
      "src": "https://images.unsplash.com/photo-1632264441136-353ed2e904ca?q=80&w=900&auto=format&fit=crop",
      "alt": "A mountain range at sunset",
      "caption": "Malawi at sunset"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1612286710224-dd9eb9d8349a?q=80&w=1600&auto=format&fit=crop",
      "alt": "A white boat on the sea near palm trees",
      "kicker": "Lake Malawi",
      "title": "A boat near palm trees"
    },
    {
      "src": "https://images.unsplash.com/photo-1632264441136-353ed2e904ca?q=80&w=1600&auto=format&fit=crop",
      "alt": "A mountain range at sunset",
      "kicker": "Lake Malawi",
      "title": "Malawi at sunset"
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
              href="/guides/malawi"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Malawi Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Malawi Destination Guide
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
          <GuideTripCta country="Malawi" links={d.links} />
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
              href="/guides/malawi"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Malawi Travel Guide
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
            href="/guides/malawi"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Malawi Travel Guide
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
