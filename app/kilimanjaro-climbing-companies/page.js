import Link from 'next/link'
import { getAllVendors } from '@/lib/vendorData'
import { buildMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Kilimanjaro Climbing Companies: Compare Operators & Prices | OSARE',
  description:
    'Kilimanjaro climbing companies in one list: see each operator, how many climbs they offer and the price from, then send a free enquiry on WhatsApp. Machame, Lemosho, Marangu and more.',
  path: '/kilimanjaro-climbing-companies',
})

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
    <div className="mx-auto max-w-5xl px-5 py-12">
      {companies.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ) : null}

      <Link href="/kilimanjaro" className="text-sm text-slate-500 hover:text-slate-700">
        ← Compare Kilimanjaro climbs by route
      </Link>

      <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
        Kilimanjaro Climbing Companies
      </h1>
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
                  className="h-40 w-full rounded-lg object-cover"
                />
              ) : null}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-slate-900">{c.name}</h2>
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
  )
}
