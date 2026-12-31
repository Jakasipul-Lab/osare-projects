import Link from 'next/link'
import { notFound } from 'next/navigation'
import { query } from '@/lib/db'
import { mapVendorRow } from '@/lib/vendorData'
import { buildMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'
export const revalidate = 0

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

async function getVendorListings(vendorSlug) {
  const result = await query('SELECT * FROM listings WHERE published = true ORDER BY created_at DESC')
  const all = result && result.rows ? result.rows : []
  // No offers at all means the database did not answer. Report a temporary error,
  // so Google tries again later instead of removing the page as "not found".
  if (!all.length) throw new Error('Listings could not be loaded, please try again')
  return all.filter((r) => slugify(r.vendor) === vendorSlug).map(mapVendorRow)
}

function uniq(list) {
  return [...new Set(list.filter(Boolean))]
}

const COUNTRIES = ['Kenya', 'Tanzania', 'Uganda', 'Rwanda', 'Burundi', 'Congo', 'Ethiopia', 'South Sudan']

function byCount(names) {
  const counts = {}
  names.forEach((n) => {
    counts[n] = (counts[n] || 0) + 1
  })
  return Object.keys(counts).sort((a, b) => counts[b] - counts[a]).map((n) => ({ name: n, count: counts[n] }))
}

// Where the operator works: one place if more than half of the offers are there, otherwise the countries.
function workPlaces(items) {
  const top = byCount(items.map((i) => String(i.location || '').split(',')[0].trim()).filter(Boolean))[0]
  if (top && top.count > items.length / 2) return [top.name]
  return byCount(
    items.flatMap((i) => COUNTRIES.filter((c) => `${i.title || ''} ${i.location || ''}`.includes(c)))
  ).map((c) => c.name)
}

// ['Uganda', 'Rwanda', 'Kenya'] becomes "Uganda, Rwanda and Kenya".
function joinNames(list) {
  return list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`
}

export async function generateMetadata({ params }) {
  const { vendor } = await params
  const items = await getVendorListings(vendor)
  if (!items.length) return { title: 'Operator not found | OSARE' }

  const name = String(items[0].vendor || '').trim()
  const places = workPlaces(items)

  let title = `${name} – Tours, Prices & Free Enquiry | OSARE`
  if (title.length > 65) title = `${name} – Tours & Prices | OSARE`
  if (title.length > 65) title = `${name} | OSARE`

  const description = `${name}${places.length ? ` in ${joinNames(places)}` : ''}: ${items.length} offer${items.length === 1 ? '' : 's'} with prices, routes and what is included. Send a free enquiry on OSARE, ${name} confirms price and dates.`

  const meta = buildMetadata({
    title,
    description,
    path: `/vendors/${vendor}`,
    image: items[0].image,
  })
  // A vendor with only one offer would duplicate its own listing page, so keep it out of Google.
  if (items.length < 2) meta.robots = { index: false, follow: true }
  return meta
}

export default async function VendorOverviewPage({ params }) {
  const { vendor } = await params
  const items = await getVendorListings(vendor)
  if (!items.length) notFound()

  const name = String(items[0].vendor || '').trim()
  const verified = items.some((i) => i.isVerified)
  const categories = uniq(items.map((i) => String(i.category || '').trim())).slice(0, 4)
  const places = workPlaces(items)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name,
    url: `https://www.easafariroutes.com/vendors/${vendor}`,
    ...(items[0].image ? { image: items[0].image } : {}),
    ...(places.length ? { areaServed: places } : {}),
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link href="/safari" className="text-sm text-slate-500 hover:text-slate-700">
        ← Back to Safari & Tourism
      </Link>

      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">{name}</h1>
      <p className="mt-1 text-slate-600">
        {items.length} offer{items.length === 1 ? '' : 's'} on OSARE. Free request, no payment now. {name} confirms the price and dates.
      </p>
      {verified ? (
        <p className="mt-2 text-sm font-semibold text-blue-800">
          ✓ OSARE Verified ·{' '}
          <Link href="/verified" className="underline hover:text-blue-950">What does this mean?</Link>
        </p>
      ) : null}

      <p className="mt-4 text-slate-700 leading-relaxed">
        Compare the tours of {name}
        {places.length ? ` in ${joinNames(places)}` : ''}
        {categories.length ? ` (${categories.join(', ')})` : ''}. Open an offer to see the price, what is included and the details, then send a free enquiry. OSARE passes your request to {name}, who will contact you to confirm price and dates.
      </p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`/safari/${item.slug}`}
              className="block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md"
            >
              {item.image ? (
                <img src={item.image} alt={item.title} className="h-40 w-full object-cover" />
              ) : null}
              <div className="p-4">
                <p className="text-xs font-semibold text-[#f97316]">{item.category}</p>
                <h2 className="mt-1 text-base font-bold text-slate-900">{item.title}</h2>
                {item.location ? <p className="mt-1 text-sm text-slate-500">📍 {item.location}</p> : null}
                {item.priceLabel ? <p className="mt-2 text-sm font-semibold text-emerald-700">{item.priceLabel}</p> : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
