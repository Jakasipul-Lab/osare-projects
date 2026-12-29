import { unstable_cache } from 'next/cache'
import { query } from '@/lib/db'
import { mapVendorRow, sortByLevel } from '@/lib/vendorData'
import { AdSense } from '@/components/AdSense'
import SafariExplorer from '@/components/SafariExplorer'

// The listings are read from the database at most every 10 minutes, not on every visit.
const getSafariListings = unstable_cache(
  async () => {
    const result = await query(
      `SELECT id, type, category, title, vendor, location, description, price_value, currency,
              price_label, off_peak_label, season, image, keywords, destinations, is_verified
       FROM listings
       WHERE type = 'safari' AND published IS DISTINCT FROM false
       ORDER BY created_at DESC`
    )
    // An empty answer means the database did not reply. Do not remember that.
    if (!result?.rows?.length) throw new Error('No listings returned')
    return sortForVisitors(sortByLevel(result.rows.map(mapVendorRow))).map(toCard)
  },
  ['safari-page-v1'],
  { revalidate: 600 }
)

// Same partners first as on the homepage: [name, how many of their listings].
const FEATURED = [
  ['Click Expedition', 2],
  ['Kameraz of Afrika', 1],
  ['Oria Kenya Safaris', 1],
  ['Summit Africa Treks', 1],
  ['Wild Trails Tanzania', 1],
  ['Nyali Beach Holiday Resort', 1],
  ['Coral Coast Resorts', 1],
  ['Nungwi Heritage Resort', 1],
  ['Gorilla Encounters', 1],
  ['Shidolya Tours and Safaris', 1],
]

const isResident = (v) => /resident rate/i.test(`${v.description || ''} ${v.priceLabel || ''}`)

// Featured partners, then all other offers, then the KES resident rates.
function sortForVisitors(list) {
  const top = []
  for (const [name, count] of FEATURED) {
    top.push(...list.filter((v) => v.vendor === name && !isResident(v)).slice(0, count))
  }
  const topIds = new Set(top.map((v) => v.id))
  const rest = list.filter((v) => !topIds.has(v.id))
  return [...top, ...rest.filter((v) => !isResident(v)), ...rest.filter(isResident)]
}

// Sends only what the cards and the search need, so the page stays light on phones.
function toCard(v) {
  const plain = (x) => (Array.isArray(x) ? x.join(' ') : String(x || ''))
  const description = plain(v.description).replace(/\*\*/g, '').replace(/\s+/g, ' ').trim()
  const label = plain(v.priceLabel).trim()
  const value = Number(v.priceValue) || 0
  const currency = plain(v.currency).trim() || 'USD'

  let price = label
  if (label && !/[a-z$]/i.test(label)) price = `From ${currency} ${label}`
  else if (!label && value > 1) price = `From ${currency} ${value.toLocaleString('en-US')}`

  return {
    slug: v.slug,
    title: plain(v.title).trim(),
    vendor: plain(v.vendor).trim(),
    category: plain(v.category).trim(),
    location: plain(v.location).trim(),
    text: description.slice(0, 150),
    price,
    season: plain(v.season).trim(),
    offPeak: plain(v.offPeakLabel).trim(),
    image: plain(v.image).trim(),
    verified: v.isVerified === true,
    resident: isResident(v),
    search: [v.keywords, plain(v.destinations).replace(/-/g, ' '), description.slice(150, 400)].map(plain).join(' '),
  }
}

export default async function SafariPage() {
  let listings = []
  try {
    listings = await getSafariListings()
  } catch (e) {
    console.error('Safari page listings:', e.message)
  }

  return (
    <>
      <AdSense />
      <SafariExplorer listings={listings} />
    </>
  )
}
