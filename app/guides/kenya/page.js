import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import GuideTripCta from '../GuideTripCta'

export const metadata = buildMetadata({
  title: 'Kenya Travel Guide: Safari Costs, Best Time to Go, eTA & 7-Day Plan',
  description:
    'Kenya travel guide: safari costs, best time to go month by month, eTA entry rules, a simple 7-day plan and real operator packages from USD 220 per person.',
  path: '/guides/kenya',
})


const FAQS = [
  {
    q: 'Do I need a visa for Kenya?',
    a: 'Most visitors no longer need a traditional visa. Instead, almost all foreign visitors must have an approved Electronic Travel Authorisation (eTA) before they travel. You apply online on the official website, etakenya.go.ke, and the fee starts at about USD 30. Processing usually takes up to 3 days, so apply early. Kenyan citizens and some African nationals are exempt.',
  },
  {
    q: 'When is the best time to visit Kenya?',
    a: 'The long dry season from June to October is the most popular time for safari, and the Great Migration is usually in the Maasai Mara from about July to October. January and February are a second good, drier period. The long rains fall from March to May and the short rains in November and December, when the landscape is green and there are fewer visitors.',
  },
  {
    q: 'How much does a safari in Kenya cost?',
    a: 'It depends on the style of trip. Budget camping and shared-vehicle safaris often cost roughly USD 250 to 450 per person per day, mid-range lodges roughly USD 500 to 900, and luxury camps much more. Park fees are charged per person per day and are higher in the busy season, so ask the operator what is included in the price.',
  },
  {
    q: 'How do I get around Kenya?',
    a: 'Most visitors combine road transfers, domestic flights to the parks and coast, buses, and the train between Nairobi and Mombasa. For safaris, a tour operator usually arranges the vehicle and driver-guide. You can compare routes with the OSARE route search.',
  },
  {
    q: 'Which Kenyan destinations should I start with?',
    a: 'First-time visitors usually start with the Maasai Mara for wildlife, add Amboseli for views of Mount Kilimanjaro or Lake Nakuru and Lake Naivasha for a different landscape, and finish on the coast at Diani, Watamu or Lamu. Nairobi National Park is an easy half-day trip from the capital.',
  },
  {
    q: 'How many days do I need for a Kenya safari?',
    a: 'Most first-time visitors are happy with 5 to 7 days: two or three nights in the Maasai Mara, one or two nights in Amboseli or Lake Nakuru, and a night in Nairobi at each end. Add 3 to 5 days if you want to finish on the coast at Diani, Watamu or Lamu.',
  },
  {
    q: 'Is Kenya a good choice for a first safari?',
    a: 'Yes. Kenya has a long safari tradition, many experienced operators, good road and air links between Nairobi and the parks, and a wide range of budgets. You can see lions, elephants and giraffes in a few days and combine the safari with a beach holiday.',
  },
  {
    q: 'When can I see the Great Migration in Kenya?',
    a: 'The wildebeest herds usually cross into the Maasai Mara from Tanzania around July and stay until about October. Exact dates change from year to year with the rains, so book flexible dates and speak to your operator close to the time.',
  },
  {
    q: 'Kenya or Tanzania for a safari?',
    a: 'Both are excellent. Kenya is easier to combine with a beach stay and has short transfers from Nairobi. Tanzania has the Serengeti, Ngorongoro and Mount Kilimanjaro. Many travellers do both. See the OSARE Tanzania guide to compare.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function KenyaGuidePage() {
  return (
    <main className="bg-white text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* HERO */}
      <section className="relative isolate flex min-h-[85vh] items-end overflow-hidden bg-green-950 text-white">
        <img
          src="https://images.unsplash.com/photo-1679546397515-b914d6601234?q=80&w=1600&auto=format&fit=crop"
          alt="Elephants walking across a green field in Kenya"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-950/60 via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-32 lg:pb-28">
          <div className="max-w-4xl">
            <div className="mb-4 flex flex-wrap gap-3 text-sm font-semibold">
              <span className="rounded-full bg-white/15 px-4 py-2 backdrop-blur">
                🇰🇪 KENYA
              </span>
              <span className="rounded-full bg-emerald-500 px-4 py-2 text-white">
                🌍 EAST AFRICA
              </span>
            </div>

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              East Africa Travel Guide
            </p>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              Kenya Travel Guide
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-green-50 sm:text-xl">
              Your Kenya travel guide: safari costs, the best time to go, eTA
              entry rules and a simple 7-day plan, from Nairobi and the
              Maasai Mara to Amboseli, Tsavo and the Indian Ocean coast. Compare
              real packages from operators and plan your journey across Kenya.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#trips-stays"
                className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 shadow-lg transition hover:bg-amber-300"
              >
                See Trips & Stays
              </a>

              <Link
                href="/search"
                className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-center font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Search Travel Routes
              </Link>

              <Link
                href="/safari"
                className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-center font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Explore Travel Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-6 pb-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FactCard
            title="Capital"
            value="Nairobi"
            icon="🏙️"
          />

          <FactCard
            title="Region"
            value="East Africa"
            icon="🌍"
          />

          <FactCard
            title="Currency"
            value="Kenyan Shilling (KES)"
            icon="💰"
          />

          <FactCard
            title="Languages"
            value="English & Kiswahili"
            icon="🗣️"
          />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 pb-14">
        <div className="rounded-3xl bg-amber-50 p-8 lg:p-10">
          <p className="text-sm font-bold uppercase tracking-wider text-green-800">
            Welcome to Kenya
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-950">
            One country, many ways to travel
          </h2>

          <p className="mt-5 max-w-4xl text-lg leading-8 text-gray-700">
            Kenya offers much more than safari. Travelers can combine wildlife
            experiences with cities, mountains, lakes, cultural experiences,
            beaches and journeys by road, rail or air. Use this guide to
            understand the country before choosing where to go and how to
            travel between destinations.
          </p>
        </div>
      </section>

      {/* TRIPS & STAYS (moved up) */}
      <div id="trips-stays" className="scroll-mt-6">
        <GuideTripCta
          country="Kenya"
          wide
          links={[
            { label: 'Magical Kenya (Kenya Tourism Board)', href: 'https://www.magicalkenya.com' },
            { label: 'Kenya eTA — entry authorisation', href: 'https://www.etakenya.go.ke' },
            { label: 'Kenya Wildlife Service', href: 'https://www.kws.go.ke' },
          ]}
        />
      </div>

      {/* TOP PACKAGES */}
      <div className="mx-auto max-w-7xl px-6 pb-14">
        <PackageCards
          title="Popular Kenya Trips From Our Operators"
          intro="Real packages from operators listed on OSARE. Send a free request and they reply with dates and the final price."
          items={[
  {
    "operator": "Jiggle Tours and Travel",
    "title": "3 Days Masai Mara Group Joining Safari",
    "location": "Maasai Mara",
    "price": "From USD 220 per person sharing",
    "href": "/safari/jiggle-tours-and-travel-3-days-masai-mara-group-joining-safari-mara-flair-camp-62beeafd",
    "icon": "🦁"
  },
  {
    "operator": "Jiggle Tours and Travel",
    "title": "3 Days Amboseli Private Safari",
    "location": "Amboseli National Park",
    "price": "From USD 680 per person sharing",
    "href": "/safari/jiggle-tours-and-travel-3-days-amboseli-private-safari-nyati-safari-camp-7f7cc5cf",
    "icon": "🐘"
  },
  {
    "operator": "Oria Kenya Safaris",
    "title": "Tsavo East Safari",
    "location": "Tsavo East National Park",
    "price": "$350",
    "href": "/safari/oria-kenya-safaris-tsavo-east-safari-9546a7ac",
    "icon": "🌅"
  },
  {
    "operator": "Oria Kenya Safaris",
    "title": "Funzi Island Tour",
    "location": "Funzi Island, coast",
    "price": "$80",
    "href": "/safari/oria-kenya-safaris-funzi-island-tour-4446ef6b",
    "icon": "🏝️"
  }
]}
        />
      </div>

      {/* KENYA AT A GLANCE */}
      <section className="mx-auto max-w-7xl px-6 pb-14">
        <p className="text-3xl font-extrabold uppercase tracking-wide text-green-800 sm:text-4xl">
          Kenya at a glance
        </p>

        <h2 className="mt-3 text-xl font-semibold text-gray-700 sm:text-2xl">
          Quick answers before you plan
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <AnswerCard
            icon="🛂"
            title="Entry: eTA instead of a visa"
            text="Almost all foreign visitors need an approved Electronic Travel Authorisation before they fly. Apply online only on etakenya.go.ke. The fee starts at about USD 30 and processing usually takes up to 3 days."
            href="/guides/visa-entry-requirements"
            link="Entry requirements"
          />
          <AnswerCard
            icon="☀️"
            title="Best time: June to October"
            text="The long dry season is the classic safari time, with the Great Migration in the Maasai Mara from about July to October. January and February are also dry. Rains: March to May and November to December."
            href="/guides/packing-best-time"
            link="Best time and packing"
          />
          <AnswerCard
            icon="💳"
            title="Costs: budget to luxury"
            text="Budget safaris often cost roughly USD 250 to 450 per person per day, mid-range roughly USD 500 to 900. Park fees are charged per person per day and are higher in the busy season, so check what your price includes."
            href="/guides/money-costs-tipping"
            link="Money, costs and tipping"
          />
          <AnswerCard
            icon="🚌"
            title="Getting around: road, rail and air"
            text="Combine road transfers, domestic flights, buses and the train between Nairobi and Mombasa. On a safari, your operator usually arranges the vehicle and a driver-guide."
            href="/search"
            link="Search a route"
          />
        </div>
      </section>

      {/* CINEMA BAND: AMBOSELI */}
      <CinemaBand
        src="https://images.unsplash.com/photo-1592670130129-4388cdb9d76e?q=80&w=1600&auto=format&fit=crop"
        alt="Elephants walking along a trail in Amboseli with Mount Kilimanjaro on the right"
        kicker="Amboseli"
        title="Elephants beneath Kilimanjaro"
        href="/guides/kenya/amboseli"
        link="Explore Amboseli"
      />

      {/* PHOTO GALLERY */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-wider text-green-700">
          Kenya in pictures
        </p>

        <h2 className="mt-2 text-3xl font-bold text-green-950">
          A glimpse of what awaits
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <PhotoCard
            wide
            src="https://images.unsplash.com/photo-1679546397515-b914d6601234?q=80&w=1600&auto=format&fit=crop"
            alt="Elephants walking across a green field in Kenya"
            caption="Elephants on the move"
          />
          <PhotoCard
            src="https://images.unsplash.com/photo-1745885909535-58c453688cb4?q=80&w=800&auto=format&fit=crop"
            alt="Lions crossing the savannah"
            caption="Kenya's iconic wildlife"
          />
          <PhotoCard
            src="https://images.unsplash.com/photo-1535940360221-641a69c43bac?q=80&w=800&auto=format&fit=crop"
            alt="Acacia trees on a golden savannah in the Masai Mara"
            caption="Golden savannah in the Masai Mara"
          />
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-green-700">
              Explore Kenya
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Popular destinations
            </h2>
          </div>

          <Link
            href="/guides"
            className="font-semibold text-green-700 hover:text-green-900"
          >
            View all travel guides →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <DestinationCard
            title="Maasai Mara"
            href="/guides/maasai-mara"
            description="Wildlife, safari planning, migration information and practical travel advice."
            icon="🦁"
            active
          />

                   <DestinationCard
            title="Nairobi"
            href="/guides/kenya/nairobi"
            description="Kenya's capital, international gateway and starting point for many journeys."
            icon="🏙️"
          />

          <DestinationCard
            title="Amboseli"
            href="/guides/kenya/amboseli"
            description="Wildlife, open plains and views toward Mount Kilimanjaro."
            icon="🐘"
          />

          <DestinationCard
            title="Lake Nakuru"
            href="/guides/kenya/lake-nakuru"
            description="Wildlife, landscapes and an important stop within Kenya's safari circuit."
            icon="🦒"
          />

          <DestinationCard
            title="Kenya Coast"
            href="/guides/kenya/coast"
            description="Mombasa, Diani, Watamu, Malindi and the Indian Ocean coast."
            icon="🌊"
          />

          <DestinationCard
            title="Mount Kenya"
            href="/guides/kenya/mount-kenya"
            description="Africa's second highest mountain, with treks to Point Lenana."
            icon="⛰️"
          />

          <DestinationCard
            title="Lamu"
            href="/guides/kenya/lamu"
            description="A UNESCO Old Town, dhow trips and quiet Swahili beaches."
            icon="⛵"
          />

          <DestinationCard
            title="Lake Naivasha"
            href="/guides/kenya/lake-naivasha"
            description="Hell's Gate cycling, boat rides with hippos and giraffe walks."
            icon="🦛"
          />

          <DestinationCard
            title="Samburu"
            href="/guides/kenya/samburu"
            description="Rare northern species, elephants and the Ewaso Ng'iro River."
            icon="🦓"
          />

          <DestinationCard
            title="Tsavo East"
            href="/guides/kenya/tsavo-east"
            description="Red elephants, the Galana River and an easy coast safari add-on."
            icon="🐘"
          />

          <DestinationCard
            title="Aberdare National Park"
            href="/guides/kenya/aberdare"
            description="Misty mountains, tall waterfalls and famous tree-top lodges."
            icon="🌲"
          />

          <DestinationCard
            title="Diani Beach"
            href="/guides/kenya/diani-beach"
            description="White sand, coral reef, dolphin trips and kitesurfing on the south coast."
            icon="🏖️"
          />

          <DestinationCard
            title="Hell's Gate"
            href="/guides/kenya/hells-gate"
            description="Cycle and walk among zebras and giraffes beneath red cliffs."
            icon="🚲"
          />

          <DestinationCard
            title="Nairobi National Park"
            href="/guides/kenya/nairobi-national-park"
            description="Lions, black rhinos and giraffes with the city skyline behind them."
            icon="🦏"
          />

          <DestinationCard
            title="Kisumu"
            href="/guides/kenya/kisumu"
            description="Lake Victoria sunsets, fishing villages, Kit Mikayi and Kakamega Forest."
            icon="🌅"
          />
        </div>
      </section>

      {/* CINEMA BAND: MARA */}
      <CinemaBand
        src="https://images.unsplash.com/photo-1599921777960-ac7c40d1bc60?q=80&w=1600&auto=format&fit=crop"
        alt="An acacia tree silhouetted at sunset in the Masai Mara"
        kicker="Maasai Mara"
        title="Sunset on the savannah"
        href="/guides/maasai-mara"
        link="Explore Maasai Mara"
      />

      {/* TRAVEL PLANNING */}
      <section className="bg-green-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-wider text-green-700">
              Plan your journey
            </p>

            <h2 className="mt-2 text-3xl font-bold text-green-950">
              Kenya travel information
            </h2>

            <p className="mt-4 text-lg leading-8 text-gray-700">
              Before you travel, understand the practical details that can
              affect your journey. These guides are designed to help travelers
              make informed decisions before contacting a travel provider.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <GuideCard
              title="Entry Requirements & eTA"
              description="Travel documents, entry requirements and electronic travel authorization information."
              href="/guides/visa-entry-requirements"
              icon="🛂"
            />

            <GuideCard
              title="When to Visit Kenya"
              description="Understand seasons, weather, wildlife experiences and different travel periods."
              href="/guides/packing-best-time"
              icon="☀️"
            />

            <GuideCard
              title="Transport & Getting Around"
              description="Explore buses, trains, domestic flights, road travel and other transport options."
              href="/search"
              icon="🚌"
            />

            <GuideCard
              title="Accommodation"
              description="Understand hotels, lodges, camps, guesthouses and other accommodation options."
              href="/safari"
              icon="🏨"
            />

            <GuideCard
              title="Money, Costs & Payments"
              description="Learn about currency, payments, budgeting and practical money considerations."
              href="/guides/money-costs-tipping"
              icon="💳"
            />

            <GuideCard
              title="Health & Safety"
              description="General travel health, safety and emergency information for visitors."
              href="/guides/health-safety"
              icon="🛡️"
            />
          </div>
        </div>
      </section>

      {/* TRANSPORT SEARCH */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-amber-100 to-green-100">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <p className="text-sm font-bold uppercase tracking-wider text-green-800">
                Travel across Kenya
              </p>

              <h2 className="mt-2 text-3xl font-bold text-green-950">
                How are you getting there?
              </h2>

              <p className="mt-4 text-lg leading-8 text-gray-700">
                Searching for a journey between Kenyan destinations? Use
                eaSafariRoutes to explore available route and transport
                information.
              </p>

              <Link
                href="/search"
                className="mt-7 inline-block rounded-xl bg-green-900 px-6 py-3 font-bold text-white transition hover:bg-green-800"
              >
                Search a Route →
              </Link>
            </div>

            <div className="flex items-center justify-center bg-green-900 p-10 text-center text-white">
              <div>
                <div className="text-6xl">🚌 🚆 ✈️ 🚐</div>

                <p className="mt-5 text-xl font-semibold">
                  Nairobi → Mombasa
                </p>

                <p className="mt-2 text-green-100">
                  Compare available ways to travel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SAFARI */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="rounded-3xl bg-green-950 p-8 text-white lg:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-amber-300">
                Kenya Safari
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Start planning your safari
              </h2>

              <p className="mt-5 leading-8 text-green-100">
                Kenya is one of East Africa's major wildlife destinations.
                Explore safari regions, understand travel logistics and then
                connect with tourism businesses offering services in the
                destination you want to visit.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/guides/maasai-mara"
                  className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300"
                >
                  Explore Maasai Mara
                </Link>

                <Link
                  href="/safari"
                  className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
                >
                  Find Travel Providers
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 p-8">
              <div className="grid grid-cols-2 gap-4">
                <MiniCard text="Wildlife" icon="🦁" />
                <MiniCard text="Safari" icon="🚙" />
                <MiniCard text="Beaches" icon="🌴" />
                <MiniCard text="Culture" icon="🪘" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CINEMA BAND: COAST */}
      <CinemaBand
        src="https://images.unsplash.com/photo-1685380518106-308ed23847a4?q=80&w=1600&auto=format&fit=crop"
        alt="A sandy beach with trees in the background at Nyali Beach, Kenya"
        kicker="Kenya Coast"
        title="Safari first, then the Indian Ocean"
        href="/guides/kenya/coast"
        link="Explore the Kenya coast"
      />

      {/* USEFUL GUIDES */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <h2 className="text-3xl font-bold">
          More Kenya travel information
        </h2>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <LinkCard
            title="Visa & Entry Requirements"
            href="/guides/visa-entry-requirements"
          />

          <LinkCard
            title="Health & Safety"
            href="/guides/health-safety"
          />

          <LinkCard
            title="Money, Costs & Tipping"
            href="/guides/money-costs-tipping"
          />

          <LinkCard
            title="Packing & Best Time"
            href="/guides/packing-best-time"
          />
        </div>
      </section>

      {/* VENDORS / MONETIZATION */}
      <section className="bg-amber-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-green-700">
              Explore local services
            </p>

            <h2 className="mt-2 text-3xl font-bold text-green-950">
              Planning your Kenya trip?
            </h2>

            <p className="mt-4 text-lg leading-8 text-gray-700">
              Once you know where you want to go, discover tourism businesses,
              accommodation, transport and other travel services available for
              your journey.
            </p>

            <Link
              href="/safari"
              className="mt-7 inline-block rounded-xl bg-green-900 px-7 py-3 font-bold text-white hover:bg-green-800"
            >
              Explore Kenya Travel Services
            </Link>
          </div>
        </div>
      </section>

      {/* FIRST-TIME PLANNER */}
      <section id="first-time" className="mx-auto max-w-4xl px-6 pb-16">
        <p className="text-sm font-bold uppercase tracking-wider text-green-700">
          Planning basics
        </p>
        <h2 className="mt-2 text-3xl font-bold text-green-950">
          Kenya safari for first-timers
        </h2>
        <p className="mt-3 leading-7 text-gray-700">
          Three things decide almost every Kenya trip: when you go, what you
          can spend, and how many days you have. Here is a simple way to
          think about each.
        </p>

        <h3 className="mt-8 text-xl font-bold text-green-950">
          Best time to visit Kenya, month by month
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <p className="font-bold text-green-900">January to February</p>
            <p className="mt-1 text-sm leading-6 text-gray-700">
              Warm and mostly dry. Good game viewing and a good time for the
              coast.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <p className="font-bold text-green-900">March to May</p>
            <p className="mt-1 text-sm leading-6 text-gray-700">
              The long rains. Green scenery, fewer visitors and lower prices,
              but some roads and camps are harder to reach.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <p className="font-bold text-green-900">June to October</p>
            <p className="mt-1 text-sm leading-6 text-gray-700">
              The long dry season and the most popular time. The Great
              Migration is usually in the Maasai Mara from about July to
              October. Book early.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <p className="font-bold text-green-900">November to December</p>
            <p className="mt-1 text-sm leading-6 text-gray-700">
              The short rains. Showers are usually brief, the land is green
              and the festive season is busy on the coast.
            </p>
          </div>
        </div>

        <h3 className="mt-10 text-xl font-bold text-green-950">
          How much does a Kenya safari cost?
        </h3>
        <p className="mt-3 leading-7 text-gray-700">
          As a rough guide, budget camping and shared-vehicle safaris often
          cost USD 250 to 450 per person per day, mid-range lodges USD 500
          to 900, and luxury camps much more. Park fees are charged per
          person per day and rise in the busy season. When you compare
          offers, check what is included: park fees, transfers, meals, drinks
          and the driver-guide. You can see real packages and starting prices
          from our operators in the{' '}
          <a href="#packages" className="font-semibold text-green-800 underline">
            Popular Kenya trips
          </a>{' '}
          section above.
        </p>

        <h3 className="mt-10 text-xl font-bold text-green-950">
          A simple 7-day Kenya plan
        </h3>
        <ol className="mt-4 space-y-3 text-gray-700">
          <li className="rounded-2xl border border-gray-200 p-4">
            <span className="font-bold text-green-900">Day 1:</span> Arrive in
            Nairobi. Rest, or visit{' '}
            <Link href="/guides/kenya/nairobi-national-park" className="font-semibold text-green-800 underline">
              Nairobi National Park
            </Link>
            .
          </li>
          <li className="rounded-2xl border border-gray-200 p-4">
            <span className="font-bold text-green-900">Days 2 to 4:</span>{' '}
            Maasai Mara for game drives with a driver-guide.
          </li>
          <li className="rounded-2xl border border-gray-200 p-4">
            <span className="font-bold text-green-900">Days 5 to 6:</span>{' '}
            <Link href="/guides/kenya/amboseli" className="font-semibold text-green-800 underline">
              Amboseli
            </Link>{' '}
            for elephants with Mount Kilimanjaro behind them, or{' '}
            <Link href="/guides/kenya/lake-nakuru" className="font-semibold text-green-800 underline">
              Lake Nakuru
            </Link>
            .
          </li>
          <li className="rounded-2xl border border-gray-200 p-4">
            <span className="font-bold text-green-900">Day 7:</span> Return to
            Nairobi for your flight, or fly to the{' '}
            <Link href="/guides/kenya/coast" className="font-semibold text-green-800 underline">
              coast
            </Link>{' '}
            for a beach finish.
          </li>
        </ol>

        <h3 className="mt-10 text-xl font-bold text-green-950">
          Planning more than Kenya?
        </h3>
        <p className="mt-3 leading-7 text-gray-700">
          Many travellers combine Kenya with its neighbours. Read our{' '}
          <Link href="/guides/tanzania" className="font-semibold text-green-800 underline">
            Tanzania guide
          </Link>{' '}
          for the Serengeti and Kilimanjaro, or the{' '}
          <Link href="/guides/uganda" className="font-semibold text-green-800 underline">
            Uganda guide
          </Link>{' '}
          for gorillas and chimpanzees. Travelling from the lake region? See{' '}
          <Link href="/guides/kenya/kisumu" className="font-semibold text-green-800 underline">
            Kisumu and Lake Victoria
          </Link>
          .
        </p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 pb-16">
        <p className="text-3xl font-extrabold uppercase tracking-wide text-green-800 sm:text-4xl">
          Kenya travel questions
        </p>

        <h2 className="mt-3 text-xl font-semibold text-gray-700 sm:text-2xl">
          Frequently asked questions
        </h2>

        <div className="mt-7 space-y-3">
          {FAQS.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

            {/* EMERGENCY CONTACTS */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="rounded-3xl border border-red-200 bg-red-50 p-8 lg:p-10">
          <p className="text-sm font-bold uppercase tracking-wider text-red-700">
            Stay safe
          </p>

          <h2 className="mt-2 text-3xl font-bold text-red-950">
            Emergency contacts in Kenya
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-gray-700">
            Save these numbers before you travel. Response times and coverage
            vary by region — city centers like Nairobi have faster access than
            remote safari areas.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <EmergencyCard
              title="Police / General Emergency"
              value="999 or 112"
              icon="🚔"
            />
            <EmergencyCard
              title="Kenya Red Cross"
              value="1199"
              icon="➕"
            />
            <EmergencyCard
              title="St. John Ambulance"
              value="020 221 0000"
              icon="🚑"
            />
            <EmergencyCard
              title="Fire & Rescue (Nairobi)"
              value="020 222 2181"
              icon="🚒"
            />
          </div>
        </div>
      </section>

      {/* INFORMATION STATUS */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
          <h2 className="text-xl font-bold text-green-950">
            Information & source record
          </h2>

          <p className="mt-3 max-w-4xl leading-7 text-gray-700">
            Travel requirements and other time-sensitive information can
            change. Information should be reviewed against the relevant
            government authorities, official tourism organizations and other
            recognized sources before travel.
          </p>

          <div className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <p className="font-semibold text-green-900">Country</p>
              <p className="mt-1 text-gray-600">Kenya</p>
            </div>

            <div>
              <p className="font-semibold text-green-900">
                Information status
              </p>
              <p className="mt-1 text-gray-600">
                Continuously reviewed
              </p>
            </div>

            <div>
              <p className="font-semibold text-green-900">
                Travel advice
              </p>
              <p className="mt-1 text-gray-600">
                Check official sources before travelling
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NAVIGATION */}
      <section className="mx-auto max-w-7xl px-6 pb-12">
        <Link
          href="/guides"
          className="font-semibold text-green-700 hover:text-green-900"
        >
          ← Back to East Africa Travel Guides
        </Link>
      </section>
    </main>
  )
}

/* --------------------------------
   COMPONENTS
-------------------------------- */
function FactCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="text-2xl">{icon}</div>

      <h3 className="mt-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
        {title}
      </h3>

      <p className="mt-1 font-bold text-green-950">
        {value}
      </p>
    </div>
  )
}

function DestinationCard({
  title,
  href,
  description,
  icon,
  active = false,
}) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        <span className="text-4xl">{icon}</span>

        {active && (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
            Explore
          </span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-bold text-green-950 group-hover:text-green-700">
        {title}
      </h3>

      <p className="mt-2 leading-6 text-gray-600">
        {description}
      </p>

      <p className="mt-4 font-semibold text-green-700">
        Explore destination →
      </p>
    </Link>
  )
}

function GuideCard({ title, description, href, icon }) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-md"
    >
      <div className="text-3xl">{icon}</div>

      <h3 className="mt-4 text-lg font-bold text-green-950 group-hover:text-green-700">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-600">
        {description}
      </p>

      <p className="mt-4 text-sm font-bold text-green-700">
        Learn more →
      </p>
    </Link>
  )
}

function MiniCard({ text, icon }) {
  return (
    <div className="rounded-2xl bg-white/10 p-5 text-center">
      <div className="text-3xl">{icon}</div>

      <p className="mt-2 font-semibold">
        {text}
      </p>
    </div>
  )
}

function PhotoCard({ src, alt, caption, wide = false }) {
  return (
    <div
      className={
        'group overflow-hidden rounded-2xl border border-gray-200 shadow-sm ' +
        (wide ? 'sm:col-span-2' : '')
      }
    >
      <div className={(wide ? 'aspect-[21/9]' : 'aspect-[4/3]') + ' overflow-hidden'}>
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <p className="bg-white p-3 text-sm font-semibold text-green-950">
        {caption}
      </p>
    </div>
  )
}

function CinemaBand({ src, alt, kicker, title, href, link }) {
  return (
    <section className="relative isolate my-4 flex h-[60vh] min-h-[380px] items-end overflow-hidden bg-green-950">
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-12 text-white">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
          {kicker}
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-5xl">
          {title}
        </h2>
        <Link
          href={href}
          className="mt-5 inline-block rounded-xl bg-amber-400 px-6 py-3 font-bold text-green-950 transition hover:bg-amber-300"
        >
          {link} →
        </Link>
      </div>
    </section>
  )
}

function EmergencyCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="text-2xl">{icon}</div>

      <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
        {title}
      </p>

      <p className="mt-1 text-lg font-bold text-red-800">
        {value}
      </p>
    </div>
  )
}

function LinkCard({ title, href }) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-gray-200 bg-white p-5 font-semibold shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-md"
    >
      {title}
    </Link>
  )
}

function AnswerCard({ icon, title, text, href, link }) {
  return (
    <div className="rounded-2xl border border-green-100 bg-green-50/60 p-6">
      <div className="text-3xl">{icon}</div>

      <h3 className="mt-3 text-xl font-bold text-green-950">
        {title}
      </h3>

      <p className="mt-2 leading-7 text-gray-700">
        {text}
      </p>

      <Link
        href={href}
        className="mt-4 inline-block text-sm font-bold text-green-700 hover:text-green-900"
      >
        {link} →
      </Link>
    </div>
  )
}

function FaqItem({ q, a }) {
  return (
    <details className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <summary className="cursor-pointer list-none text-lg font-bold text-green-950">
        {q}
      </summary>
      <p className="mt-3 leading-7 text-gray-700">
        {a}
      </p>
    </details>
  )
}

function PackageCards({ title, intro, items }) {
  return (
    <section id="packages" className="scroll-mt-6">
      <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">{title}</h2>
      <p className="mt-2 mb-6 text-gray-600">{intro}</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => (
          <a
            key={p.href}
            href={p.href}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
          >
            <div className="flex h-24 items-center justify-center bg-gradient-to-br from-green-800 to-green-600 text-5xl">
              {p.icon}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-orange-600">{p.operator}</p>
              <h3 className="mt-1 text-base font-bold text-gray-900">{p.title}</h3>
              <p className="mt-1 text-sm text-gray-500">📍 {p.location}</p>
              <p className="mt-3 text-lg font-extrabold text-green-700">{p.price}</p>
              <span className="mt-4 inline-block self-start rounded-xl bg-green-700 px-4 py-2 text-sm font-bold text-white group-hover:bg-green-800">
                Request a quote
              </span>
            </div>
          </a>
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-500">Prices are set by each operator, who confirms the final price and dates with you. A request is free.</p>
    </section>
  )
}
