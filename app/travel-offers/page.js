import { unstable_cache } from 'next/cache'
import Link from 'next/link'
import { query } from '@/lib/db'
import { mapVendorRow, sortByLevel } from '@/lib/vendorData'
import { buildMetadata } from '@/lib/seo'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'
import { OfferCard } from '@/components/SafariExplorer'

export const metadata = buildMetadata({
  title: 'East Africa Travel Offers: Beach, Safari & Kilimanjaro | OSARE',
  description:
    'East Africa travel offers on one page: Kenya coast and festive hotel packages, safaris, Kilimanjaro climbs and tours. Compare photos and prices and send a free enquiry.',
  path: '/travel-offers',
})

const photo = (id, width) => `https://images.unsplash.com/${id}?q=75&w=${width}&auto=format&fit=crop`

// The rolling banner. The first photo is what most visitors see, so keep the strongest one first.
const SLIDES = [
  { src: photo('photo-1667935837291-1dc178866251', 1800), alt: 'Clear blue water at Kongo River Beach in Diani, Kenya', caption: 'Diani Beach, Kenya' },
  { src: photo('photo-1633161112703-70b4751e9a97', 1800), alt: 'A sailboat on the ocean at Diani Beach, Kenya', caption: 'Sailing off Diani' },
  { src: photo('photo-1592670130129-4388cdb9d76e', 1800), alt: 'Elephants in Amboseli with Mount Kilimanjaro behind them', caption: 'Amboseli and Kilimanjaro' },
  { src: photo('photo-1691161510065-298039a5b51b', 1800), alt: 'Sunrise over Diani Beach with palm trees', caption: 'Sunrise at Diani Beach' },
  { src: photo('photo-1554990772-0bea55d510d5', 1800), alt: 'A pride of lions in the Maasai Mara', caption: 'Lions of the Maasai Mara' },
]

// The listings are read from the database at most every 10 minutes, not on every visit.
const getOffers = unstable_cache(
  async () => {
    const result = await query(
      `SELECT id, type, category, title, vendor, location, description, price_value, currency,
              price_label, off_peak_label, season, image, is_verified
       FROM listings
       WHERE type = 'safari' AND published IS DISTINCT FROM false
       ORDER BY created_at DESC`
    )
    // An empty answer means the database did not reply. Do not remember that.
    if (!result?.rows?.length) throw new Error('No listings returned')
    return sortByLevel(result.rows.map(mapVendorRow)).map(toCard)
  },
  ['travel-offers-v1'],
  { revalidate: 600 }
)

const isResident = (v) => /resident rate/i.test(`${v.description || ''} ${v.priceLabel || ''}`)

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
  }
}

// The Kameraz of Afrika offers, sorted by place.
const PLACES = [
  ['Diani Beach', /diani|ukunda|galu/i],
  ['Mombasa', /mombasa|nyali|bamburi|shanzu|mtwapa|kikambala/i],
  ['Watamu, Malindi and Kilifi', /watamu|malindi|kilifi|vipingo/i],
  ['Lamu', /lamu/i],
  ['Safari parks and lodges', /amboseli|tsavo|ma+sai mara|\bmara\b|naivasha|nakuru|samburu|kenya|nanyuki|laikipia/i],
]

function buildGroups(offers) {
  const partner = offers.filter((o) => /kameraz/i.test(o.vendor))
  const others = offers.filter((o) => !/kameraz/i.test(o.vendor))

  // Each offer goes into the first place that fits. The title counts first, then the location.
  const places = new Map([...PLACES.map(([name]) => [name, []]), ['More places', []]])
  for (const o of partner) {
    const hit = PLACES.find(([, words]) => words.test(o.title)) || PLACES.find(([, words]) => words.test(o.location))
    places.get(hit ? hit[0] : 'More places').push(o)
  }

  const kinds = new Map()
  for (const o of others) {
    const name = o.category || 'More offers'
    if (!kinds.has(name)) kinds.set(name, [])
    kinds.get(name).push(o)
  }
  // Kinds with only one or two offers go together at the end.
  const big = [...kinds.entries()].filter(([name, list]) => list.length > 2 && name !== 'More offers')
  const small = [...kinds.entries()].filter(([name, list]) => list.length <= 2 || name === 'More offers')
  big.sort((a, b) => b[1].length - a[1].length)
  const rest = small.flatMap(([, list]) => list)

  const group = (prefix) => ([name, list]) => ({
    id: `${prefix}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name,
    list,
  })
  return {
    festive: [...places.entries()].filter(([, list]) => list.length).map(group('place')),
    more: [...big, ...(rest.length ? [['More offers', rest]] : [])].map(group('kind')),
  }
}

export default async function TravelOffersPage() {
  let offers = []
  try {
    offers = await getOffers()
  } catch (e) {
    console.error('Offers page listings:', e.message)
  }
  const { festive, more } = buildGroups(offers)

  // The best offer of each verified partner, for the first strip.
  const seen = new Set()
  const top = offers.filter((o) => {
    if (!o.verified || o.resident || seen.has(o.vendor)) return false
    seen.add(o.vendor)
    return true
  })

  return (
    <div className="bg-white text-gray-900">
      {/* ROLLING BANNER */}
      <HeroSlider slides={SLIDES} className="min-h-[75vh]">
        <div className="mx-auto w-full max-w-7xl px-6 pb-6 pt-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">Beach · Safari · Mountains</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            East Africa Travel Offers
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">
            {offers.length ? `${offers.length} offers` : 'Offers'} from hotels, lodges and safari operators. Tap one to
            see the details and send a free enquiry.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-white">
            <span>✓ Free to ask</span>
            <span>✓ No payment on OSARE</span>
            <span>✓ Local operators</span>
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {festive.length ? (
              <a href="#festive" className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 shadow-lg hover:bg-amber-300">
                Festive and coast offers
              </a>
            ) : null}
            {more.length ? (
              <a href="#more" className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-center font-semibold text-white backdrop-blur hover:bg-white/20">
                Safaris, climbs and tours
              </a>
            ) : null}
          </div>
        </div>
      </HeroSlider>

      {offers.length === 0 ? (
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <p className="text-lg font-bold">The offers are loading slowly right now.</p>
          <p className="mt-2 text-gray-600">Please refresh the page in a few minutes, or tell us what you are looking for.</p>
          <Link href="/request-a-trip" className="mt-5 inline-block rounded-xl bg-[#f97316] px-6 py-3 font-bold text-white">
            Request a trip
          </Link>
        </div>
      ) : null}

      {/* VERIFIED PARTNERS FIRST */}
      {top.length ? (
        <section id="top" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-14 sm:px-6">
          <h2 className="text-2xl font-extrabold text-green-950 sm:text-4xl">Top offers from verified partners</h2>
          <p className="mt-3 max-w-3xl leading-7 text-gray-600">
            These operators confirmed their details with us.{' '}
            <Link href="/verified" className="font-semibold text-blue-800 underline">
              What does this mean?
            </Link>
          </p>
          <div className="mt-6">
            <SwipeStrip label="Top offers from verified partners">
              {top.map((o) => (
                <OfferCard key={o.slug} item={o} />
              ))}
            </SwipeStrip>
          </div>
        </section>
      ) : null}

      {/* KAMERAZ OF AFRIKA */}
      {festive.length ? (
        <OfferSection
          id="festive"
          title="Festive season and coast offers"
          text="From Kameraz of Afrika, December to the end of February. Dates differ per hotel, so check the offer. Prices marked “Resident rate” are in KES for East Africa residents."
          groups={festive}
        />
      ) : null}

      {/* HELP IN THE MIDDLE OF THE PAGE */}
      {offers.length ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#1e3a8a] p-8 text-center text-white md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-extrabold">Too many to choose from?</h2>
              <p className="mt-2 text-blue-100">Tell us what you want and we put you in touch with the right operator. It is free.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/request-a-trip" className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300">
                Request a trip
              </Link>
              <a
                href={`https://wa.me/254758378729?text=${encodeURIComponent('Hello OSARE, I am looking at your travel offers and would like some help.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#25d366] px-6 py-3 text-center font-bold text-white hover:bg-[#1ebe5b]"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {/* EVERYTHING ELSE */}
      {more.length ? (
        <OfferSection
          id="more"
          title="Safaris, climbs, hotels and tours"
          text="All other operators on OSARE. Verified partners come first in each group."
          groups={more}
        />
      ) : null}

      {/* FOR BUSINESSES */}
      <section className="bg-green-950 text-white">
        <div className="mx-auto max-w-4xl px-6 py-14 text-center">
          <h2 className="text-3xl font-extrabold">Do you own a hotel or safari company?</h2>
          <p className="mt-3 text-lg text-green-50">Show your offer here. Listing is free, with no monthly fee.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/list-your-business" className="rounded-xl bg-amber-400 px-7 py-3 font-bold text-green-950 hover:bg-amber-300">
              List your business
            </Link>
            <a
              href={`https://wa.me/254758378729?text=${encodeURIComponent('Hello OSARE, I would like to advertise my business on your site.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#25d366] px-7 py-3 font-bold text-white hover:bg-[#1ebe5b]"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function OfferSection({ id, title, text, groups }) {
  return (
    <section id={id} className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-14 sm:px-6">
      <h2 className="text-2xl font-extrabold text-green-950 sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-gray-600">{text}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {groups.map((g) => (
          <a
            key={g.id}
            href={`#${g.id}`}
            className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
          >
            {g.name} ({g.list.length})
          </a>
        ))}
      </div>

      {groups.map((g) => (
        <div key={g.id} id={g.id} className="scroll-mt-20 pb-12 pt-10">
          <h3 className="text-xl font-bold text-green-950 sm:text-2xl">{g.name}</h3>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {g.list.map((o) => (
              <OfferCard key={o.slug} item={o} compact />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
