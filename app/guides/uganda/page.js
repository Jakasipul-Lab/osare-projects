import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import GuideTripCta from '../GuideTripCta'

export const metadata = buildMetadata({
  title: 'Uganda Travel Guide — Safari, Wildlife, Gorilla Trekking & Travel Information | OSARE',
  description:
    'Practical Uganda travel information covering entry requirements, wildlife, gorilla trekking, safari destinations, transport, accommodation, costs, safety and travel planning.',
  path: '/guides/uganda',
})

export default function UgandaGuidePage() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="relative isolate flex min-h-[85vh] items-end overflow-hidden bg-green-950 text-white">
        <img
          src="https://images.unsplash.com/photo-1672932238132-3cf53963c73c?q=80&w=1600&auto=format&fit=crop"
          alt="Mountain gorilla in Bwindi Impenetrable Forest, Uganda"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-950/60 via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-32">
          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              East Africa Travel Guide
            </p>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
              Uganda Travel Guide
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-green-50 sm:text-xl">
              Uganda is one of the best places in the world to see mountain
              gorillas. Learn how gorilla permits work, what they cost, how to
              get your visa and how to plan the rest of your trip.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#trips-stays"
                className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 shadow-lg transition hover:bg-amber-300"
              >
                See Trips & Stays
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-3xl">
              <span title="Gorilla">🦍</span>
              <span title="Lion">🦁</span>
              <span title="Elephant">🐘</span>
              <span title="Chimpanzee">🐒</span>
              <span title="Giraffe">🦒</span>
              <span title="Zebra">🦓</span>
              <span title="Birdlife">🦅</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Information Status */}
        <div className="mb-12 rounded-2xl border border-green-200 bg-green-50 p-6">
          <p className="text-sm leading-6 text-green-900">
            <strong>Information status:</strong> Prices on this page are the
            rates from 1 January 2027. Permit prices and entry rules can change, so confirm them
            with your operator and the official authorities before you travel.
          </p>
        </div>

        {/* Quick Facts */}
        <section className="mb-14">
          <SectionHeading
            icon="🌍"
            title="Uganda at a Glance"
            description="A quick introduction to Uganda for travelers planning an East Africa trip."
          />

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FactCard icon="🏛️" title="Capital" value="Kampala" />
            <FactCard icon="🌍" title="Region" value="East Africa" />
            <FactCard icon="💰" title="Currency" value="Ugandan Shilling (UGX)" />
            <FactCard icon="🗣️" title="Main Language" value="English and Kiswahili" />
          </div>
        </section>

        {/* Trips and stays (moved up) */}
        <div id="trips-stays" className="mb-14 scroll-mt-6">
          <GuideTripCta
          country="Uganda"
          links={[
            { label: 'Uganda Tourism Board', href: 'https://www.visituganda.com' },
            { label: 'Uganda e-Visa (Immigration)', href: 'https://visas.immigration.go.ug' },
            { label: 'Uganda Wildlife Authority', href: 'https://www.ugandawildlife.org' },
          ]}
        />
        </div>

        {/* Why Visit */}
        <section className="mb-14">
          <SectionHeading
            icon="🦍"
            title="Why Visit Uganda?"
            description="Uganda combines wildlife, forests, mountains, lakes, rivers and cultural experiences."
          />

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <FeatureCard
              icon="🦍"
              title="Gorilla Experiences"
              text="Uganda is known for its mountain gorilla experiences in the forests of southwestern Uganda."
            />

            <FeatureCard
              icon="🦁"
              title="Wildlife & Safari"
              text="Explore Uganda's national parks and discover a variety of wildlife and landscapes."
            />

            <FeatureCard
              icon="🌿"
              title="Forests & Nature"
              text="From rainforest ecosystems to lakes and rivers, Uganda offers diverse natural environments."
            />
          </div>
        </section>

      </div>

      <CinemaBand
        src="https://images.unsplash.com/photo-1742328336691-c885d9e46df5?q=80&w=1600&auto=format&fit=crop"
        alt="A monkey sitting on a branch in Kibale National Park, Uganda"
        kicker="Kibale"
        title="The forest is alive with primates"
      />

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Photo gallery */}
        <section className="mb-14">
          <SectionHeading
            icon="📸"
            title="Uganda in Pictures"
            description="A glimpse of what awaits."
          />

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <PhotoCard
              wide
              src="https://images.unsplash.com/photo-1672932238132-3cf53963c73c?q=80&w=1600&auto=format&fit=crop"
              alt="Mountain gorilla resting in the shade in Bwindi Impenetrable Forest"
              caption="Mountain gorilla, Bwindi"
            />
            <PhotoCard
              src="https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=800&auto=format&fit=crop"
              alt="The Nile at Murchison Falls in northern Uganda"
              caption="Murchison Falls on the Nile"
            />
            <PhotoCard
              src="https://images.unsplash.com/photo-1665081661649-8656335a6cbb?q=80&w=800&auto=format&fit=crop"
              alt="Giraffes crossing a road in Murchison Falls National Park"
              caption="Giraffes, Murchison Falls National Park"
            />
          </div>
        </section>

        {/* Gorilla permits */}
        <section className="mb-14">
          <SectionHeading
            icon="🎟️"
            title="Gorilla Permit Prices"
            description="A gorilla trekking permit is issued by the Uganda Wildlife Authority and gives you one hour with a habituated gorilla family in Bwindi or Mgahinga."
          />

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FactCard icon="🦍" title="Foreign non-resident" value="USD 800" />
            <FactCard icon="🦍" title="Foreign resident" value="USD 700" />
            <FactCard icon="🦍" title="Other African citizens" value="USD 500" />
            <FactCard icon="🦍" title="East African citizens" value="UGX 300,000" />
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <p className="leading-7 text-amber-950">
              Standard gorilla trekking stays at USD 800 for foreign
              non-residents. The longer gorilla habituation experience in
              Bwindi costs USD 1,800 for foreign non-residents from 1 January
              2027. Low-season discounts apply in April, May and November, so
              ask your operator which price applies to your travel date. The
              permit does not include lodging, meals, transport, tips for
              rangers and porters, or visa fees.
            </p>
          </div>
        </section>

        {/* Main Guide */}
        <section className="mb-14">
          <SectionHeading
            icon="🧭"
            title="Good to Know Before You Book"
            description="Practical information for planning your journey."
          />

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <GuideCard
              icon="📅"
              title="Book Early"
              description="Permits sell out months ahead, especially in June to August and December to February. Plan on booking 3 to 6 months before you travel."
              color="amber"
            />

            <GuideCard
              icon="🥾"
              title="Who Can Trek"
              description="Trekkers must be at least 15 years old and in reasonable health. The trek can be gentle or steep, depending on where the gorilla family is that day."
              color="green"
            />

            <GuideCard
              icon="🛂"
              title="E-Visa Only"
              description="Uganda has no visa on arrival. Apply online in advance, ideally about 30 days before you travel, and only on the official site: visas.immigration.go.ug. Other sites may charge extra or be scams."
              color="amber"
            />

            <GuideCard
              icon="🌍"
              title="East Africa Tourist Visa"
              description="A standard single-entry Uganda tourist visa costs USD 50. If you also visit Kenya or Rwanda, the East Africa Tourist Visa costs USD 100 and covers all three countries."
              color="blue"
            />

            <GuideCard
              icon="🩺"
              title="Health"
              description="Carry your yellow fever vaccination certificate. Entry rules can change, so confirm them with your operator or the embassy before you travel."
              color="red"
            />

            <GuideCard
              icon="🦍"
              title="Uganda or Rwanda?"
              description="Uganda has the lower permit price. Rwanda is closer to Kigali, and its permit costs around USD 1,500. Many travellers combine both countries on one East Africa Tourist Visa."
              color="green"
            />
          </div>
        </section>

      </div>

      <CinemaBand
        src="https://images.unsplash.com/photo-1551357141-f73a8402ceb3?q=80&w=1600&auto=format&fit=crop"
        alt="Aerial view of hills and trees at Lake Bunyonyi, Uganda"
        kicker="South-west Uganda"
        title="Lakes and green hills above the forest"
      />

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Wildlife */}
        <section className="mb-14 overflow-hidden rounded-3xl bg-green-950 text-white">
          <div className="p-8 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
              Wildlife
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Uganda's Wildlife & Nature
            </h2>

            <p className="mt-4 max-w-3xl leading-7 text-green-100">
              Uganda's protected areas offer opportunities to experience
              wildlife and diverse natural landscapes, from rainforest
              primates to savannah wildlife.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <AnimalCard animal="🦍" name="Mountain Gorillas" />
              <AnimalCard animal="🦁" name="Lions" />
              <AnimalCard animal="🐘" name="Elephants" />
              <AnimalCard animal="🐒" name="Chimpanzees" />
              <AnimalCard animal="🦒" name="Giraffes" />
              <AnimalCard animal="🦓" name="Zebras" />
              <AnimalCard animal="🦛" name="Hippos" />
              <AnimalCard animal="🦅" name="Birdlife" />
            </div>
          </div>
        </section>

        {/* Destinations */}
        <section className="mb-14">
          <SectionHeading
            icon="📍"
            title="Major Uganda Destinations"
            description="Open a destination guide to see what to do, the best time to go and how to get there."
          />

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <DestinationCard
              icon="🏙️"
              title="Kampala"
              href="/guides/uganda/kampala"
              description="Uganda's capital and an important starting point for many journeys."
            />

            <DestinationCard
              icon="🦍"
              title="Bwindi"
              href="/guides/uganda/bwindi"
              description="Forest destination associated with mountain gorilla experiences."
            />

            <DestinationCard
              icon="🦁"
              title="Queen Elizabeth National Park"
              href="/guides/uganda/queen-elizabeth"
              description="Wildlife destination with diverse landscapes and safari experiences."
            />

            <DestinationCard
              icon="🐘"
              title="Murchison Falls"
              href="/guides/uganda/murchison-falls"
              description="A major wildlife destination known for its landscapes and powerful river falls."
            />

            <DestinationCard
              icon="🐒"
              title="Kibale"
              href="/guides/uganda/kibale"
              description="Forest destination known for primate and nature experiences."
            />

            <DestinationCard
              icon="🌊"
              title="Jinja"
              href="/guides/uganda/jinja"
              description="A destination associated with the Nile and adventure activities."
            />
          </div>
        </section>

        {/* Official sources */}
        <section className="mb-10 rounded-3xl border border-amber-200 bg-amber-50 p-8">
          <div className="flex items-start gap-4">
            <div className="text-3xl">📋</div>

            <div>
              <h2 className="text-2xl font-bold text-amber-950">
                Official Sources
              </h2>

              <p className="mt-3 max-w-3xl leading-7 text-amber-900">
                Always check time-sensitive information against the current
                official source before you pay or travel.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            <SourceCard title="Visa" value="visas.immigration.go.ug" />
            <SourceCard title="Gorilla permits" value="Uganda Wildlife Authority" />
            <SourceCard title="Prices shown" value="2027 rates" />
          </div>
        </section>

        {/* Navigation */}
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

      <p className="mt-3 max-w-3xl leading-7 text-gray-600">
        {description}
      </p>
    </div>
  )
}

function FactCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="text-3xl">{icon}</div>

      <h3 className="mt-4 font-semibold text-gray-900">
        {title}
      </h3>

      <p className="mt-2 text-gray-600">
        {value}
      </p>
    </div>
  )
}

function FeatureCard({ icon, title, text }) {
  return (
    <article className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="text-4xl">{icon}</div>

      <h3 className="mt-4 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-600">
        {text}
      </p>
    </article>
  )
}

function GuideCard({ icon, title, description, color }) {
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

      <h3 className="mt-4 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-700">
        {description}
      </p>
    </article>
  )
}

function PhotoCard({ src, alt, caption, wide = false }) {
  return (
    <div
      className={
        'group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ' +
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
      <p className="p-3 text-sm font-semibold text-green-950">
        {caption}
      </p>
    </div>
  )
}

function CinemaBand({ src, alt, kicker, title }) {
  return (
    <section className="relative isolate my-4 flex h-[55vh] min-h-[360px] items-end overflow-hidden bg-green-950">
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 text-white">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
          {kicker}
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-5xl">
          {title}
        </h2>
      </div>
    </section>
  )
}

function AnimalCard({ animal, name }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-5 text-center backdrop-blur-sm transition hover:bg-white/20">
      <div className="text-5xl">{animal}</div>

      <p className="mt-3 font-semibold text-white">
        {name}
      </p>
    </div>
  )
}

function DestinationCard({ icon, title, description, href }) {
  return (
    <article className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-md">
      <div className="text-4xl">{icon}</div>

      <h3 className="mt-4 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-600">
        {description}
      </p>

      {href ? (
        <Link
          href={href}
          className="mt-4 inline-block text-sm font-semibold text-green-700 hover:underline"
        >
          Read the {title} guide →
        </Link>
      ) : (
        <p className="mt-4 text-sm font-semibold text-green-700">
          Guide coming soon
        </p>
      )}
    </article>
  )
}

function SourceCard({ title, value }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-white p-5">
      <p className="text-sm font-semibold text-gray-600">
        {title}
      </p>

      <p className="mt-2 font-semibold text-gray-900">
        {value}
      </p>
    </div>
  )
}
