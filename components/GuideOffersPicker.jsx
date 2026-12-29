'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Picks up to 3 offers for the guide that is open. First the exact place, then the country.
// name = how the place is written in the heading, words = how listings mention it.
const PLACES = {
  '/guides/maasai-mara': { name: 'Maasai Mara', words: /\bma+sai mara\b|\bmara\b/i },
  '/guides/kenya/aberdare': { name: 'Aberdare', words: /\baberdares?\b/i },
  '/guides/kenya/amboseli': { name: 'Amboseli', words: /\bamboseli\b/i },
  '/guides/kenya/coast': { name: 'Kenya Coast', words: /\b(diani|mombasa|malindi|watamu|kilifi|nyali|bamburi|shanzu|lamu|kenyan? coast)\b/i },
  '/guides/kenya/diani-beach': { name: 'Diani Beach', words: /\b(diani|ukunda)\b/i },
  '/guides/kenya/hells-gate': { name: 'Hell’s Gate and Naivasha', words: /\bhell.?s gate\b|\bnaivasha\b/i },
  '/guides/kenya/lake-naivasha': { name: 'Lake Naivasha', words: /\bnaivasha\b/i },
  '/guides/kenya/lake-nakuru': { name: 'Lake Nakuru', words: /\bnakuru\b/i },
  '/guides/kenya/lamu': { name: 'Lamu', words: /\blamu\b/i },
  '/guides/kenya/mount-kenya': { name: 'Mount Kenya', words: /\b(mount|mt\.?) kenya\b|\bnanyuki\b/i },
  '/guides/kenya/nairobi-national-park': { name: 'Nairobi', words: /\bnairobi\b/i },
  '/guides/kenya/nairobi': { name: 'Nairobi', words: /\bnairobi\b/i },
  '/guides/kenya/ruma-national-park': { name: 'Ruma National Park', words: /\bruma\b|\bhoma bay\b/i },
  '/guides/kenya/samburu': { name: 'Samburu', words: /\bsamburu\b/i },
  '/guides/kenya/tsavo-east': { name: 'Tsavo', words: /\btsavo\b/i },
  '/guides/tanzania/dar-es-salaam': { name: 'Dar es Salaam', words: /\bdar[ -]es[ -]salaam\b/i },
  '/guides/tanzania/gombe': { name: 'Gombe', words: /\b(gombe|kigoma)\b/i },
  '/guides/tanzania/katavi': { name: 'Katavi', words: /\bkatavi\b/i },
  '/guides/tanzania/kilimanjaro/machame': { name: 'Machame Route', words: /\bmachame\b/i },
  '/guides/tanzania/kilimanjaro/marangu': { name: 'Marangu Route', words: /\bmarangu\b/i },
  '/guides/tanzania/lake-natron': { name: 'Lake Natron', words: /\bnatron\b/i },
  '/guides/tanzania/mahale': { name: 'Mahale', words: /\bmahale\b/i },
  '/guides/tanzania/nyerere': { name: 'Nyerere', words: /\b(nyerere|selous)\b/i },
  '/guides/tanzania/ruaha': { name: 'Ruaha', words: /\b(ruaha|iringa)\b/i },
  '/guides/tanzania/serengeti': { name: 'Serengeti', words: /\bserengeti\b/i },
  '/guides/tanzania/zanzibar': { name: 'Zanzibar', words: /\b(zanzibar|nungwi|kendwa|paje|stone town)\b/i },
  '/guides/kenya/kisumu': { name: 'Kisumu', words: /\b(kisumu|homa bay|kakamega)\b/i },
  '/guides/kenya/kisumu/hippo-point-dunga': { name: 'Kisumu', words: /\b(kisumu|homa bay|kakamega)\b/i },
  '/guides/kenya/kisumu/kakamega-forest': { name: 'Kisumu', words: /\b(kisumu|homa bay|kakamega)\b/i },
  '/guides/kenya/kisumu/kisumu-impala-sanctuary': { name: 'Kisumu', words: /\b(kisumu|homa bay|kakamega)\b/i },
  '/guides/kenya/kisumu/kit-mikayi': { name: 'Kisumu', words: /\b(kisumu|homa bay|kakamega)\b/i },
  '/guides/kenya/kisumu/ndere-island-national-park': { name: 'Kisumu', words: /\b(kisumu|homa bay|kakamega)\b/i },
  '/guides/rwanda/kigali': { name: 'Kigali', words: /\bkigali\b/i },
  '/guides/rwanda/akagera': { name: 'Akagera', words: /\bakagera\b/i },
  '/guides/rwanda/nyungwe': { name: 'Nyungwe and Lake Kivu', words: /\b(nyungwe|kivu)\b/i },
  '/guides/uganda/jinja': { name: 'Jinja', words: /\bjinja\b/i },
  '/guides/uganda/kampala': { name: 'Kampala and Entebbe', words: /\b(kampala|entebbe)\b/i },
  '/guides/uganda/kibale': { name: 'Kibale', words: /\bkibale\b/i },
  '/guides/uganda/murchison-falls': { name: 'Murchison Falls', words: /\bmurchison\b/i },
  '/guides/uganda/queen-elizabeth': { name: 'Queen Elizabeth', words: /\bqueen elizabeth\b/i },
}

// These guides already show their own operators, so they do not get a second box.
const HAS_OWN_OFFERS = [
  '/guides/tanzania/arusha',
  '/guides/tanzania/ngorongoro',
  '/guides/tanzania/kilimanjaro',
  '/guides/tanzania/kilimanjaro/lemosho',
  '/guides/uganda/bwindi',
  '/guides/rwanda/volcanoes',
]

// One offer per operator first. Only if that gives fewer than 3, add more from the same operators.
function pickThree(list) {
  const seen = new Set()
  const first = []
  const rest = []
  for (const o of list) {
    const key = o.vendor.toLowerCase()
    if (seen.has(key)) rest.push(o)
    else {
      seen.add(key)
      first.push(o)
    }
  }
  return [...first, ...rest].slice(0, 3)
}

export default function GuideOffersPicker({ offers, country }) {
  const path = String(usePathname() || '').replace(/\/+$/, '')
  if (HAS_OWN_OFFERS.includes(path)) return null

  const place = PLACES[path]
  const placeOffers = place ? offers.filter((o) => place.words.test(o.text)) : []
  const picked = pickThree(placeOffers.length ? placeOffers : offers)
  if (!picked.length) return null

  const heading = placeOffers.length ? `${place.name}: trips and stays on OSARE` : `Trips and stays in ${country}`

  return (
    <section className="mb-12 rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-10">
      <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{heading}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-gray-700">
        Open an offer to see the details and send a free enquiry. The operator confirms the price and dates.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {picked.map((o) => (
          <Link
            key={o.slug}
            href={`/safari/${o.slug}`}
            className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            {o.image ? (
              <img src={o.image} alt={o.title} loading="lazy" className="h-44 w-full object-cover" />
            ) : (
              <div className="flex h-44 w-full items-center justify-center bg-[#1e3a8a] p-4 text-center text-lg font-bold text-white">
                {o.vendor}
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-bold leading-6 text-gray-900">{o.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{o.vendor}</p>
              {o.verified ? <p className="mt-1 text-xs font-semibold text-blue-800">✓ OSARE Verified</p> : null}
              <p className="mt-3 text-sm font-bold text-green-800">{o.price || 'Ask for the price'}</p>
              <span className="mt-auto pt-4">
                <span className="block rounded-lg bg-[#f97316] px-4 py-2 text-center text-sm font-semibold text-white">
                  View details and enquire
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
