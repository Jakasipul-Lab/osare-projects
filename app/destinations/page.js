import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { COUNTRIES, REGIONS } from '@/lib/destinations'
import { LocalBusinessInvite } from '@/components/ExploreDestination'

export const metadata = buildMetadata({
  title: 'Destinations in East and Southern Africa | OSARE',
  description:
    'Choose a country and explore its attractions, travel information, activities, stays and transport. Find local tourism businesses, or invite one to join OSARE.',
  path: '/destinations',
})

export default function DestinationsPage() {
  return (
    <div>
      <div className="bg-gradient-to-br from-green-950 via-green-900 to-green-700 px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-black tracking-tight md:text-5xl">Destinations in East and Southern Africa</h1>
          <p className="mt-4 text-lg text-green-50">
            Pick a country to see its main attractions, travel information, activities, and where to find stays and
            transport.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/request-a-trip"
              className="rounded-full bg-amber-400 px-6 py-3 font-bold text-green-950 transition hover:bg-amber-300"
            >
              Request a trip
            </Link>
            <Link
              href="/guides"
              className="rounded-full border border-white/40 px-6 py-3 font-bold text-white transition hover:bg-white/10"
            >
              All travel guides
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-14">
        {REGIONS.map((region) => (
          <section key={region.name} className="mb-14">
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">{region.name}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {region.countries.map((name) => {
                const c = COUNTRIES[name]
                if (!c) return null
                return (
                  <Link
                    key={name}
                    href={`/guides/${c.slug}`}
                    className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
                  >
                    <div className="h-48 overflow-hidden bg-green-900">
                      <img
                        src={c.img}
                        alt={`${name} travel guide`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-900">{name}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-600">{c.blurb}</p>
                      <span className="mt-3 inline-block text-sm font-semibold text-green-700 group-hover:underline">
                        Explore {name} →
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        ))}

        <LocalBusinessInvite />
      </div>
    </div>
  )
}
