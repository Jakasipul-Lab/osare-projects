import { unstable_cache } from 'next/cache'
import { query } from '@/lib/db'
import { mapVendorRow } from '@/lib/vendorData'
import GuideOffersPicker from './GuideOffersPicker'

// Offers box for the travel guides. Shows published OSARE listings that fit the guide.
// The listings are read once per hour at most, so guides do not load the database on every visit.
// Prices in local currency (resident rates) are left out, because guide readers are international.

// Which words in a listing tell us the country.
const COUNTRY_WORDS = {
  Kenya:
    /\b(kenya|nairobi|mombasa|diani|malindi|watamu|kilifi|lamu|naivasha|nakuru|amboseli|tsavo|samburu|ma+sai mara|kisumu|nanyuki)\b/i,
  Tanzania:
    /\b(tanzania|arusha|moshi|kilimanjaro|serengeti|ngorongoro|zanzibar|nungwi|dar es salaam|tarangire|manyara|mount meru)\b/i,
  Uganda: /\b(uganda|kampala|entebbe|jinja|bwindi|kibale|murchison|queen elizabeth)\b/i,
  Rwanda: /\b(rwanda|kigali|musanze|akagera|nyungwe|lake kivu|gisenyi|rubavu)\b/i,
}

const LOCAL_MONEY = /\b(kes|ksh|kshs|tzs|tsh|ugx|ush)\b|resident/i

const getOffers = unstable_cache(
  async () => {
    const result = await query(
      `SELECT id, type, category, title, vendor, location, price_value, currency, price_label,
              image, destinations, is_verified
       FROM listings
       WHERE published = true AND type = 'safari'
       ORDER BY created_at DESC`
    )
    // An empty answer means the database did not reply. Do not remember that.
    if (!result?.rows?.length) throw new Error('No listings returned')
    return result.rows.map(mapVendorRow).map(toOffer).filter(Boolean)
  },
  ['guide-offers-v1'],
  { revalidate: 3600 }
)

function toOffer(v) {
  const title = String(v.title || '').trim()
  const vendor = String(v.vendor || '').trim()
  if (!title || !vendor) return null

  const label = String(v.priceLabel || '').trim()
  const currency = String(v.currency || '').trim().toUpperCase()
  const value = Number(v.priceValue) || 0
  const labelIsText = /[a-z$]/i.test(label)
  const amount = value > 1 ? value : labelIsText ? 0 : Number(label.replace(/,/g, '')) || 0

  if (LOCAL_MONEY.test(label)) return null
  if (amount > 1 && currency && currency !== 'USD') return null

  let price = ''
  if (labelIsText && /\d/.test(label)) price = label
  else if (amount > 1) price = `From USD ${amount.toLocaleString('en-US')}`

  return {
    slug: v.slug,
    title,
    vendor,
    price,
    image: v.image ? String(v.image).trim() : '',
    verified: v.isVerified === true,
    text: [title, vendor, v.location, (v.destinations || []).join(' ').replace(/-/g, ' ')]
      .filter(Boolean)
      .join(' | '),
  }
}

// Verified partners first, then offers with a price, then offers with a photo.
function rank(o) {
  return (o.verified ? 4 : 0) + (o.price ? 2 : 0) + (o.image ? 1 : 0)
}

export default async function GuideOffers({ country }) {
  const words = COUNTRY_WORDS[country]
  if (!words) return null

  let offers = []
  try {
    offers = (await getOffers()).filter((o) => words.test(o.text)).sort((a, b) => rank(b) - rank(a))
  } catch (e) {
    return null
  }
  if (!offers.length) return null

  return <GuideOffersPicker offers={offers} country={country} />
}
