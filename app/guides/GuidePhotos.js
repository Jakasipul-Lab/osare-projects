import Link from 'next/link'
import { getAllVendors, sortByLevel } from '@/lib/vendorData'

// Photo strip for the travel guides: OSARE listings with a photo that fit the guide.
// It reads the vendor list that is already remembered for 5 minutes,
// so it adds no extra database work.
function textOf(v) {
  const kw = Array.isArray(v.keywords) ? v.keywords.join(' ') : String(v.keywords || '')
  const dest = Array.isArray(v.destinations) ? v.destinations.join(' ') : ''
  return `${v.title || ''} ${v.location || ''} ${kw} ${dest}`.toLowerCase()
}

export default async function GuidePhotos({ keywords = [], title = 'Trips and stays on OSARE' }) {
  const words = (Array.isArray(keywords) ? keywords : [keywords])
    .map((k) => String(k || '').toLowerCase().trim())
    .filter(Boolean)
  if (words.length === 0) return null

  let all = []
  try {
    all = await getAllVendors()
  } catch (e) {
    return null
  }

  const matches = sortByLevel(
    all.filter(
      (v) =>
        v.type === 'safari' &&
        v.slug &&
        v.image &&
        String(v.image).trim() !== '' &&
        words.some((w) => textOf(v).includes(w))
    )
  )

  // At most 2 listings per company, so one company does not fill the strip.
  const perVendor = {}
  const picked = []
  for (const v of matches) {
    const key = String(v.vendor || v.id)
    perVendor[key] = (perVendor[key] || 0) + 1
    if (perVendor[key] <= 2) picked.push(v)
    if (picked.length >= 8) break
  }
  if (picked.length === 0) return null

  return (
    <section className="mx-auto mt-10 max-w-5xl px-5">
      <h2 className="text-xl font-bold text-slate-900 md:text-2xl">{title}</h2>
      <div className="mt-4 flex snap-x gap-4 overflow-x-auto pb-3">
        {picked.map((v) => (
          <Link
            key={v.id}
            href={`/safari/${v.slug}`}
            className="group w-64 shrink-0 snap-start overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <img
              src={v.image}
              alt={v.title}
              loading="lazy"
              className="h-40 w-full object-cover transition group-hover:scale-105"
            />
            <div className="p-3">
              <p className="line-clamp-2 text-sm font-semibold text-slate-900">{v.title}</p>
              {v.vendor ? <p className="mt-1 text-xs text-slate-500">{v.vendor}</p> : null}
              {v.priceLabel ? (
                <p className="mt-1 text-sm font-semibold text-[#1e3a8a]">{v.priceLabel}</p>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
