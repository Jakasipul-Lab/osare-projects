import Link from 'next/link'
import GuideTripCta from '../../GuideTripCta'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "Sossusvlei & Deadvlei Namibia: Red Dunes & Namib Desert Guide | OSARE",
  description: "Visit Sossusvlei and Deadvlei in the Namib Desert: red dunes, Dune 45, Big Daddy, Sesriem Canyon, best time and how to get there.",
  path: '/guides/namibia/sossusvlei-namib-naukluft',
})

const d = {
  "name": "Sossusvlei and the Namib Desert",
  "shortName": "Sossusvlei",
  "intro": "Sossusvlei is a salt and clay pan surrounded by high red dunes in the Namib-Naukluft National Park. Nearby are Dune 45, the tree skeletons of Deadvlei and Sesriem Canyon, and the whole landscape is one of Africa’s most photographed.",
  "heroImage": "https://images.unsplash.com/photo-1514471244491-6fb96fcdf04f?q=80&w=1600&auto=format&fit=crop",
  "heroAlt": "Dead trees at Deadvlei in the Namibian desert",
  "facts": [
    {
      "icon": "📍",
      "title": "Location",
      "value": "Namib-Naukluft National Park, central Namibia"
    },
    {
      "icon": "🚪",
      "title": "Gate",
      "value": "Sesriem, about 60 km from Sossusvlei by tarmac road"
    },
    {
      "icon": "🏜️",
      "title": "Big Daddy",
      "value": "About 325 m, the highest dune in the area"
    },
    {
      "icon": "🌳",
      "title": "Deadvlei",
      "value": "Dead trees about 900 years old on a white pan"
    },
    {
      "icon": "📸",
      "title": "Dune 45",
      "value": "45 km past Sesriem, a popular sunrise dune"
    },
    {
      "icon": "🚙",
      "title": "4x4",
      "value": "Needed past Dune 45 for Deadvlei unless you take a shuttle"
    },
    {
      "icon": "🏛️",
      "title": "UNESCO",
      "value": "Namib Sand Sea"
    },
    {
      "icon": "☀️",
      "title": "Best months",
      "value": "May to October"
    }
  ],
  "why": [
    "The dunes of Sossusvlei glow orange and red at sunrise. You can climb Dune 45, walk across the pan to Deadvlei, and hike up Big Daddy for a view over the sea of sand.",
    "Deadvlei is the highlight: a white clay pan with black, long-dead camelthorn trees standing against red dunes and a blue sky.",
    "Desert animals such as oryx, springbok and ostrich live here, and the area is a good base for a night under the stars."
  ],
  "activitiesIntro": "Plan two nights near the park gate.",
  "activities": [
    {
      "icon": "🌅",
      "title": "Sunrise at Dune 45",
      "text": "Climb a dune before the heat.",
      "color": "amber"
    },
    {
      "icon": "🌳",
      "title": "Deadvlei",
      "text": "Walk among the dead trees.",
      "color": "green"
    },
    {
      "icon": "🏔️",
      "title": "Big Daddy",
      "text": "Climb the highest dune in the area.",
      "color": "amber"
    },
    {
      "icon": "🪨",
      "title": "Sesriem Canyon",
      "text": "Walk into a narrow canyon.",
      "color": "blue"
    },
    {
      "icon": "🌌",
      "title": "Stargazing",
      "text": "See the very clear desert sky.",
      "color": "blue"
    },
    {
      "icon": "🎈",
      "title": "Scenic flights",
      "text": "Fly over the dunes.",
      "color": "green"
    }
  ],
  "photos": [
    {
      "src": "https://images.unsplash.com/photo-1514471244491-6fb96fcdf04f?q=80&w=800&auto=format&fit=crop",
      "alt": "Dead trees at Deadvlei",
      "caption": "Deadvlei, Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289093121-453fc4f01128?q=80&w=800&auto=format&fit=crop",
      "alt": "A large sand dune with subtle shadows",
      "caption": "A dune in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1652439310454-a50203f01d8f?q=80&w=800&auto=format&fit=crop",
      "alt": "A desert landscape with sand dunes",
      "caption": "Dunes in Namibia"
    }
  ],
  "highlightsTitle": "What You Can See",
  "highlightsIntro": "Dunes, pans and desert life.",
  "highlights": [
    {
      "icon": "🏜️",
      "title": "Red dunes",
      "text": "Colour changes through the day."
    },
    {
      "icon": "🌳",
      "title": "Deadvlei",
      "text": "Dead trees on a white pan."
    },
    {
      "icon": "📸",
      "title": "Dune 45",
      "text": "A popular sunrise spot."
    },
    {
      "icon": "🪨",
      "title": "Sesriem Canyon",
      "text": "A narrow gorge."
    },
    {
      "icon": "🦌",
      "title": "Oryx",
      "text": "Desert-adapted antelope."
    },
    {
      "icon": "🌌",
      "title": "Night sky",
      "text": "Very clear."
    }
  ],
  "seasonsIntro": "Go early in the day, and in the cooler dry months if you can.",
  "seasons": [
    {
      "months": "May to October",
      "title": "Cool, dry season",
      "text": "The best time to visit. Mornings are cold, days are mild and skies are very clear, so climbing the dunes is comfortable."
    },
    {
      "months": "November to March",
      "title": "Hot season",
      "text": "Very hot days, so start climbs at dawn and rest at midday. Rain is rare, but when it falls the pans can briefly fill."
    },
    {
      "months": "All year",
      "title": "Sunrise light",
      "text": "The dunes are at their reddest around sunrise and sunset, in any month. The park gate opens before dawn, so plan to be inside early."
    }
  ],
  "gettingIntro": "Sossusvlei is a long drive from Windhoek.",
  "getting": [
    {
      "icon": "🚗",
      "title": "By road",
      "text": "Drive from Windhoek, a long day, or break the journey."
    },
    {
      "icon": "🚪",
      "title": "Gate",
      "text": "Enter at Sesriem and follow the tarmac road about 60 km."
    },
    {
      "icon": "🚙",
      "title": "4x4",
      "text": "Soft sand after Dune 45 needs a 4x4 or a shuttle."
    },
    {
      "icon": "🛂",
      "title": "Entry",
      "text": "Many nationalities need a visa for Namibia. It can be applied for online in advance as a visa on arrival, or at the border. Rules changed in 2025, so check what applies to your passport."
    }
  ],
  "itineraries": [
    {
      "title": "Dunes Taster",
      "sub": "2 days",
      "days": [
        "Arrive at Sesriem.",
        "Sunrise at the dunes and Deadvlei, then depart."
      ]
    },
    {
      "title": "Sossusvlei Stay",
      "sub": "3 days",
      "days": [
        "Arrive.",
        "Sunrise dunes and Deadvlei.",
        "Sesriem Canyon and depart."
      ]
    },
    {
      "title": "Dunes and Coast",
      "sub": "6 days",
      "days": [
        "Arrive in Windhoek.",
        "Sesriem.",
        "Sunrise dunes.",
        "Drive to Swakopmund.",
        "Coast activities.",
        "Depart."
      ]
    }
  ],
  "stayIntro": "Lodges and camps near Sesriem.",
  "stay": [
    {
      "icon": "🏨",
      "title": "Lodges",
      "text": "Lodges near the gate."
    },
    {
      "icon": "⛺",
      "title": "Campsites",
      "text": "Campsites at Sesriem."
    },
    {
      "icon": "🏕️",
      "title": "Dune camps",
      "text": "Camps with dune views."
    }
  ],
  "prep": [
    "Start before dawn.",
    "Bring plenty of water and sun protection.",
    "Wear sturdy shoes or go barefoot on cool sand.",
    "Carry a camera cover for dust.",
    "Book lodging early.",
    "Do not walk on dunes at midday."
  ],
  "faqs": [
    {
      "q": "Where is Sossusvlei?",
      "a": "In the Namib-Naukluft National Park, entered at Sesriem."
    },
    {
      "q": "What is Deadvlei?",
      "a": "A white clay pan with dead camelthorn trees."
    },
    {
      "q": "Do I need a 4x4?",
      "a": "Past Dune 45, yes, or take a shuttle."
    },
    {
      "q": "When is the best time to go?",
      "a": "May to October."
    },
    {
      "q": "How high is Big Daddy?",
      "a": "About 325 m."
    },
    {
      "q": "Should I check current conditions before booking?",
      "a": "It is sensible to check with your operator for the latest on roads, access and park conditions before you go."
    }
  ],
  "related": [
    {
      "href": "/guides/namibia",
      "label": "Namibia Travel Guide",
      "text": "The whole country at a glance."
    },
    {
      "href": "/guides/namibia/swakopmund-walvis-bay",
      "label": "Swakopmund and Walvis Bay",
      "text": "Adventure, seals and flamingos."
    },
    {
      "href": "/guides/namibia/etosha-national-park",
      "label": "Etosha National Park",
      "text": "Waterholes, black rhinos and self-drive safaris."
    },
    {
      "href": "/guides/namibia/fish-river-canyon",
      "label": "Fish River Canyon",
      "text": "Africa’s largest canyon."
    }
  ],
  "links": [],
  "slides": [
    {
      "src": "https://images.unsplash.com/photo-1514471244491-6fb96fcdf04f?q=80&w=1600&auto=format&fit=crop",
      "alt": "Dead trees at Deadvlei in the Namibian desert",
      "caption": "Sossusvlei and the Namib Desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289093121-453fc4f01128?q=80&w=1600&auto=format&fit=crop",
      "alt": "A large sand dune with subtle shadows",
      "caption": "A dune in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1652439310454-a50203f01d8f?q=80&w=1600&auto=format&fit=crop",
      "alt": "A desert landscape with sand dunes",
      "caption": "Dunes in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289239056-1b16259425b7?q=80&w=1600&auto=format&fit=crop",
      "alt": "Dead trees in a vast desert landscape",
      "caption": "Dead trees in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289238830-2464c7f0e708?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lone figure on a sand dune at sunset",
      "caption": "A dune at sunset"
    }
  ],
  "gallery": [
    {
      "src": "https://images.unsplash.com/photo-1514471244491-6fb96fcdf04f?q=80&w=900&auto=format&fit=crop",
      "alt": "Dead trees at Deadvlei",
      "caption": "Deadvlei, Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289093121-453fc4f01128?q=80&w=900&auto=format&fit=crop",
      "alt": "A large sand dune with subtle shadows",
      "caption": "A dune in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1652439310454-a50203f01d8f?q=80&w=900&auto=format&fit=crop",
      "alt": "A desert landscape with sand dunes",
      "caption": "Dunes in Namibia"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289239056-1b16259425b7?q=80&w=900&auto=format&fit=crop",
      "alt": "Dead trees in a vast desert landscape",
      "caption": "Dead trees in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289238830-2464c7f0e708?q=80&w=900&auto=format&fit=crop",
      "alt": "A lone figure on a sand dune at sunset",
      "caption": "A dune at sunset"
    }
  ],
  "bands": [
    {
      "src": "https://images.unsplash.com/photo-1772289239056-1b16259425b7?q=80&w=1600&auto=format&fit=crop",
      "alt": "Dead trees in a vast desert landscape",
      "kicker": "Sossusvlei",
      "title": "Dead trees in the desert"
    },
    {
      "src": "https://images.unsplash.com/photo-1772289238830-2464c7f0e708?q=80&w=1600&auto=format&fit=crop",
      "alt": "A lone figure on a sand dune at sunset",
      "kicker": "Sossusvlei",
      "title": "A dune at sunset"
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
              href="/guides/namibia"
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← Namibia Travel Guide
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              Namibia Destination Guide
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
          <GuideTripCta country="Namibia" links={d.links} />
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
              href="/guides/namibia"
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Namibia Travel Guide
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
            href="/guides/namibia"
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to Namibia Travel Guide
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
