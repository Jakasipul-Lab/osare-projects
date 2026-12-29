'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { HeroSlider, SwipeStrip } from '@/components/PhotoSlider'

const photo = (id, width) => `https://images.unsplash.com/${id}?q=75&w=${width}&auto=format&fit=crop`

// Banner photos. The first one is what most visitors see, so keep the strongest photo first.
const SLIDES = [
  { src: photo('photo-1763675848759-9cdf601bfbc4', 1800), alt: 'Wildebeest migration in the Serengeti, Tanzania', caption: 'Great Migration, Serengeti', href: '/guides/tanzania/serengeti' },
  { src: photo('photo-1672932238132-3cf53963c73c', 1800), alt: 'Mountain gorilla in Bwindi Impenetrable Forest, Uganda', caption: 'Mountain gorilla, Bwindi', href: '/guides/uganda/bwindi' },
  { src: photo('photo-1592670130129-4388cdb9d76e', 1800), alt: 'Elephants in Amboseli with Mount Kilimanjaro behind them', caption: 'Amboseli and Kilimanjaro', href: '/guides/kenya/amboseli' },
  { src: photo('photo-1688905185748-d0672e4a4270', 1800), alt: 'A jetty leading into the turquoise Indian Ocean in Zanzibar', caption: 'Zanzibar', href: '/guides/tanzania/zanzibar' },
  { src: photo('photo-1519659528534-7fd733a832a0', 1800), alt: 'A hot air balloon over a herd of zebras in the Maasai Mara', caption: 'Balloon safari, Maasai Mara', href: '/guides/maasai-mara' },
]

// Photo buttons. A button only appears when listings match its search word.
const PLACES = [
  { name: 'Maasai Mara', find: 'mara', id: 'photo-1535940360221-641a69c43bac', alt: 'Acacia trees on a golden savannah in the Maasai Mara' },
  { name: 'Kilimanjaro', find: 'kilimanjaro', id: 'photo-1592670130129-4388cdb9d76e', alt: 'Elephants with Mount Kilimanjaro behind them' },
  { name: 'Zanzibar', find: 'zanzibar', id: 'photo-1646668072507-b2215b873c70', alt: 'A hammock between palm trees on a Zanzibar beach' },
  { name: 'Gorilla trekking', find: 'gorilla', id: 'photo-1672932238132-3cf53963c73c', alt: 'A mountain gorilla in Bwindi, Uganda' },
  { name: 'Beach stays', find: 'beach', id: 'photo-1685380518106-308ed23847a4', alt: 'A sandy beach with trees at Nyali Beach, Kenya' },
  { name: 'Serengeti', find: 'serengeti', id: 'photo-1763675848759-9cdf601bfbc4', alt: 'Wildebeest in the Serengeti' },
]

const PER_PAGE = 12
const SKIP_WORDS = new Set(['to', 'from', 'and', 'the', 'a', 'in', 'at', 'of', 'for'])
const clean = (s) => String(s || '').toLowerCase().replace(/ma+sai/g, 'masai')

function searchListings(list, term) {
  const words = clean(term).split(/[\s,]+/).filter((w) => w.length > 1 && !SKIP_WORDS.has(w))
  if (!words.length) return list
  // First every word must fit. If nothing does, one fitting word is enough.
  const all = list.filter((x) => words.every((w) => x.haystack.includes(w)))
  return all.length ? all : list.filter((x) => words.some((w) => x.haystack.includes(w)))
}

export default function SafariExplorer({ listings }) {
  const [typed, setTyped] = useState('')
  const [term, setTerm] = useState('')
  const [category, setCategory] = useState('All')
  const [visible, setVisible] = useState(PER_PAGE)
  const results = useRef(null)

  const items = useMemo(
    () =>
      listings.map((x) => ({
        ...x,
        haystack: clean([x.title, x.vendor, x.category, x.location, x.text, x.search].join(' ')),
      })),
    [listings]
  )

  const goToResults = () => {
    setTimeout(() => results.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  const search = (word) => {
    setTyped(word)
    setTerm(word)
    setCategory('All')
    setVisible(PER_PAGE)
    goToResults()
  }

  // A link such as /safari?q=zanzibar opens the page with that search already done.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q')
    if (q) search(q)
  }, [])

  const places = PLACES.filter((p) => items.some((x) => x.haystack.includes(p.find)))

  // One offer per verified partner.
  const verified = useMemo(() => {
    const seen = new Set()
    return items.filter((x) => {
      if (!x.verified || x.resident || seen.has(x.vendor)) return false
      seen.add(x.vendor)
      return true
    })
  }, [items])

  const found = useMemo(() => searchListings(items, term), [items, term])
  const categories = ['All', ...new Set(found.map((x) => x.category).filter(Boolean))]
  const shown = category === 'All' ? found : found.filter((x) => x.category === category)

  return (
    <div className="bg-white text-gray-900">
      {/* BANNER WITH SEARCH */}
      <HeroSlider slides={SLIDES} className="min-h-[80vh]">
        <div className="mx-auto w-full max-w-7xl px-6 pb-6 pt-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            Kenya · Tanzania · Uganda · Rwanda
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            Find your East Africa safari
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">
            Compare safaris, Kilimanjaro climbs and beach stays from local operators. Asking is free,
            and you pay nothing on OSARE.
          </p>

          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              search(typed)
            }}
            className="mt-7 flex max-w-2xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-2xl sm:flex-row"
          >
            <label htmlFor="safari-search" className="sr-only">
              Where do you want to go?
            </label>
            <input
              id="safari-search"
              type="search"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Where to? Maasai Mara, Zanzibar..."
              className="h-12 w-full min-w-0 flex-none rounded-xl px-4 sm:w-auto sm:flex-1 text-base text-gray-900 outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button type="submit" className="h-12 rounded-xl bg-[#f97316] px-8 font-bold text-white hover:bg-orange-600">
              Search
            </button>
          </form>
        </div>
      </HeroSlider>

      {/* PLACES */}
      {places.length > 0 ? (
        <section className="mx-auto max-w-7xl px-6 pt-12">
          <h2 className="text-2xl font-bold text-green-950 sm:text-3xl">Where do you want to go?</h2>
          <div className="mt-6">
            <SwipeStrip label="Popular places">
              {places.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => search(p.name)}
                  className="group relative isolate flex h-48 w-full items-end overflow-hidden rounded-3xl bg-green-950 p-5 text-left text-white"
                >
                  <img
                    src={photo(p.id, 700)}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="text-xl font-extrabold">{p.name} →</span>
                </button>
              ))}
            </SwipeStrip>
          </div>
        </section>
      ) : null}

      {/* VERIFIED PARTNERS */}
      {verified.length > 0 ? (
        <section className="mx-auto max-w-7xl px-6 pt-14">
          <h2 className="text-2xl font-bold text-green-950 sm:text-3xl">OSARE Verified partners</h2>
          <p className="mt-2 text-gray-600">
            These operators confirmed their details with us.{' '}
            <Link href="/verified" className="font-semibold text-blue-800 underline">
              What does this mean?
            </Link>
          </p>
          <div className="mt-6">
            <SwipeStrip label="Verified partners">
              {verified.map((x) => (
                <OfferCard key={x.slug} item={x} />
              ))}
            </SwipeStrip>
          </div>
        </section>
      ) : null}

      {/* ALL OFFERS */}
      <section ref={results} id="offers" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-green-950 sm:text-3xl">
              {term ? `Offers for “${term}”` : 'All safaris, climbs and stays'}
            </h2>
            <p aria-live="polite" className="mt-2 text-gray-600">
              {shown.length} {shown.length === 1 ? 'offer' : 'offers'}
            </p>
          </div>
          {term ? (
            <button type="button" onClick={() => search('')} className="font-semibold text-green-700 underline">
              Show all offers
            </button>
          ) : null}
        </div>

        {categories.length > 2 ? (
          <div className="mt-5 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === category}
                onClick={() => {
                  setCategory(c)
                  setVisible(PER_PAGE)
                }}
                className={`flex-none rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  c === category
                    ? 'border-[#1e3a8a] bg-[#1e3a8a] text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-[#1e3a8a]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        ) : null}

        {shown.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.slice(0, visible).map((x) => (
              <OfferCard key={x.slug} item={x} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-10 text-center">
            <p className="text-lg font-bold text-green-950">
              {items.length ? 'No offer fits that search yet.' : 'The offers are loading slowly right now.'}
            </p>
            <p className="mt-2 text-gray-700">Tell us what you are looking for and we find an operator for you.</p>
            <Link
              href="/request-a-trip"
              className="mt-5 inline-block rounded-xl bg-[#f97316] px-6 py-3 font-bold text-white hover:bg-orange-600"
            >
              Request a trip
            </Link>
          </div>
        )}

        {shown.length > visible ? (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + PER_PAGE)}
              className="rounded-xl border-2 border-[#1e3a8a] px-8 py-3 font-bold text-[#1e3a8a] hover:bg-blue-50"
            >
              Show more ({shown.length - visible} more)
            </button>
          </div>
        ) : null}

        {items.length > PER_PAGE ? (
          <div className="mt-6 text-center">
            <Link href="/advertise" className="font-bold text-green-700 underline hover:text-green-900">
              See all {items.length} offers on one page →
            </Link>
          </div>
        ) : null}
      </section>

      {/* NOT SURE */}
      <section className="bg-green-950 text-white">
        <div className="mx-auto max-w-4xl px-6 py-14 text-center">
          <h2 className="text-3xl font-extrabold">Not sure which one to choose?</h2>
          <p className="mt-3 text-lg text-green-50">
            Send one free request and we put you in touch with an operator.
          </p>
          <Link
            href="/request-a-trip"
            className="mt-6 inline-block rounded-xl bg-amber-400 px-7 py-3 font-bold text-green-950 hover:bg-amber-300"
          >
            Request a trip
          </Link>
        </div>
      </section>
    </div>
  )
}

// compact = smaller card, two next to each other on a phone (used on the page with all offers).
export function OfferCard({ item, compact = false }) {
  const [broken, setBroken] = useState(false)
  const href = `/safari/${item.slug}`

  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl">
      <Link href={href} className={`relative block overflow-hidden bg-[#1e3a8a] ${compact ? 'h-36 sm:h-48' : 'h-56'}`}>
        {item.image && !broken ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            onError={() => setBroken(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <span className={`flex h-full items-center justify-center text-center font-bold text-white ${compact ? 'p-3 text-base' : 'p-6 text-xl'}`}>
            {item.vendor}
          </span>
        )}
        {item.category && !compact ? (
          <span className="absolute left-3 top-3 rounded-full bg-[#f97316] px-3 py-1 text-xs font-bold text-white shadow">
            {item.category}
          </span>
        ) : null}
        {item.verified ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-[#1e3a8a] px-3 py-1 text-xs font-bold text-white shadow ring-1 ring-white/40">
            ✓ OSARE Verified
          </span>
        ) : null}
        {item.offPeak && !compact ? (
          <span className="absolute right-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow">
            Off-peak {item.offPeak}
          </span>
        ) : null}
      </Link>

      <div className={`flex flex-1 flex-col ${compact ? 'p-3 sm:p-4' : 'p-5'}`}>
        <h3 className={`font-bold leading-snug text-gray-900 ${compact ? 'text-sm sm:text-base' : 'text-lg'}`}>
          <Link href={href} className="hover:text-[#f97316]">
            {item.title}
          </Link>
        </h3>
        <p className={`mt-1 font-semibold text-[#1e3a8a] ${compact ? 'text-xs' : 'text-sm'}`}>By {item.vendor}</p>
        {item.location && !compact ? <p className="mt-1 text-sm text-gray-500">📍 {item.location}</p> : null}
        {item.text && !compact ? <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600">{item.text}</p> : null}

        <div className="mt-auto pt-4">
          <p className={`font-extrabold leading-snug text-emerald-700 ${compact ? 'text-sm sm:text-base' : 'text-lg'}`}>{item.price || 'Ask for the price'}</p>
          {item.season ? <p className="text-xs text-gray-500">{item.season}</p> : null}
          {item.resident ? (
            <p
              className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800"
              title="Priced in KES for East Africa residents. The partner confirms who qualifies."
            >
              Resident rate
            </p>
          ) : null}
          <Link
            href={`${href}#enquire`}
            className={`block rounded-xl bg-[#25d366] text-center font-bold text-white hover:bg-[#1ebe5b] ${
              compact ? 'mt-3 px-2 py-2 text-sm' : 'mt-4 px-4 py-3'
            }`}
          >
            {compact ? 'Enquire free' : 'Send a free enquiry'}
          </Link>
        </div>
      </div>
    </article>
  )
}
