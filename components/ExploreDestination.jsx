import Link from 'next/link'
import { countryInfo } from '@/lib/destinations'

// "Explore the destination" box, plus the invite for local tourism businesses.
// No database calls. It only links to pages that already exist.

const SITE = 'https://www.easafariroutes.com'

export function inviteLink() {
  const text =
    'Hello, OSARE is a travel directory for East and Southern Africa. ' +
    'You can list your tours, hotel or transport business for free, with no monthly fee. ' +
    `OSARE earns 5% only on confirmed bookings. ${SITE}/list-your-business`
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

// The invite box on its own (also used on the destinations page).
export function LocalBusinessInvite({ country }) {
  const where = country ? ` in ${country}` : ''
  return (
    <section className="mb-12 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
      <h2 className="text-2xl font-extrabold text-gray-900">Looking for a local tourism business{where}?</h2>
      <p className="mt-3 max-w-3xl leading-7 text-gray-700">
        OSARE lists tour operators, hotels, guides and transport providers. If you know a good one{where}, or you run
        one yourself, invite them to join. Listing is free, there is no monthly fee, and OSARE earns 5% only on
        bookings that are confirmed.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href="/list-your-business"
          className="rounded-full bg-green-800 px-6 py-3 font-bold text-white transition hover:bg-green-700"
        >
          List a business for free
        </Link>
        <a
          href={inviteLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-green-800 px-6 py-3 font-bold text-green-900 transition hover:bg-green-50"
        >
          Invite someone on WhatsApp
        </a>
      </div>
    </section>
  )
}

export default function ExploreDestination({ country }) {
  const info = countryInfo(country)
  const guideHref = info ? info.href : '/guides'
  const trip = `/request-a-trip?destination=${encodeURIComponent(country || '')}`

  const items = [
    { title: 'Major attractions', text: `Parks, sights and places to see in ${country}.`, href: guideHref, cta: 'Read the guide' },
    { title: 'Travel information', text: 'Visas, health, money, tipping and what to pack.', href: '/guides/visa-entry-requirements', cta: 'Open travel tips' },
    { title: 'Tours and activities', text: 'Safaris, climbs, tours and experiences from listed operators.', href: '/safari', cta: 'See tours' },
    { title: 'Stays and transport', text: 'Tell us where and when. We help you find a place to stay and a way to get there.', href: trip, cta: 'Ask OSARE' },
  ]

  return (
    <>
      <section className="mb-12 rounded-3xl border border-green-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-extrabold text-gray-900">Explore {country}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <Link
              key={it.title}
              href={it.href}
              className="group rounded-2xl border border-gray-200 p-5 transition hover:border-green-600 hover:shadow-md"
            >
              <h3 className="font-bold text-gray-900">{it.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{it.text}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-green-700 group-hover:underline">
                {it.cta} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <LocalBusinessInvite country={country} />
    </>
  )
}
