import { query } from '@/lib/db'
import { areaPhotoFor } from '@/lib/areaPhotos'

// Fallback static data used only if the database is unreachable.
// Kept empty by default since real vendor data lives in the `listings` table.
export const STATIC_DATABASE = []
export const STATIC_LOCAL_IDS = new Set()

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

// Maps a raw `listings` table row (snake_case) into the camelCase shape
// used across the app, plus a URL-friendly `slug` for detail pages
// (e.g. /safari/${slug}).
export function mapVendorRow(row) {
  const baseSlug = slugify(`${row.vendor || ''}-${row.title || ''}`) || row.id
  // Kameraz of Afrika listings carry a price flyer with the agent's phone number as their picture.
  // Everywhere on the site those listings show a matching area photo instead. The flyer stays in the database.
  const area = /kameraz/i.test(String(row.vendor || '')) ? areaPhotoFor(row.location, row.title) : null
  return {
    id: row.id,
    ownerId: row.owner_id,
    type: row.type,
    category: row.category,
    title: row.title,
    vendor: row.vendor,
    vendorOffice: row.vendor_office,
    location: row.location,
    mapLink: row.map_link,
    description: row.description,
    includes: row.includes,
    priceValue: row.price_value,
    currency: row.currency,
    priceLabel: row.price_label,
    offPeakValue: row.off_peak_value,
    offPeakLabel: row.off_peak_label,
    season: row.season,
    image: area ? area.img : row.image,
    imageIsArea: Boolean(area),
    areaLabel: area ? area.label : '',
    keywords: row.keywords,
    destinations: Array.isArray(row.destinations) ? row.destinations : [],
    commissionRate: row.commission_rate,
    isVerified: row.is_verified,
    priceStatus: row.price_status,
    createdAt: row.created_at,
    slug: `${baseSlug}-${String(row.id).slice(0, 8)}`
  }
}

// Fetches every vendor/listing from the database and maps it into the
// camelCase shape (with slug) used by /api/listings, /api/vendors, etc.
// The result is remembered for 5 minutes, so opening a page does not load
// the whole table again. Falls back to the static list if the query fails.
const LISTINGS_CACHE_MS = 5 * 60 * 1000
let listingsCache = null
let listingsCacheTime = 0
let listingsLoading = null

async function loadAllVendors() {
  const result = await query('SELECT * FROM listings ORDER BY created_at DESC')
  if (!result?.rows?.length) return null
  listingsCache = result.rows.map(mapVendorRow)
  listingsCacheTime = Date.now()
  return listingsCache
}

export async function getAllVendors() {
  if (listingsCache && Date.now() - listingsCacheTime < LISTINGS_CACHE_MS) {
    return [...listingsCache]
  }
  try {
    if (!listingsLoading) {
      listingsLoading = loadAllVendors().finally(() => {
        listingsLoading = null
      })
    }
    const fresh = await listingsLoading
    return [...(fresh || listingsCache || STATIC_DATABASE)]
  } catch (e) {
    console.error('getAllVendors error:', e)
    return [...(listingsCache || STATIC_DATABASE)]
  }
}

// Looks up a single vendor/listing by its slug (used by the individual
// vendor detail page at app/safari/[slug]/page.js). Returns null if not found.
export async function getVendorBySlug(slug) {
  const all = await getAllVendors()

  // 1) Normal case: the link matches exactly.
  const exact = all.find((v) => v.slug === slug)
  if (exact) return exact

  // 2) Old or edited links: use the id code at the end of the link.
  const code = String(slug || '').split('-').pop().toLowerCase()
  if (!/^[0-9a-f]{6,8}$/.test(code)) return null
  const matches = all.filter((v) => String(v.id).toLowerCase().startsWith(code))

  // Only open a listing if exactly one matches, never guess.
  return matches.length === 1 ? matches[0] : null
}

// Sorts listings into three levels, keeping the existing order inside each level:
// 1) OSARE Verified  2) Listed Partner (has a photo)  3) everything else
export function sortByLevel(items) {
  const level = (v) => {
    if (v.isVerified) return 0
    if (v.image && String(v.image).trim() !== '') return 1
    return 2
  }
  return [...items].sort((a, b) => level(a) - level(b))
}
