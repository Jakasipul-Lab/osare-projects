import Link from 'next/link'
import { getAllVendors } from '@/lib/vendorData'
import { buildMetadata } from '@/lib/seo'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Kilimanjaro Climbing Companies: Compare Operators & Prices | OSARE',
  description:
    'Kilimanjaro climbing companies in one list: see each operator, how many climbs they offer and the price from, then send a free enquiry on WhatsApp. Machame, Lemosho, Marangu and more.',
  path: '/kilimanjaro-climbing-companies',
})

// Free photos (Unsplash License), all of Kilimanjaro.
const photo = (id, width) => `https://images.unsplash.com/${id}?q=75&w=${width}&auto=format&fit=crop`
// OSARE's own photo storage.
const own = (name) => `https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/${name}`

// The rolling banner. The first photo is what most visitors see, so keep the strongest one first.
const SLIDES = [
  { id: 'photo-1489392191049-fc10c97e64b6', alt: 'The snow-capped peak of Mount Kilimanjaro above the clouds', caption: 'Kilimanjaro above the clouds' },
  { id: 'photo-1621414050345-53db43f7e7ab', alt: 'Climbers on snow during the final ascent to Uhuru Peak, Kilimanjaro', caption: 'Final ascent to Uhuru Peak' },
  { id: 'photo-1654025457990-2ac9b07a80d2', alt: 'A tent on Kilimanjaro under a night sky full of stars', caption: 'A night under the stars' },
  { id: 'photo-1588445599591-efe468e9c3ce', alt: 'A tent below the peak of Mount Kilimanjaro', caption: 'Camp below the peak' },
  { id: 'photo-1609198092458-38a293c7ac4b', alt: 'A climber on Kilimanjaro at sunrise', caption: 'Sunrise on the mountain' },
]

// The photo slide at the bottom starts with the banner photos, then these, then the photos of the climbs.
const MORE_PHOTOS = [
  { src: photo('photo-1621414050946-1b936a78491f', 900), alt: 'People hiking on Kilimanjaro', caption: 'Climbers on the way up' },
  { src: own('15-tents-sunrise.jpg'), alt: 'Tents at sunrise above the clouds on Kilimanjaro', caption: 'Tents above the clouds' },
  { src: own('20-trekking-line.jpg'), alt: 'A line of trekkers on the Kilimanjaro trail', caption: 'On the trail together' },
  { src: photo('photo-1635865897833-38bc0f8aee44', 900), alt: 'A dirt path through the bushes towards Kilimanjaro on the Rongai route', caption: 'Rongai route' },
  { src: own('14-hiker-red-backpack.jpg'), alt: 'A hiker with a red backpack on Kilimanjaro', caption: 'Step by step' },
  { src: own('18-hiker-woman-kili.jpg'), alt: 'A hiker on the trail with Kilimanjaro behind', caption: 'Kilimanjaro in view' },
  { src: own('12-horombo-hut-bikes.jpg'), alt: 'Mountain bikes at Horombo Hut on Kilimanjaro', caption: 'By bike at Horombo Hut' },
  { src: photo('photo-1535075303792-2c5c8d2aa7f7', 900), alt: 'Mount Kilimanjaro above the clouds, seen from a plane', caption: 'Seen from the plane' },
  { src: own('08-bikes-lifted-kili.jpg'), alt: 'Riders lifting their mountain bikes on Kilimanjaro', caption: 'Kilimanjaro by mountain bike' },
  { src: own('16-summit-sign-couple.jpg'), alt: 'Climbers at the Uhuru Peak sign on Kilimanjaro', caption: 'Uhuru Peak, 5,895 m' },
]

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

function isKilimanjaroItem(v) {
  if (v.type !== 'safari' || !v.slug) return false
  if (/kilimanjaro/i.test(String(v.category || ''))) return true
  return /\bmount meru\b/i.test(String(v.title || ''))
}

export default async function KilimanjaroCompaniesPage() {
  let items = []
  try {
    const all = await getAllVendors()
    items = all.filter(isKilimanjaroItem)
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

  // Every climb for the strip under the banner: verified partners first, then climbs with a photo.
  const rank = (v) => (v.isVerified ? 2 : 0) + (v.image ? 1 : 0)
  const climbs = [...items].sort((a, b) => rank(b) - rank(a))

  // All photos for the slide at the bottom, each one only once.
  const seen = new Set()
  const gallery = [
    ...SLIDES.map((p) => ({ src: photo(p.id, 900), alt: p.alt, caption: p.caption })),
    ...MORE_PHOTOS,
    ...climbs
      .filter((v) => v.image)
      .map((v) => ({ src: v.image, alt: v.title, caption: `${v.vendor}: ${v.title}`, href: `/safari/${v.slug}` })),
  ].filter((p) => {
    const key = p.src.split('?')[0]
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  const waHelp = `https://wa.me/254758378729?text=${encodeURIComponent(
    'Hello, I would like help choosing a Kilimanjaro climbing company.'
  )}`

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Kilimanjaro climbing companies on OSARE',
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
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">The roof of Africa · 5,895 m</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            Kilimanjaro Climbing Companies
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">
            Compare the companies that take you to the top, see their climbs and prices, and send a free enquiry.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#climbs" className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 shadow-lg hover:bg-amber-300">
              See all climbs
            </a>
            <a href="#companies" className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-center font-semibold text-white backdrop-blur hover:bg-white/20">
              Compare companies
            </a>
          </div>
        </div>
      </HeroSlider>

      {/* ALL CLIMBS, EACH WITH ITS PHOTO */}
      {climbs.length > 0 ? (
        <section id="climbs" className="mx-auto max-w-7xl scroll-mt-20 px-6 pt-12">
          <h2 className="text-2xl font-bold text-green-950 sm:text-3xl">All Kilimanjaro climbs</h2>
          <p className="mt-2 text-gray-600">Slide to see all {climbs.length} climbs. Tap one for the details.</p>
          <div className="mt-6">
            <SwipeStrip label="All Kilimanjaro climbs">
              {climbs.map((v) => (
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

      <div id="companies" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-14">
      <h2 className="text-2xl font-bold text-green-950 sm:text-3xl">Compare the companies</h2>
      <p className="mt-3 max-w-3xl text-slate-600">
        These are the Kilimanjaro climbing companies listed on OSARE. Each one shows how many climbs it offers and the
        lowest price it advertises. Open a company to see its routes, then send a free enquiry. OSARE is a directory:
        the company confirms the final price, dates and what is included.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={waHelp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-[#25d366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1ebe5b]"
        >
          Not sure which company? Ask us on WhatsApp
        </a>
        <Link href="/kilimanjaro" className="text-sm font-semibold text-[#1e3a8a] underline">
          Or compare climbs by route and price
        </Link>
      </div>

      {companies.length === 0 ? (
        <p className="mt-10 text-slate-600">
          Our Kilimanjaro companies are loading. Please refresh the page, or browse all listings on the{' '}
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
                  alt={`${c.name} Kilimanjaro climbs`}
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
                    {c.list.length} {c.list.length === 1 ? 'climb' : 'climbs'} listed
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
                View climbs and enquire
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
        <h2 className="text-2xl font-bold text-slate-900">How to choose a Kilimanjaro company</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
          <li>Ask how many days are on the mountain. More days give your body more time to adjust.</li>
          <li>Ask what the price includes, such as park fees, guides, porters, meals and airport transfers.</li>
          <li>Check that guides are first aid trained and that porters are paid fairly and properly equipped.</li>
          <li>Larger groups usually pay less per person. A single traveler pays the highest price.</li>
          <li>Arrange travel insurance that covers high altitude trekking before you book.</li>
        </ul>
        <p className="mt-6 text-slate-600">
          Want to compare routes first? See{' '}
          <Link href="/kilimanjaro" className="font-semibold text-[#1e3a8a] underline">
            Kilimanjaro climbs compared by route
          </Link>
          , or read the{' '}
          <Link href="/guides/tanzania/kilimanjaro" className="font-semibold text-[#1e3a8a] underline">
            Kilimanjaro guide
          </Link>
          .
        </p>
      </section>
      </div>

      {/* ALL PHOTOS */}
      <section className="bg-green-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Kilimanjaro in pictures</h2>
          <p className="mt-2 text-green-100">Slide through all the photos.</p>
          <div className="mt-6">
            <SwipeStrip label="Kilimanjaro photos">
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
