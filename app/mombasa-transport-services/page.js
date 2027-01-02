import Link from 'next/link'
import { cachedQuery } from '@/lib/db'
import { buildMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

const BASE_META = {
  title: 'Mombasa Transport Services: Buses, Matatus & Fares | OSARE',
  description:
    'Mombasa transport services in one list: bus and matatu companies to and from Mombasa, with routes, boarding points, fares and a free WhatsApp enquiry. Compare operators.',
  path: '/mombasa-transport-services',
}

async function getMombasaRoutes() {
  try {
    const result = await cachedQuery(
      `SELECT id, operator, from_city, to_city, boarding_point, landmark, departure_info,
       fare_label, whatsapp, website, booking_method, confirmed, image
       FROM local_routes
       WHERE published = true
         AND (from_city ILIKE '%mombasa%' OR to_city ILIKE '%mombasa%')
       ORDER BY confirmed DESC, operator ASC
       LIMIT 100`,
      [],
      600
    )
    return result && result.rows ? result.rows : []
  } catch (e) {
    return []
  }
}

export async function generateMetadata() {
  const rows = await getMombasaRoutes()
  const meta = buildMetadata(BASE_META)
  // A page with no routes would be thin, so keep it out of Google until it has content.
  if (rows.length === 0) meta.robots = { index: false, follow: true }
  return meta
}

function waLink(row) {
  const num = String(row.whatsapp || '').replace(/[^0-9]/g, '')
  if (!num) return null
  const text = `Hello ${row.operator}, I would like information about the ${row.from_city} to ${row.to_city} trip. Is it available, and what is the fare?`
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`
}

export default async function MombasaTransportPage() {
  const rows = await getMombasaRoutes()

  const byOperator = new Map()
  for (const r of rows) {
    const name = String(r.operator || '').trim()
    if (!name) continue
    if (!byOperator.has(name)) byOperator.set(name, [])
    byOperator.get(name).push(r)
  }
  const operators = [...byOperator.entries()].map(([name, list]) => ({
    name,
    list,
    confirmed: list.some((l) => l.confirmed),
    image: (list.find((l) => l.image) || {}).image || null,
  }))

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Mombasa transport services on OSARE',
    itemListElement: operators.map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: o.name })),
  }

  const waHelp = `https://wa.me/254758378729?text=${encodeURIComponent(
    'Hello, I need help with transport to or from Mombasa.'
  )}`

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      {operators.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ) : null}

      <Link href="/local" className="text-sm text-slate-500 hover:text-slate-700">
        ← Back to Local Commute
      </Link>

      <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
        Mombasa Transport Services
      </h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        These are the bus and matatu companies on OSARE that travel to or from Mombasa. Each one shows its route,
        boarding point and fare where the company has given them. OSARE is a directory: contact the company on WhatsApp
        to confirm the fare, the departure time and your seat.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={waHelp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-[#25d366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1ebe5b]"
        >
          Need help? Ask us on WhatsApp
        </a>
        <Link href="/local" className="text-sm font-semibold text-[#1e3a8a] underline">
          Search other routes
        </Link>
      </div>

      {operators.length === 0 ? (
        <p className="mt-10 text-slate-600">
          We are adding Mombasa transport companies. In the meantime you can search every route on the{' '}
          <Link href="/local" className="font-semibold text-[#1e3a8a] underline">
            Local Commute page
          </Link>
          .
        </p>
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {operators.map((o) => (
            <div key={o.name} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-semibold text-slate-900">{o.name}</h2>
                {o.confirmed ? (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    Confirmed
                  </span>
                ) : null}
              </div>
              {o.list.map((r) => {
                const wa = waLink(r)
                return (
                  <div key={r.id} className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                    <p className="font-semibold text-slate-900">
                      {r.from_city} → {r.to_city}
                    </p>
                    {r.departure_info ? <p className="mt-1">{r.departure_info}</p> : null}
                    {r.boarding_point ? (
                      <p className="mt-1 text-slate-600">
                        Boarding point: {r.boarding_point}
                        {r.landmark ? ` (near ${r.landmark})` : ''}
                      </p>
                    ) : null}
                    {r.fare_label ? <p className="mt-1 font-semibold text-[#1e3a8a]">Fare: {r.fare_label}</p> : null}
                    {wa ? (
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#25d366] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1ebe5b]"
                      >
                        Ask on WhatsApp
                      </a>
                    ) : null}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      )}

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-slate-900">Tips for travelling to or from Mombasa</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
          <li>Confirm the fare and the departure time with the company before you travel. Fares change with fuel prices and busy periods.</li>
          <li>Book early for school holidays, Christmas and Easter, when buses fill quickly.</li>
          <li>Ask exactly where the vehicle leaves from and where it stops in Mombasa.</li>
          <li>Keep your bag with you and agree the price before you board a matatu.</li>
        </ul>
        <p className="mt-6 text-slate-600">
          Planning a trip to the coast? Read the{' '}
          <Link href="/guides/kenya/coast" className="font-semibold text-[#1e3a8a] underline">
            Kenya coast guide
          </Link>{' '}
          or the{' '}
          <Link href="/guides/kenya" className="font-semibold text-[#1e3a8a] underline">
            Kenya travel guide
          </Link>
          .
        </p>
      </section>
    </div>
  )
}
