import Link from 'next/link'
import { AdSense } from '@/components/AdSense'
import LocationMap from '@/components/LocationMap'
import EnquireButton from '@/components/EnquireButton'
import { getIndependentReviews } from '@/lib/independentReviews'

// Page layout for hotels, resorts and spas.
// Sections: Deals, About, Location, Reviews. It only uses the data a listing already has.
// The enquiry box is the same one every listing uses, so OSARE codes are created as before.

const clean = (t) => String(t || '').replace(/\*\*/g, '').trim()

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 }

// Finds the last date after the word "valid" in the offer text. Returns { label, ended } or null.
function offerEnd(...texts) {
  const text = texts.filter(Boolean).join(' ')
  const v = text.search(/valid/i)
  if (v < 0) return null
  const re = /(\d{1,2})(?:st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?,?\s+(\d{4})/gi
  let last = null
  let m
  const tail = text.slice(v)
  while ((m = re.exec(tail))) last = m
  if (!last) return null
  const day = Number(last[1])
  const month = MONTHS[last[2].toLowerCase()]
  const year = Number(last[3])
  const endOfDay = Date.UTC(year, month, day, 23, 59, 59)
  const label = `${day} ${MONTH_NAMES[month]} ${year}`
  return { label, ended: endOfDay < Date.now() }
}

export default function HotelListing({ item, vendorSlug, vendorOffers, moreOffers, jsonLd }) {
  const place = String(item.location || '').split(',')[0].trim()
  const reviews = getIndependentReviews(item.vendor)
  const paragraphs = clean(item.description).split(/\n+/).filter(Boolean)
  const includes = Array.isArray(item.includes) ? item.includes.filter(Boolean) : []
  const end = offerEnd(item.priceLabel, item.season)
  const ended = Boolean(end && end.ended)

  const label = String(item.priceLabel || '')
  const cut = label.indexOf(' for ')
  const priceMain = cut > 0 && cut < 30 ? label.slice(0, cut) : label
  const priceNote = cut > 0 && cut < 30 ? label.slice(cut + 1) : ''

  const mapsHref =
    item.mapLink && /^https?:\/\//i.test(item.mapLink)
      ? item.mapLink
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.vendor || ''} ${item.location || ''}`.trim())}`
  const googleReviews = `https://www.google.com/search?q=${encodeURIComponent(`${item.vendor || ''} ${place} reviews`.trim())}`
  const tripAdvisor = `https://www.tripadvisor.com/Search?q=${encodeURIComponent(item.vendor || '')}`

  const nav = [
    ['deals', 'Deals'],
    ['about', 'About'],
    ['location', 'Location'],
    ['reviews', 'Reviews'],
  ]

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <AdSense />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href="/safari" className="text-sm text-slate-500 hover:text-slate-700">
        ← Back to Safari &amp; Tourism
      </Link>

      {/* Photo and title */}
      <div className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#1e3a8a] to-[#0f766e] shadow-lg">
        {item.image ? (
          <div className="relative flex items-center justify-center overflow-hidden bg-slate-900">
            {/* Blurred copy fills the sides, the sharp picture is always shown in full (photos and price flyers alike) */}
            <img
              src={item.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
            />
            <img
              src={item.image}
              alt={item.title}
              className="relative z-10 mx-auto block h-auto max-h-[34rem] w-auto max-w-full object-contain"
            />
          </div>
        ) : (
          <div className="h-40 sm:h-56" />
        )}
        <div className="bg-gradient-to-r from-[#1e3a8a] to-[#0f766e] p-5 text-white sm:p-8">
          <span className="inline-block rounded-full bg-[#f97316] px-3 py-1 text-xs font-bold">Hotel &amp; Resort</span>
          <h1 className="mt-2 text-2xl font-extrabold leading-tight sm:text-4xl">{item.title}</h1>
          {item.location ? <p className="mt-1 text-sm text-white/90 sm:text-base">📍 {item.location}</p> : null}
        </div>
      </div>

      {/* Vendor line */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <p className="text-base font-semibold text-[#1e3a8a]">
          By {item.vendor}
          {vendorOffers > 1 ? (
            <>
              {' '}·{' '}
              <Link href={`/vendors/${vendorSlug}`} className="text-sm underline hover:text-blue-950">
                All {vendorOffers} offers
              </Link>
            </>
          ) : null}
        </p>
        {item.isVerified ? (
          <p className="font-semibold text-blue-800">
            ✓ OSARE Verified ·{' '}
            <Link href="/verified" className="underline hover:text-blue-950">What does this mean?</Link>
          </p>
        ) : null}
        {reviews ? (
          <p className="text-slate-700">
            ★ {reviews.rating} out of 5 ({reviews.count} reviews on {reviews.site})
          </p>
        ) : null}
      </div>

      {/* Section links */}
      <nav aria-label="Sections" className="mt-5 flex flex-wrap gap-2">
        {nav.map(([id, text]) => (
          <a
            key={id}
            href={`#${id}`}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
          >
            {text}
          </a>
        ))}
      </nav>

      {/* Deals */}
      <section id="deals" className="mt-8 scroll-mt-24 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold text-slate-900">Deals</h2>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            {ended ? (
              <p className="mb-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
                This festive offer ended on {end.label}
              </p>
            ) : null}
            {priceMain ? (
              <p className={ended ? 'text-3xl font-extrabold text-slate-400 line-through' : 'text-4xl font-extrabold text-emerald-600'}>
                {priceMain}
              </p>
            ) : null}
            {priceNote ? <p className="mt-1 text-sm font-medium text-slate-600">{priceNote}</p> : null}
            {item.offPeakLabel ? (
              <p className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200">
                Off-peak: {item.offPeakLabel}
              </p>
            ) : null}
            {item.season ? <p className="mt-2 text-sm text-slate-600">{item.season}</p> : null}
          </div>
          <a
            href="#enquire"
            className="rounded-full bg-[#1e3a8a] px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
          >
            {ended ? 'Ask for current rates ↓' : 'Request this stay ↓'}
          </a>
        </div>

        {includes.length ? (
          <div className="mt-5">
            <p className="text-sm font-semibold text-slate-800">Included</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {includes.map((inc, i) => (
                <span key={i} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                  ✓ {inc}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <p className="mt-5 text-sm font-semibold text-emerald-900">
          {ended
            ? `Send a free request and ${item.vendor} will confirm today's rate and dates. No payment now.`
            : `Free request, no payment now. ${item.vendor} confirms the price and dates.`}
        </p>
        <div id="enquire" className="mt-4 scroll-mt-24">
          <EnquireButton listingId={item.id} />
        </div>
      </section>

      {/* About */}
      <section id="about" className="mt-8 scroll-mt-24">
        <h2 className="text-2xl font-extrabold text-slate-900">About this stay</h2>
        {paragraphs.length ? (
          <div className="mt-3 space-y-3 leading-relaxed text-slate-700">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-slate-600">Send a free request and {item.vendor} will tell you about rooms, meals and what is nearby.</p>
        )}
      </section>

      {/* Location */}
      <section id="location" className="mt-8 scroll-mt-24">
        <h2 className="text-2xl font-extrabold text-slate-900">Location</h2>
        <p className="mt-2 text-slate-700">📍 {item.location}</p>
        <LocationMap location={item.location} height={320} />
        <p className="mt-2 text-sm">
          <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1e3a8a] underline">
            Open in Google Maps
          </a>
        </p>
      </section>

      {/* Reviews */}
      <section id="reviews" className="mt-8 scroll-mt-24">
        <h2 className="text-2xl font-extrabold text-slate-900">Reviews</h2>
        {reviews ? (
          <p className="mt-3 text-slate-700">
            ★ <strong>{reviews.rating} out of 5</strong> from {reviews.count} reviews on{' '}
            <a href={reviews.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1e3a8a] underline">
              {reviews.site}
            </a>{' '}
            <span className="text-slate-500">(checked {reviews.checked})</span>
          </p>
        ) : null}
        <p className="mt-3 text-slate-700">
          See what other travellers say about {item.vendor} on independent sites:
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a
            href={googleReviews}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#1e3a8a]"
          >
            Reviews on Google
          </a>
          <a
            href={tripAdvisor}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#1e3a8a]"
          >
            Reviews on Tripadvisor
          </a>
        </div>
      </section>

      {/* More from this vendor */}
      {moreOffers.length > 0 ? (
        <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-lg font-bold text-slate-900">More from {item.vendor}</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {moreOffers.map((v) => (
              <li key={v.id}>
                <Link
                  href={`/safari/${v.slug}`}
                  className="block rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-[#1e3a8a] hover:bg-blue-50"
                >
                  {v.title}
                  {v.priceLabel ? <span className="mt-0.5 block text-xs font-medium text-emerald-700">{v.priceLabel}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
          {vendorOffers > moreOffers.length + 1 ? (
            <p className="mt-3 text-sm">
              <Link href={`/vendors/${vendorSlug}`} className="font-semibold text-[#1e3a8a] underline hover:text-blue-950">
                See all {vendorOffers} offers from {item.vendor}
              </Link>
            </p>
          ) : null}
        </section>
      ) : null}
    </div>
  )
}
