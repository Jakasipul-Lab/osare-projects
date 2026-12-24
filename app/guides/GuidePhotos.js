import { getAllVendors } from '@/lib/vendorData'

// Shows up to 3 photos taken from OSARE listings that mention the given keywords.
export default async function GuidePhotos({ keywords = [], title = 'Trips and places on OSARE' }) {
  let vendors = []
  try {
    vendors = await getAllVendors()
  } catch (e) {
    return null
  }
  const words = keywords.map((k) => k.toLowerCase())
  const seen = new Set()
  const picks = []
  for (const v of vendors) {
    if (!v.image || seen.has(v.image)) continue
    const text = [v.title, v.location, v.description, (v.destinations || []).join(' ')]
      .join(' ')
      .toLowerCase()
    if (!words.some((w) => text.includes(w))) continue
    seen.add(v.image)
    picks.push(v)
    if (picks.length === 3) break
  }
  if (picks.length < 2) return null
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <h2 className="text-2xl font-black text-slate-900">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {picks.map((v) => (
          <figure key={v.id} className="overflow-hidden rounded-2xl bg-white shadow-md">
            <img src={v.image} alt={v.title} loading="lazy" className="h-64 w-full object-cover" />
            <figcaption className="px-4 py-3 text-sm font-semibold text-slate-700">
              {v.title}
              {v.vendor ? ` · ${v.vendor}` : ''}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
