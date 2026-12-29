import Link from 'next/link'
import { getAllVendors } from '@/lib/vendorData'
import { buildMetadata } from '@/lib/seo'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Maasai Mara Safari Operators: Compare Companies & Prices | OSARE',
  description:
    'Maasai Mara safari operators in one list: see each company, how many safaris it offers and the price from, then send a free enquiry on WhatsApp. Compare Mara packages from Nairobi.',
  path: '/maasai-mara-safari-operators',
})

// Free photos (Unsplash License), all of the Maasai Mara and the Mara River.
const photo = (id, width) => `https://images.unsplash.com/${id}?q=75&w=${width}&auto=format&fit=crop`

// The rolling banner. The first photo is what most visitors see, so keep the strongest one first.
const SLIDES = [
  { id: 'photo-1554990772-0bea55d510d5', alt: 'A pride of lions in the Maasai Mara', caption: 'Lions of the Mara' },
  { id: 'photo-1518459384564-ecfd8e80721f', alt: 'A large herd of wildebeest running across the Maasai Mara plains', caption: 'The Great Migration' },
  { id: 'photo-1519659528534-7fd733a832a0', alt: 'A hot air balloon over a herd of zebras in the Maasai Mara', caption: 'Balloon safari at sunrise' },
  { id: 'photo-1618123305218-c1fa44178634', alt: 'A cheetah walking through brown grass in the Maasai Mara', caption: 'A cheetah on the move' },
  { id: 'photo-1650936374671-6d6f95c0bbb7', alt: 'A group of elephants in front of a sunset in the Maasai Mara', caption: 'Elephants at sunset' },
]

// The photo slide at the bottom starts with the banner photos, then these, then the photos of the safaris.
const MORE_PHOTOS = [
  { id: 'photo-1564101160531-4838e8a5f4e7', alt: 'Wildebeest crossing the Mara River on the Serengeti side', caption: 'Mara River crossing, Serengeti side' },
  { id: 'photo-1786708949981-2916772e8a59', alt: 'A leopard resting on a tree branch in the Maasai Mara', caption: 'A leopard resting in a tree' },
  { id: 'photo-1535940360221-641a69c43bac', alt: 'Acacia trees on a golden savannah in the Maasai Mara', caption: 'Golden savannah' },
  { id: 'photo-1518709594023-6eab9bab7b23', alt: 'A herd of zebras in the grass of the Maasai Mara', caption: 'Zebras in the grass' },
  { id: 'photo-1582552848181-e14dfec85f7f', alt: 'An African buffalo in the Maasai Mara', caption: 'African buffalo' },
  { id: 'photo-1610982330184-b26f7ea46541', alt: 'Maasai people in the Maasai Mara, Kenya', caption: 'Maasai culture' },
  { id: 'photo-1517846875602-2371528547d4', alt: 'Two hot air balloons over the Maasai Mara in the early morning', caption: 'Balloons in the early morning' },
  { id: 'photo-1620693776767-e929c5724b49', alt: 'Silhouette of a giraffe in the Maasai Mara with a low sun', caption: 'A giraffe against the low sun' },
  { id: 'photo-1599921777960-ac7c40d1bc60', alt: 'An acacia tree silhouetted at sunset in the Maasai Mara', caption: 'Sunset in the Mara' },
]

// KES prices for East Africa residents.
const isResident = (v) => /resident rate/i.test(`${v.description || ''} ${v.priceLabel || ''}`)

function priceText(item) {
  const raw = String(item.priceLabel || '').trim()
  if (/[a-z]/i.test(raw)) return raw
  const n = priceNumber(item)
  return n > 0 ? `From ${item.currency || 'USD'} ${n.toLocaleString('en-US')} per person` : 'Request a quote'
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

function priceNumber(item) {
  const raw = String(item.priceLabel || '').replace(/,/g, '')
  const fromLabel = /[a-z]/i.test(raw) ? 0 : Number(raw)
  const n = fromLabel || Number(item.priceValue) || 0
  return n > 1 ? n : 0
}

function isMaraItem(v) {
  if (v.type !== 'safari' || !v.slug) return false
  if (/kilimanjaro/i.test(String(v.category || ''))) return false
  const dest = Array.isArray(v.destinations) ? v.destinations.join(' ') : ''
  const text = `${v.title || ''} ${v.location || ''} ${dest}`
  return /\bmaasai mara\b|\bmasai mara\b|\bthe mara\b|\bmara (?:safari|conservancy|triangle|north)\b/i.test(text)
}

export default async function MaraOperatorsPage() {
  let items = []
  try {
    const all = await getAllVendors()
    items = all.filter(isMaraItem)
  } catch (e) {
    items = []
  }

  const byVendor = new Map()
  for (const it of items) {
    const name = String(it.vendor || '').trim()
    if (!name) continue
    if (!byVendor.has(name)) byVendor.set(name, [])
    byVendor.get(name).push(it)
  }

  const companies = [...byVendor.entries()]
    .map(([name, list]) => {
      const prices = list.map(priceNumber).filter((n) => n > 0)
      const cheapest = prices.length ? Math.min(...prices) : 0
      const currency = (list.find((l) => priceNumber(l) === cheapest) || list[0]).currency || 'USD'
      return {
        name,
        list,
        cheapest,
        currency,
        verified: list.some((l) => l.isVerified),
        image: (list.find((l) => l.image) || {}).image || null,
        first: list[0],
        places: [...new Set(list.map((l) => String(l.location || '').split(',')[0].trim()).filter(Boolean))].slice(0, 2),
      }
    })
    .sort((a, b) => {
      if (a.verified !== b.verified) return a.verified ? -1 : 1
      return b.list.length - a.list.length
    })

  // Every safari for the strip under the banner: verified partners first, then safaris with a photo, resident rates last.
  const rank = (v) => (isResident(v) ? -4 : 0) + (v.isVerified ? 2 : 0) + (v.image ? 1 : 0)
  const safaris = [...items].sort((a, b) => rank(b) - rank(a))

  // All photos for the slide at the bottom, each one only once.
  const seen = new Set()
  const gallery = [
    ...[...SLIDES, ...MORE_PHOTOS].map((p) => ({ src: photo(p.id, 900), alt: p.alt, caption: p.caption })),
    ...safaris
      .filter((v) => v.image)
      .map((v) => ({ src: v.image, alt: v.title, caption: `${v.vendor}: ${v.title}`, href: `/safari/${v.slug}` })),
  ].filter((p) => {
    const key = p.src.split('?')[0]
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  const waHelp = `https://wa.me/254758378729?text=${encodeURIComponent(
    'Hello, I would like help choosing a Maasai Mara safari.'
  )}`

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Maasai Mara safari operators on OSARE',
    itemListElement: companies.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      url: `https://www.easafariroutes.com/safari/${c.first.slug}`,
    })),
  }

  return (
    <div className="bg-white">
      {companies.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ) : null}

      {/* ROLLING BANNER */}
      <HeroSlider
        className="min-h-[85vh]"
        slides={SLIDES.map((p) => ({ src: photo(p.id, 1800), alt: p.alt, caption: p.caption }))}
      >
        <div className="mx-auto w-full max-w-7xl px-6 pb-6 pt-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">Kenya · Lions, migration and golden plains</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            Maasai Mara Safari Operators
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">
            Compare the operators who take you to the Mara, see their safaris and prices, and send a free enquiry.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#safaris" className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 shadow-lg hover:bg-amber-300">
              See all safaris
            </a>
            <a href="#operators" className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-center font-semibold text-white backdrop-blur hover:bg-white/20">
              Compare operators
            </a>
          </div>
        </div>
      </HeroSlider>

      {/* ALL SAFARIS, EACH WITH ITS PHOTO */}
      {safaris.length > 0 ? (
        <section id="safaris" className="mx-auto max-w-7xl scroll-mt-20 px-6 pt-12">
          <h2 className="text-2xl font-bold text-green-950 sm:text-3xl">All Maasai Mara safaris</h2>
          <p className="mt-2 text-gray-600">Slide to see all {safaris.length} safaris. Tap one for the details.</p>
          <div className="mt-6">
            <SwipeStrip label="All Maasai Mara safaris">
              {safaris.map((v) => (
                <Link
                  key={v.id}
                  href={`/safari/${v.slug}`}
                  className="group flex w-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl"
                >
                  <span className="relative block h-60 overflow-hidden bg-[#1e3a8a]">
                    {v.image ? (
                      <img
                        src={v.image}
                        alt={v.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center p-6 text-center text-xl font-bold text-white">
                        {v.vendor}
                      </span>
                    )}
                    {v.isVerified ? (
                      <span className="absolute bottom-3 left-3 rounded-full bg-[#1e3a8a] px-3 py-1 text-xs font-bold text-white shadow ring-1 ring-white/40">
                        ✓ OSARE Verified
                      </span>
                    ) : null}
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-bold leading-snug text-gray-900">{v.title}</span>
                    <span className="mt-1 text-sm font-semibold text-[#1e3a8a]">By {v.vendor}</span>
                    <span className="mt-auto pt-4 text-lg font-extrabold leading-snug text-emerald-700">{priceText(v)}</span>
                    {isResident(v) ? (
                      <span className="mt-1 w-fit rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">Resident rate</span>
                    ) : null}
                    <span className="mt-3 block rounded-xl bg-[#f97316] px-4 py-2 text-center text-sm font-bold text-white">
                      View and enquire
                    </span>
                  </span>
                </Link>
              ))}
            </SwipeStrip>
          </div>
        </section>
      ) : null}

      <div id="operators" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-14">
      <h2 className="text-2xl font-bold text-green-950 sm:text-3xl">Compare the operators</h2>
      <p className="mt-3 max-w-3xl text-slate-600">
        These are the Maasai Mara safari operators listed on OSARE. Each one shows how many safaris it offers and the
        lowest price it advertises. Open an operator to see its packages, then send a free enquiry. OSARE is a directory:
        the company confirms the final price, dates and what is included.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={waHelp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-[#25d366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1ebe5b]"
        >
          Not sure which safari? Ask us on WhatsApp
        </a>
        <Link href="/safari" className="text-sm font-semibold text-[#1e3a8a] underline">
          Or browse all safari listings
        </Link>
      </div>

      {companies.length === 0 ? (
        <p className="mt-10 text-slate-600">
          Our Maasai Mara operators are loading. Please refresh the page, or browse all listings on the{' '}
          <Link href="/safari" className="font-semibold text-[#1e3a8a] underline">
            Safari and Tourism page
          </Link>
          .
        </p>
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((c) => (
            <div key={c.name} className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              {c.image ? (
                <img
                  src={c.image}
                  alt={`${c.name} Maasai Mara safaris`}
                  loading="lazy"
                  className="h-56 w-full rounded-lg object-cover"
                />
              ) : (
                <div className="flex h-56 w-full items-center justify-center rounded-lg bg-[#1e3a8a] p-4 text-center text-xl font-bold text-white">
                  {c.name}
                </div>
              )}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{c.name}</h3>
                  <p className="text-sm text-slate-500">
                    {c.list.length} {c.list.length === 1 ? 'safari' : 'safaris'} listed
                    {c.places.length ? ` · ${c.places.join(', ')}` : ''}
                  </p>
                </div>
                {c.verified ? (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    OSARE Verified
                  </span>
                ) : null}
              </div>
              <p className="text-lg font-bold text-[#1e3a8a]">
                {c.cheapest > 0 ? `From ${c.currency} ${c.cheapest.toLocaleString('en-US')} per person` : 'Request a quote'}
              </p>
              <Link
                href={`/safari/${c.first.slug}`}
                className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#f97316] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ea580c]"
              >
                View safaris and enquire
              </Link>
              {c.list.length > 1 ? (
                <Link
                  href={`/vendors/${slugify(c.name)}`}
                  className="text-center text-sm font-semibold text-[#1e3a8a] underline"
                >
                  See all {c.list.length} offers from {c.name}
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      )}

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-slate-900">How to choose a Maasai Mara safari</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
          <li>Check whether park fees are included. Many Mara prices exclude them, and they are charged per person per day.</li>
          <li>Ask if the price is for non-residents or residents. East African residents usually pay lower rates.</li>
          <li>Compare the number of days and the vehicle: a private 4x4 costs more than a shared or joining group.</li>
          <li>Ask where you stay: inside the reserve, in a conservancy or outside the gate changes both price and game viewing.</li>
          <li>The Great Migration usually reaches the Mara between July and October, so book early for those months.</li>
        </ul>
        <p className="mt-6 text-slate-600">
          Read the{' '}
          <Link href="/guides/maasai-mara" className="font-semibold text-[#1e3a8a] underline">
            Maasai Mara guide
          </Link>
          {' '}or the{' '}
          <Link href="/guides/kenya" className="font-semibold text-[#1e3a8a] underline">
            Kenya travel guide
          </Link>
          {' '}before you choose.
        </p>
      </section>
      </div>

      {/* ALL PHOTOS */}
      <section className="bg-green-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h2 className="text-2xl font-extrabold sm:text-3xl">The Maasai Mara in pictures</h2>
          <p className="mt-2 text-green-100">Slide through all the photos.</p>
          <div className="mt-6">
            <SwipeStrip label="Maasai Mara photos">
              {gallery.map((p) => {
                const card = (
                  <figure className="relative h-80 w-full overflow-hidden rounded-3xl bg-green-900 sm:h-96">
                    <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-5 pb-4 pt-14 text-sm font-bold">
                      {p.caption}
                      {p.href ? ' →' : ''}
                    </figcaption>
                  </figure>
                )
                return p.href ? (
                  <Link key={p.src} href={p.href} className="block w-full">
                    {card}
                  </Link>
                ) : (
                  <div key={p.src} className="w-full">
                    {card}
                  </div>
                )
              })}
            </SwipeStrip>
          </div>
        </div>
      </section>
    </div>
  )
}
