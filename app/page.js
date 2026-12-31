'use client'
import VerifiedBadge from '@/components/VerifiedBadge'
import { useEffect, useState, useCallback, useRef } from 'react'
import {
  Search, MapPin, Menu, X, Compass, Bus, Plane, Car, Hotel, Mountain,
  Binoculars, Building2, Phone, ShieldCheck, TrendingUp, Percent, Users,
  Leaf, Sparkles, ArrowRight, Trash2, Plus, Loader2, MessageCircle, Tag, Mail,
  Facebook, Linkedin, Youtube, ChevronLeft, ChevronRight
} from 'lucide-react'
import AboutView from '@/components/AboutView'
import LocationMap from '@/components/LocationMap'
import { AdSense } from '@/components/AdSense'
import { LocalRoutesExplorer } from '@/components/LocalRoutesExplorer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Toaster } from '@/components/ui/sonner'
import { toast } from 'sonner'
import { validatePhone } from '@/lib/phone'
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts'
import RecentLeads from '@/components/vendor/RecentLeads'
import Link from 'next/link'
import ListingFAQ from '@/components/ListingFAQ'
import TopDestinations from '@/components/TopDestinations'
import PopularTours from '@/components/PopularTours'
import FestiveOffers from '@/components/FestiveOffers'
import ClickExpeditionFeatured from '@/components/ClickExpeditionFeatured'
const HERO = 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHw0fHxBZnJpY2FuJTIwc2FmYXJpfGVufDB8fHx8MTc4MzM4MjA2Nnww&ixlib=rb-4.1.0&q=85'
const LOCAL_HERO = 'https://images.unsplash.com/photo-1770283553885-bad1d6f7acd7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxtYXRhdHUlMjBidXN8ZW58MHx8fHwxNzgzMzgyMDc4fDA&ixlib=rb-4.1.0&q=85'
const NAV = [
  { key: 'home', label: 'Home' },
  { key: 'safari', label: 'Safari' },
  { key: 'local', label: 'Local Transit' },
  { key: 'about', label: 'About' },
]
const SAFARI_CATS = ['All', 'Safari Package', 'Kilimanjaro Climb', 'Hotel & Resort', 'Car & Caravan Hire', 'Light Aircraft Charter', 'Sightseeing']
const LOCAL_CATS = ['All', 'Matatu / Shuttle', 'Train (SGR)', 'Taxi / Car Hire', 'Airport Transfer']
const CHART_COLORS = ['#f97316', '#1e3a8a', '#3b82f6', '#10b981', '#eab308', '#8b5cf6', '#ef4444']
const catIcon = (cat) => {
  if (/kilimanjaro/i.test(cat)) return <Mountain className="h-4 w-4" />
  if (/hotel|resort/i.test(cat)) return <Hotel className="h-4 w-4" />
  if (/car|caravan/i.test(cat)) return <Car className="h-4 w-4" />
  if (/aircraft/i.test(cat)) return <Plane className="h-4 w-4" />
  if (/sightseeing/i.test(cat)) return <Binoculars className="h-4 w-4" />
  if (/train/i.test(cat)) return <Bus className="h-4 w-4" />
  if (/taxi/i.test(cat)) return <Car className="h-4 w-4" />
  if (/matatu|shuttle/i.test(cat)) return <Bus className="h-4 w-4" />
  if (/airport/i.test(cat)) return <Plane className="h-4 w-4" />
  return <Compass className="h-4 w-4" />
}
function XIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}
function TikTokIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/>
    </svg>
  )
}
function SmartDescription({ text, onSearchKeyword }) {
  const keywords = [
    // Tanzania
    'Zanzibar', 'Serengeti', 'Kilimanjaro', 'Arusha', 'Moshi', 'Dar es Salaam',
    'Stone Town', 'Ngorongoro', 'Karatu', 'Nungwi', 'Fumba', 'Monduli', 'Njombe',
    // Kenya
    'Nairobi', 'Mombasa', 'Kisumu', 'Maasai Mara', 'Malindi', 'Lamu', 'Nakuru', 'Eldoret',
    // Uganda
    'Kampala', 'Entebbe',
    // Tanzania (more)
    'Mwanza',
    // Categories / activities
    'Safari', 'Safari Package', 'Kilimanjaro Climb', 'Hotel', 'Resort',
    'Car Hire', 'Aircraft Charter', 'Sightseeing', 'Matatu', 'Shuttle',
    'SGR', 'Train', 'Taxi', 'Airport Transfer',
  ]
  if (!text) return null
  const sorted = [...keywords].sort((a, b) => b.length - a.length)
  const pattern = new RegExp(`(${sorted.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  const parts = text.split(pattern)
  return (
    <p className="text-sm text-slate-600 line-clamp-3">
      {parts.map((part, i) => {
        const isKeyword = keywords.some(k => k.toLowerCase() === part.toLowerCase())
        if (isKeyword) {
          return (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); onSearchKeyword && onSearchKeyword(part) }}
              className="font-semibold text-[#1e3a8a] underline decoration-dotted underline-offset-2 hover:text-[#f97316]"
            >
              {part}
            </button>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </p>
  )
}
function ListingCard({ item, onBook, booking, onOpen, onSearchKeyword }) {
  const accent = item.type === 'safari' ? '#f97316' : '#1e3a8a'
  return (
    <Card
      onClick={() => onOpen(item)}
      className="cursor-pointer overflow-hidden border-slate-200 hover:shadow-xl transition-shadow duration-300 flex flex-col"
    >
        <div className="relative h-80 w-full overflow-hidden">
        <img src={item.image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop'} alt={item.title} onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop' }} className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105" />
        <Badge className="absolute left-3 top-3 gap-1 border-0 text-white shadow" style={{ backgroundColor: accent }}>
          {catIcon(item.category)} {item.category}
        </Badge>
        {item.offPeakLabel ? (
          <Badge className="absolute right-3 top-3 gap-1 bg-emerald-600 text-white border-0 shadow">
            <Tag className="h-3 w-3" /> Off-peak {item.offPeakLabel}
          </Badge>
        ) : null}
          {item.isVerified ? (
  <VerifiedBadge className="absolute right-3 bottom-3" />
) : null}
      </div>
      <CardContent className="flex flex-1 flex-col p-5">
        <Link href={`/safari/${item.slug}`} onClick={(e) => e.stopPropagation()} className="text-lg font-bold text-slate-900 leading-snug hover:text-[#f97316]">
          {item.title}
        </Link>
        <p className="mt-1 text-sm font-semibold" style={{ color: accent }}>By {item.vendor}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
  <MapPin className="h-3 w-3" /> {item.location}
</p>
        <SmartDescription text={item.description} onSearchKeyword={onSearchKeyword} />
        {item.includes?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.includes.slice(0, 4).map((inc, i) => (
              <span key={i} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">{inc}</span>
            ))}
          </div>
        ) : null}
        <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
          <div>
            <p className="text-2xl font-extrabold text-emerald-600">{item.priceLabel}</p>
            {item.season ? <p className="text-[11px] text-slate-400">{item.season}</p> : null}
            {/resident rate/i.test(item.description || '') ? (
              <p className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800" title="Priced in KES for East Africa residents. The partner confirms who qualifies.">Resident rate</p>
            ) : null}
          </div>
          <p className="flex items-center gap-1 text-[11px] text-slate-400"><Building2 className="h-3 w-3" /> {item.vendorOffice}</p>
        </div>
        <Button
          onClick={(e) => { e.stopPropagation(); onBook(item) }}
          disabled={booking === item.id}
          className="mt-4 w-full gap-2 bg-[#25d366] text-white hover:bg-[#1ebe5b]"
        >
         {booking === item.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4" />}
Enquire via WhatsApp
        </Button>
      </CardContent>
    </Card>
  )
}
function VendorModal({ item, onClose, onBook, booking, onSearchKeyword }) {
  if (!item) return null
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative h-56 w-full overflow-hidden rounded-t-2xl">
          <img src={item.image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop'} alt={item.title} onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop' }} className="h-full w-full object-cover" />
          <button onClick={onClose} className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6">
          <h2 className="text-xl font-bold text-slate-900">{item.title}</h2>
          <p className="mt-1 text-sm font-semibold" style={{ color: item.type === 'safari' ? '#f97316' : '#1e3a8a' }}>
            By {item.vendor}
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
  <MapPin className="h-3 w-3" /> {item.location}
</p>
<LocationMap location={item.location} />
          <div className="mt-4"><SmartDescription text={item.description} onSearchKeyword={onSearchKeyword} /></div>
          {item.includes?.length ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.includes.map((inc, i) => (
                <span key={i} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">{inc}</span>
              ))}
            </div>
         ) : null}
          <ListingFAQ type={item.type} />
          <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
            <div>
              <p className="text-2xl font-extrabold text-emerald-600">{item.priceLabel}</p>
              {item.season ? <p className="text-[11px] text-slate-400">{item.season}</p> : null}
            </div>
            <p className="flex items-center gap-1 text-[11px] text-slate-400">
              <Building2 className="h-3 w-3" /> {item.vendorOffice}
            </p>
          </div>
          <Button
            onClick={() => onBook(item)}
            disabled={booking === item.id}
            className="mt-4 w-full gap-2 bg-[#25d366] text-white hover:bg-[#1ebe5b]"
          >
            {booking === item.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4" />}
        Enquire via WhatsApp
          </Button>
        </div>
      </div>
    </div>
  )
}
function TierExplorer({ type }) {
  const isSafari = type === 'safari'
  const cats = isSafari ? SAFARI_CATS : LOCAL_CATS
  const accent = isSafari ? '#f97316' : '#1e3a8a'
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState(null)
  const [selected, setSelected] = useState(null)
  const [visible, setVisible] = useState(12)
  const load = useCallback(async (queryOverride) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ type })
      const searchTerm = queryOverride !== undefined ? queryOverride : q
      if (searchTerm) params.set('q', searchTerm)
      if (cat && cat !== 'All') params.set('category', cat)
        const res = await fetch(`/api/search?${params.toString()}`)
      const data = await res.json()
      const list = Array.isArray(data) ? data : []
      if (type === 'safari' && !searchTerm && (!cat || cat === 'All')) {
        const FEATURED = [['Click Expedition', 2], ['Kameraz of Afrika', 1], ['Oria Kenya Safaris', 1], ['Summit Africa Treks', 1], ['Wild Trails Tanzania', 1], ['Nyali Beach Holiday Resort', 1], ['Coral Coast Resorts', 1], ['Nungwi Heritage Resort', 1], ['Gorilla Encounters', 1], ['Shidolya Tours and Safaris', 1]]
        const top = []
        FEATURED.forEach(([name, n]) => { top.push(...list.filter((x) => x.vendor === name).slice(0, n)) })
        const topIds = new Set(top.map((x) => x.id))
        setItems([...top, ...list.filter((x) => !topIds.has(x.id))])
      } else {
        setItems(list)
      }
    } catch (e) {
      toast.error('Failed to load listings')
    } finally {
      setLoading(false)
    }
  }, [type, q, cat])
  useEffect(() => { load() }, [cat]) // eslint-disable-line
  useEffect(() => { setVisible(12) }, [items])
  useEffect(() => { load() }, []) // eslint-disable-line
  const handleKeywordSearch = (keyword) => {
    setQ(keyword)
    load(keyword)
    }
    const handleBook = async (item) => {
    const phoneInput = window.prompt('Enter your WhatsApp number with country code (for example +254 712 345 678):')
    if (phoneInput === null) return
    const phoneCheck = validatePhone(phoneInput)
    if (!phoneCheck.ok) {
      toast.error(phoneCheck.error)
      return
    }
    setBooking(item.id)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ listingId: item.id, travelerPhone: phoneCheck.e164 })
      })
      const data = await res.json()
      if (!res.ok || !data.whatsappUrl) {
        toast.error(data.error || 'Could not start the enquiry')
        return
      }
      toast.success('Opening WhatsApp...')
      window.open(data.whatsappUrl, '_blank')
    } catch (e) {
      toast.error('Could not start the enquiry')
    } finally {
      setBooking(null)
    }
  }
  return (
    <div>
      <div className="relative h-64 w-full overflow-hidden">
        <img src={isSafari ? HERO : LOCAL_HERO} alt="banner" className="h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: isSafari ? 'linear-gradient(135deg, rgba(249,115,22,.85), rgba(30,58,138,.7))' : 'linear-gradient(135deg, rgba(30,58,138,.9), rgba(59,130,246,.75))' }} />
        <div className="absolute inset-0 mx-auto flex max-w-5xl flex-col justify-center px-5 text-white">
          <h1 className="text-3xl font-extrabold md:text-4xl">{isSafari ? 'Tourist Assistance — East Africa' : 'Local Commute — Nairobi & Beyond'}</h1>
          <p className="mt-2 max-w-2xl text-white/90">{isSafari ? 'Safaris, Kilimanjaro climbs, hotels, car & aircraft hire — compare and book instantly.' : 'Compare matatus, SGR trains, taxis & airport shuttles across Nairobi CBD and its environs.'}</p>
        </div>
      </div>
      <div className="mx-auto mt-6 max-w-4xl px-5">
        <Card className="border-slate-200 shadow-lg">
          <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && load()}
                placeholder={isSafari ? 'e.g. Mara safari, Kilimanjaro, car hire, Zanzibar...' : 'e.g. SGR train, matatu, taxi, airport...'}
                className="h-12 pl-10 text-base"
              />
            </div>
            <Select value={cat} onValueChange={setCat}>
              <SelectTrigger className="h-12 md:w-56"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                {cats.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
              <Button onClick={() => load()} className="h-12 gap-2 px-6 text-white" style={{ backgroundColor: accent }}>
              <Search className="h-4 w-4" /> Search
            </Button>
          </CardContent>
        </Card>
      </div>
             {isSafari ? (<><TopDestinations /><PopularTours /><FestiveOffers /></>) : null}
        <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-slate-500">{loading ? 'Searching…' : `${items.length} option${items.length === 1 ? '' : 's'} found`}</p>
        </div>
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-slate-400" /></div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 py-20 text-center text-slate-500">
            No matches found. Try broader terms like {isSafari ? '"safari", "beach", "hotel"' : '"train", "taxi", "matatu"'}.
      </div>
        ) : (
                    <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.slice(0, visible).map((item) => <ListingCard key={item.id} item={item} onBook={handleBook} booking={booking} onOpen={(it) => (it.type === 'safari' && it.slug ? (window.location.href = `/safari/${it.slug}`) : setSelected(it))} onSearchKeyword={handleKeywordSearch} />)}
            </div>
            {items.length > visible ? (
              <div className="mt-8 text-center">
                <Button onClick={() => setVisible((v) => v + 12)} variant="outline" className="px-8">
                  Show more ({items.length - visible} more)
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>
      <VendorModal item={selected} onClose={() => setSelected(null)} onBook={handleBook} booking={booking} onSearchKeyword={handleKeywordSearch} />
    </div>
  )
}
function pickSlides(items) {
  const withPhoto = items.filter((i) => i && i.image && i.slug && String(i.image).trim() !== '')
  const seen = new Set()
  const first = []
  const rest = []
  withPhoto.forEach((i) => {
    if (!seen.has(i.vendor)) { seen.add(i.vendor); first.push(i) } else { rest.push(i) }
  })
  return [...first, ...rest].slice(0, 14)
}
function VendorSlider({ items }) {
  const ref = useRef(null)
  const [paused, setPaused] = useState(false)
  const move = (dir) => {
    const el = ref.current
    if (!el) return
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 10
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
    else el.scrollBy({ left: dir * 300, behavior: 'smooth' })
  }
  useEffect(() => {
    if (!items.length || paused) return
    const t = setInterval(() => move(1), 3500)
    return () => clearInterval(t)
  }, [items, paused])
  if (!items.length) return null
  return (
    <div className="py-14">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900">Trips from our operators</h2>
            <p className="mt-2 text-sm text-slate-500">Swipe through real offers. Tap a photo to see the price and send a free request.</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button onClick={() => move(-1)} aria-label="Previous" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => move(1)} aria-label="Next" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        <div
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((it) => (
            <a key={it.id} href={`/safari/${it.slug}`} className="group w-72 shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
              <div className="h-56 w-full overflow-hidden bg-slate-100">
                <img src={it.image} alt={it.title} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#f97316]">{it.vendor}</p>
                <h3 className="mt-1 line-clamp-2 text-base font-bold text-slate-900">{it.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3 w-3" /> {it.location}</p>
                {it.priceLabel ? <p className="mt-2 text-lg font-extrabold text-emerald-600">{it.priceLabel}</p> : null}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
function Home({ go }) {
  const [q, setQ] = useState('')
  const [tier, setTier] = useState('safari')
  const [slides, setSlides] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const search = () => {
    go(tier, q)
  }
  useEffect(() => {
    fetch('/api/listings')
      .then((r) => r.json())
      .then((data) => {
        const items = Array.isArray(data) ? data : (data?.items || [])
        setSlides(pickSlides(items))
      })
      .catch(() => {})
  }, [])
  useEffect(() => {
    fetch('/api/testimonials').then((r) => r.json()).then(setTestimonials).catch(() => {})
  }, [])
  return (
    <div>
      <div className="relative min-h-[560px] w-full overflow-hidden">
        <img src={HERO} alt="hero" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a8a]/85 via-[#1e3a8a]/60 to-[#f97316]/70" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 py-24 text-center text-white">
          <Badge className="mb-4 gap-1 border-white/30 bg-white/15 text-white backdrop-blur">
            <Sparkles className="h-3 w-3" /> Free information assistant • Book direct
          </Badge>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            OSARE — East Africa<br className="hidden md:block" /> Safari Routes & Transit
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90">
            Everything a tourist or local needs at their fingertips. Compare safaris, Kilimanjaro climbs, hotels, car & aircraft hire — and Nairobi transit — then book direct. What you see is what you get.
          </p>
          <div className="mt-8 w-full max-w-2xl">
            <div className="mb-3 flex justify-center gap-3">
              <button onClick={() => setTier('safari')} className={`rounded-full px-6 py-2 text-sm font-bold transition ${tier === 'safari' ? 'bg-[#c2410c] text-white' : 'bg-white/20 text-white hover:bg-white/30'}`}>Tourist Assistance</button>
              <button onClick={() => { if (q.trim()) setTier('local'); else go('local') }} className={`rounded-full px-6 py-2 text-sm font-bold transition ${tier === 'local' ? 'bg-white text-[#1e3a8a]' : 'bg-white/20 text-white hover:bg-white/30'}`}>Local Commute</button>
            </div>
            <div className="flex gap-2 rounded-2xl bg-white p-2 shadow-2xl border border-slate-200">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && search()}
                  placeholder={tier === 'safari' ? 'Mara migration, Kilimanjaro, Zanzibar, car hire…' : 'Nairobi to Mombasa, matatu, taxi, SGR…'}
                  className="h-12 border-0 pl-10 text-base text-slate-900 focus-visible:ring-0"
                />
              </div>
              <Button onClick={search} className="h-12 gap-2 px-6 text-white" style={{ backgroundColor: tier === 'safari' ? '#c2410c' : '#1e3a8a' }}>
                Search <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        </div>
      <ClickExpeditionFeatured />
      <div className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold text-slate-900">Two platforms. One trusted hub.</h2>
        <p className="mt-2 text-center text-slate-500">Choose your journey.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <button onClick={() => go('safari')} className="group relative h-72 overflow-hidden rounded-2xl text-left shadow-lg">
            <img src={HERO} alt="safari" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 p-6 text-white">
              <Badge className="mb-2 gap-1 border-0 bg-[#c2410c] text-white"><Compass className="h-3 w-3" /> Tier 1</Badge>
              <h3 className="text-2xl font-bold">Safari & Tourism</h3>
              <p className="mt-1 text-sm text-white/85">Mara migration, Kilimanjaro, hotels, car & aircraft hire, sightseeing.</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-orange-300">Explore safaris <ArrowRight className="h-4 w-4" /></span>
            </div>
          </button>
          <button onClick={() => go('local')} className="group relative h-72 overflow-hidden rounded-2xl text-left shadow-lg">
            <img src={LOCAL_HERO} alt="local" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 p-6 text-white">
              <Badge className="mb-2 gap-1 border-0 bg-[#1e3a8a] text-white"><Bus className="h-3 w-3" /> Tier 2</Badge>
              <h3 className="text-2xl font-bold">Local Commute</h3>
              <p className="mt-1 text-sm text-white/85">Nairobi CBD transit: matatus, SGR trains, taxis & airport shuttles.</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-300">Find transit <ArrowRight className="h-4 w-4" /></span>
            </div>
          </button>
        </div>
      </div>
      <div className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold text-slate-900">Why OSARE</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {[
              { icon: <ShieldCheck className="h-6 w-6" />, t: 'Trusted vendors', d: 'Verified operators with office & location shown.' },
              { icon: <Percent className="h-6 w-6" />, t: 'Free for tourists', d: 'OSARE never charges you a booking fee. Operators pay us a commission.' },
              { icon: <TrendingUp className="h-6 w-6" />, t: 'Off-peak prices', d: 'Low-season deals surfaced automatically.' },
              { icon: <MessageCircle className="h-6 w-6" />, t: 'Book on WhatsApp', d: 'One tap to reach the vendor and confirm.' },
            ].map((f, i) => (
              <Card key={i} className="border-slate-200">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f97316]/10 text-[#f97316]">{f.icon}</div>
                  <h3 className="mt-4 font-bold text-slate-900">{f.t}</h3>
                  <p className="mt-1 text-sm text-slate-500">{f.d}</p>
                </CardContent>
              </Card>
                       ))}
          </div>
        </div>
      </div>
      <VendorSlider items={slides} />
           <div className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold text-slate-900">Featured operators</h2>
          <p className="mt-2 text-center text-sm text-slate-500">See their offers and prices. Your request goes straight to the operator on WhatsApp.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Click Expedition', place: 'Arusha, Tanzania', text: 'Kilimanjaro and Meru climbs with prices per route.', href: '/vendors/click-expedition', img: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/15-tents-sunrise.jpg', alt: 'Tents at sunrise on Mount Kilimanjaro' },
              { name: 'Altezza Travel', place: 'Moshi, Tanzania', text: 'Kilimanjaro climbs and safaris.', href: '/vendors/altezza-travel', img: 'https://pub-5dd88be363aa4578af71ad764a6806b9.r2.dev/photo2/photos2/16-summit-sign-couple.jpg', alt: 'Climbers at the summit sign on Kilimanjaro' },
              { name: 'Kameraz of Afrika', place: 'Kenya', text: 'Festive packages for Amboseli, Diani, Mombasa, Watamu and more.', href: '/vendors/kameraz-of-afrika', img: 'https://images.unsplash.com/photo-1685380518106-308ed23847a4?q=80&w=800&auto=format&fit=crop', alt: 'A sandy beach on the Kenya coast' },
              { name: 'Jiggle Tours and Travel', place: 'Nairobi, Kenya', text: 'Masai Mara and Amboseli safaris from USD 220, plus festive packages.', href: '/vendors/jiggle-tours-and-travel', img: 'https://images.unsplash.com/photo-1599921777960-ac7c40d1bc60?q=80&w=800&auto=format&fit=crop', alt: 'An acacia tree at sunset in the Masai Mara' },
              { name: 'Oria Kenya Safaris', place: 'Kenya', text: 'Tsavo East, Masai Mara and Diani coast tours.', href: '/vendors/oria-kenya-safaris', img: 'https://images.unsplash.com/photo-1745885909535-58c453688cb4?q=80&w=800&auto=format&fit=crop', alt: 'Lions crossing the savannah in Kenya' },
              { name: 'KRB Safaris', place: 'Kampala, Uganda', text: 'Gorilla trekking, chimpanzee tracking and wildlife safaris in Uganda, Rwanda, Kenya and Tanzania.', href: '/vendors/krb-safaris-ltd', img: 'https://images.unsplash.com/photo-1605559911928-e03606ea0dc0?q=80&w=800&auto=format&fit=crop', alt: 'A gorilla lying on green grass in Rwanda' },
              { name: 'Zaira Tours', place: 'Kisumu, Kenya', text: 'Tours and safaris from Kisumu and Lake Victoria.', href: '/vendors/zaira-tours-travel-co-ltd', img: 'https://images.unsplash.com/photo-1751561484224-71ecfb3086d9?q=80&w=800&auto=format&fit=crop', alt: 'Fishermen sailing a boat on Lake Victoria at Kisumu, Kenya' },
            ].map((v, i) => (
              <a key={i} href={v.href} className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
                <img src={v.img} alt={v.alt} className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">{v.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#f97316]">{v.place}</p>
                  <p className="mt-3 text-sm text-slate-600">{v.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a8a]">View offers <ArrowRight className="h-4 w-4" /></span>
                </div>
              </a>
            ))}
            <button onClick={() => go('safari')} className="group relative isolate flex min-h-[20rem] flex-col items-start justify-end overflow-hidden rounded-2xl bg-[#14532d] p-8 text-left text-white shadow-sm transition hover:shadow-lg">
              <img src="https://images.unsplash.com/photo-1599921777960-ac7c40d1bc60?q=80&w=800&auto=format&fit=crop" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#14532d]/95 via-[#14532d]/75 to-[#1e3a8a]/40" />
              <span className="text-xs font-bold uppercase tracking-wide text-orange-300">All operators</span>
              <h3 className="mt-2 text-2xl font-extrabold">See all offers</h3>
              <p className="mt-3 text-sm text-white/85">Safaris, Kilimanjaro climbs, hotels, car hire and more. Free to ask, no payment now.</p>
              <span className="mt-6 inline-flex items-center gap-1 rounded-full bg-white px-5 py-2 text-sm font-bold text-[#1e3a8a]">Browse listings <ArrowRight className="h-4 w-4" /></span>
            </button>
          </div>
        </div>
      </div>
          <div className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-2xl font-extrabold text-slate-900">Scan with your phone</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <img src="/osare-qr-travellers.png" alt="Scan to send a free safari request" className="mx-auto h-44 w-44" />
              <p className="mt-3 font-bold text-slate-900">Planning a trip?</p>
              <p className="text-sm text-slate-500">Scan to send a free request</p>
            </div>
            <div>
              <img src="/osare-qr-join-partners.png" alt="Scan to join OSARE as a vendor" className="mx-auto h-44 w-44" />
              <p className="mt-3 font-bold text-slate-900">Own a safari business?</p>
              <p className="text-sm text-slate-500">Scan to join free. No monthly fee.</p>
            </div>
          </div>
        </div>
      </div>
      {testimonials.length > 0 && (
        <div className="bg-slate-50 py-16">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <h2 className="text-3xl font-extrabold text-slate-900">What people say</h2>
            <div className="mt-10 grid gap-6">
              {testimonials.map((t, i) => (
                <div key={i} className="rounded-2xl bg-white p-8 shadow-md border border-slate-200 text-left">
                  <div className="text-5xl font-serif text-[#f97316] leading-none">&ldquo;</div>
                  <p className="mt-2 text-lg text-slate-700 italic">{t.quote}</p>
                  <p className="mt-6 font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
function Dashboard() {
  const [stats, setStats] = useState(null)
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const markPaid = async (code) => {
    try {
      const res = await fetch('/api/leads/mark-paid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      })
      if (!res.ok) { toast.error('Could not mark as paid'); return }
      toast.success(`${code} marked as paid`)
      load()
    } catch (e) { toast.error('Could not mark as paid') }
  }

  const load = async () => {
    setLoading(true)
    try {
      const [s, l] = await Promise.all([
        fetch('/api/stats').then((r) => r.json()),
        fetch('/api/leads').then((r) => r.json()),
      ])
      setStats(s)
      setLeads(Array.isArray(l) ? l : [])
    } catch (e) {
      toast.error('Failed to load dashboard')
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { load() }, [])
  if (loading || !stats) return <div className="flex justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-slate-400" /></div>

  const cards = [
    { label: 'Total Listings', value: stats.totalListings, icon: <Compass className="h-6 w-6" />, gradient: 'from-[#1e3a8a] to-[#3b82f6]' },
    { label: 'Booking Leads', value: stats.totalLeads, icon: <MessageCircle className="h-6 w-6" />, gradient: 'from-[#f97316] to-[#fb923c]' },
    { label: 'Est. Commission (5%)', value: `$${stats.estRevenueUSD}`, icon: <Percent className="h-6 w-6" />, gradient: 'from-[#10b981] to-[#34d399]' },
    { label: 'Safari / Local', value: `${stats.safariCount} / ${stats.localCount}`, icon: <Users className="h-6 w-6" />, gradient: 'from-[#8b5cf6] to-[#a78bfa]' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-2xl bg-gradient-to-r from-[#1e3a8a] to-[#f97316] p-8 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold">Vendor Revenue Dashboard</h1>
              <p className="mt-1 text-white/85">Track booking leads and estimated commission revenue.</p>
            </div>
            <Button variant="secondary" onClick={load} className="gap-2 bg-white text-[#1e3a8a] hover:bg-slate-100">
              Refresh
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <div key={i} className={`rounded-2xl bg-gradient-to-br ${c.gradient} p-5 text-white shadow-md transition-transform hover:scale-[1.02]`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white/85">{c.label}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">{c.icon}</span>
              </div>
              <p className="mt-4 text-3xl font-extrabold">{c.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader><CardTitle className="text-base text-[#1e3a8a]">Leads by category</CardTitle></CardHeader>
            <CardContent className="h-72">
              {stats.leadsByCategory?.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.leadsByCategory}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={60} />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {stats.leadsByCategory.map((e, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : <EmptyChart />}
            </CardContent>
          </Card>
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader><CardTitle className="text-base text-[#f97316]">Safari vs Local leads</CardTitle></CardHeader>
            <CardContent className="h-72">
              {stats.totalLeads ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[{ name: 'Safari', value: stats.leadsByType.safari }, { name: 'Local', value: stats.leadsByType.local }]}
                      dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label
                    >
                      <Cell fill="#f97316" />
                      <Cell fill="#1e3a8a" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : <EmptyChart />}
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <RecentLeads leads={leads} showVendorColumn onMarkPaid={markPaid} />
        </div>
      </div>
    </div>
  )
}
function EmptyChart() {
  return <div className="flex h-full items-center justify-center text-sm text-slate-400">No lead data yet</div>
}
const EMPTY_FORM = {
  type: 'safari', category: 'Safari Package', title: '', vendor: '', vendorOffice: '',
  location: '', mapLink: '', description: '', includes: '', priceValue: '', currency: 'USD',
  priceLabel: '', offPeakValue: '', offPeakLabel: '', season: '', image: '', keywords: '', vendorWebsite: ''
}
function Admin() {
  const [listings, setListings] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const load = async () => {
    const data = await fetch('/api/listings').then((r) => r.json())
    setListings(Array.isArray(data) ? data : [])
  }
  useEffect(() => { load() }, [])
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const submit = async () => {
    if (!form.title) { toast.error('Title is required'); return }
    setSaving(true)
    try {
            const res = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        toast.error(data.error || 'Failed to add listing')
        return
      }
      toast.success('Listing added')
      setForm(EMPTY_FORM)
      load()
    } catch (e) { toast.error('Failed to add listing') }
    finally { setSaving(false) }
  }
  const remove = async (id) => {
    await fetch(`/api/listings/${id}`, { method: 'DELETE' })
    toast.success('Listing removed')
    load()
  }
  const toggleVerified = async (item) => {
    try {
      await fetch('/api/verify-vendor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, isVerified: !item.isVerified })
      })
      toast.success(!item.isVerified ? 'Marked as verified' : 'Verification removed')
      load()
    } catch (e) {
      toast.error('Could not update verification')
    }
  }
  const cycleStatus = async (item) => {
    const order = ['PENDING', 'APPROVED', 'MISMATCH']
    const next = order[(order.indexOf(item.priceStatus) + 1) % order.length]
    try {
      await fetch('/api/verify-vendor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, priceStatus: next })
      })
      toast.success(`Price status set to ${next}`)
      load()
    } catch (e) {
      toast.error('Could not update price status')
    }
  }
  const seed = async () => {
    setSeeding(true)
    try {
      const res = await fetch('/api/seed', { method: 'POST' })
      const data = await res.json()
      toast.success(`Seeded ${data.inserted} sample listings`)
      load()
    } catch (e) { toast.error('Seed failed') }
    finally { setSeeding(false) }
  }
  const cats = form.type === 'safari' ? SAFARI_CATS.filter((c) => c !== 'All') : LOCAL_CATS.filter((c) => c !== 'All')
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Admin — Manage Listings</h1>
          <p className="text-slate-500">Add vendor listings for the Safari or Local tiers.</p>
        </div>
        <Button variant="outline" onClick={seed} disabled={seeding} className="gap-2">
          {seeding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Reset & load sample data
        </Button>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <Card className="border-slate-200 lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Add a listing</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">Tier</Label>
                <Select value={form.type} onValueChange={(v) => { set('type', v); set('category', (v === 'safari' ? SAFARI_CATS : LOCAL_CATS)[1]) }}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="safari">Safari / Tourism</SelectItem>
                    <SelectItem value="local">Local Transit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Category</Label>
                <Select value={form.category} onValueChange={(v) => set('category', v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{cats.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <Field label="Title" v={form.title} on={(v) => set('title', v)} />
            <Field label="Vendor" v={form.vendor} on={(v) => set('vendor', v)} />
            <Field label="Vendor office" v={form.vendorOffice} on={(v) => set('vendorOffice', v)} />
            <Field label="Location" v={form.location} on={(v) => set('location', v)} />
            <Field label="Map link" v={form.mapLink} on={(v) => set('mapLink', v)} />
            <div>
              <Label className="text-xs">Description</Label>
              <Textarea value={form.description} onChange={(e) => set('description', e.target.value)} rows={3} />
            </div>
            <Field label="Includes (comma separated)" v={form.includes} on={(v) => set('includes', v)} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Price value (number)" v={form.priceValue} on={(v) => set('priceValue', v)} />
              <div>
                <Label className="text-xs">Currency</Label>
                <Select value={form.currency} onValueChange={(v) => set('currency', v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="KES">KES</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Price label" v={form.priceLabel} on={(v) => set('priceLabel', v)} ph="$350" />
              <Field label="Off-peak label" v={form.offPeakLabel} on={(v) => set('offPeakLabel', v)} ph="$280" />
            </div>
            <Field label="Season note" v={form.season} on={(v) => set('season', v)} ph="Low season: Apr-Jun" />
            <Field label="Image URL" v={form.image} on={(v) => set('image', v)} />
            <Field label="Keywords (comma separated)" v={form.keywords} on={(v) => set('keywords', v)} />
            <Button onClick={submit} disabled={saving} className="w-full gap-2 bg-[#1e3a8a] text-white hover:bg-[#1e40af]">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Add listing
            </Button>
          </CardContent>
        </Card>
        <Card className="border-slate-200 lg:col-span-3">
          <CardHeader><CardTitle className="text-base">All listings ({listings.length})</CardTitle></CardHeader>
          <CardContent>
            <div className="max-h-[640px] overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Tier</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Verified</TableHead>
                    <TableHead>Price Status</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {listings.map((l) => (
                    <TableRow key={l.id}>
                      <TableCell>
                        <p className="font-medium">{l.title}</p>
                        <p className="text-xs text-slate-400">{l.vendor}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={l.type === 'safari' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}>{l.type}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{l.priceLabel}</TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant={l.isVerified ? 'default' : 'outline'}
                          onClick={() => toggleVerified(l)}
                          className={l.isVerified ? 'gap-1 bg-emerald-600 hover:bg-emerald-700' : 'gap-1'}
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {l.isVerified ? 'Verified' : 'Unverified'}
                        </Button>
                      </TableCell>
                      <TableCell>
                        <button onClick={() => cycleStatus(l)} className="cursor-pointer">
                          <StatusBadgePrice status={l.priceStatus} />
                        </button>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="icon" variant="ghost" onClick={() => remove(l.id)} className="text-red-500 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {listings.length === 0 && <p className="py-10 text-center text-slate-400">No listings yet. Click "Reset & load sample data".</p>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
function StatusBadgePrice({ status }) {
  const map = {
    APPROVED: 'bg-emerald-100 text-emerald-700',
    MISMATCH: 'bg-red-100 text-red-700',
    PENDING: 'bg-amber-100 text-amber-700',
  }
  return (
    <Badge variant="secondary" className={map[status] || map.PENDING}>
      {status || 'PENDING'}
    </Badge>
  )
}
function Field({ label, v, on, ph }) {
  return (
    <div>
      <Label className="text-xs">{label}</Label>
      <Input value={v} onChange={(e) => on(e.target.value)} placeholder={ph} />
    </div>
  )
}
function VendorAuth({ onAuth }) {
  const [mode, setMode] = useState('login')
  const [f, setF] = useState({ name: '', company: '', email: '', phone: '', password: '', agreementAccepted: false })
  const [loading, setLoading] = useState(false)
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }))
  const submit = async () => {
    if (!f.email || !f.password) { toast.error('Email and password are required'); return }
    setLoading(true)
    try {
      const res = await fetch(`/api/auth/${mode === 'login' ? 'login' : 'register'}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f)
      })
      const data = await res.json()
      if (!res.ok) { toast.error(data.error || 'Failed'); return }
      toast.success(mode === 'login' ? 'Welcome back!' : 'Account created!')
      onAuth(data.token, data.vendor)
    } catch (e) { toast.error('Something went wrong') }
    finally { setLoading(false) }
  }
  return (
    <div className="mx-auto max-w-md px-5 py-16">
      <div className="mb-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1e3a8a] to-[#f97316] text-white"><Building2 className="h-7 w-7" /></span>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Vendor Portal</h1>
        <p className="text-sm text-slate-500">List your services and track your enquiries. Free to be listed, no monthly fee.</p>
      </div>
      <Card className="border-slate-200">
        <CardContent className="p-6">
          <Tabs value={mode} onValueChange={setMode}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
            <TabsContent value="login" className="mt-4 space-y-3">
              <Field label="Email" v={f.email} on={(v) => set('email', v)} ph="you@company.com" />
              <div>
                <Label className="text-xs">Password</Label>
                <Input type="password" value={f.password} onChange={(e) => set('password', e.target.value)} />
              </div>
            </TabsContent>
            <TabsContent value="register" className="mt-4 space-y-3">
              <Field label="Your name" v={f.name} on={(v) => set('name', v)} />
              <Field label="Company / operator name" v={f.company} on={(v) => set('company', v)} />
              <Field label="Email" v={f.email} on={(v) => set('email', v)} ph="you@company.com" />
              <Field label="Phone (WhatsApp)" v={f.phone} on={(v) => set('phone', v)} ph="2547..." />
              <div>
                <Label className="text-xs">Password</Label>
                <Input type="password" value={f.password} onChange={(e) => set('password', e.target.value)} />
              </div>
            </TabsContent>
            {mode === 'register' && (
              <div className="mt-4 flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                <input
                  type="checkbox"
                  id="agreement"
                  checked={f.agreementAccepted}
                  onChange={(e) => set('agreementAccepted', e.target.checked)}
                  className="mt-0.5"
                />
                <label htmlFor="agreement">
                  I agree to the{' '}
                  <Link href="/terms" target="_blank" className="underline text-[#1e3a8a] font-medium">
                    Vendor Terms &amp; Commission Agreement
                  </Link>{' '}
                  (commission on confirmed bookings, payable within 7 days).
                </label>
              </div>
            )}
            <Button onClick={submit} disabled={loading} className="mt-4 w-full gap-2 bg-[#1e3a8a] text-white hover:bg-[#1e40af]">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {mode === 'login' ? 'Login' : 'Create vendor account'}
            </Button>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
function VendorPortal({ token, vendor, onAuth, onLogout }) {
  const [listings, setListings] = useState([])
  const [stats, setStats] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const authHeaders = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
  const load = useCallback(async () => {
    if (!token) return
    try {
      const [l, s] = await Promise.all([
        fetch('/api/my-listings', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
        fetch('/api/my-stats', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
      ])
      setListings(Array.isArray(l) ? l : [])
      setStats(s && !s.error ? s : null)
    } catch (e) { /* ignore */ }
  }, [token])
  useEffect(() => { if (vendor) load() }, [vendor, load])
  if (!vendor) return <VendorAuth onAuth={onAuth} />
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const cats = form.type === 'safari' ? SAFARI_CATS.filter((c) => c !== 'All') : LOCAL_CATS.filter((c) => c !== 'All')
  const submit = async () => {
    if (!form.title) { toast.error('Title is required'); return }
    setSaving(true)
    try {
      const res = await fetch('/api/listings', { method: 'POST', headers: authHeaders, body: JSON.stringify(form) })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        toast.error(data.error || 'Failed to add listing')
        return
      }
      toast.success('Listing published')
      setForm(EMPTY_FORM)
      load()
    } catch (e) { toast.error('Failed to add listing') }
    finally { setSaving(false) }
  }
  const remove = async (id) => {
    await fetch(`/api/listings/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    toast.success('Listing removed')
    load()
  }
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Welcome, {vendor.company || vendor.name || vendor.email}</h1>
          <p className="text-slate-500">Manage your listings and track booking leads.</p>
        </div>
        <Button variant="outline" onClick={onLogout}>Log out</Button>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <StatCard label="My Listings" value={stats?.listings ?? listings.length} icon={<Compass className="h-5 w-5" />} color="#1e3a8a" />
        <StatCard label="Booking Leads" value={stats?.leads ?? 0} icon={<MessageCircle className="h-5 w-5" />} color="#f97316" />
        <StatCard label="Commission Owed" value={`$${stats?.commissionOwedUSD ?? 0}`} icon={<Percent className="h-5 w-5" />} color="#10b981" />
      </div>
      <Tabs defaultValue="listings" className="mt-8">
        <TabsList>
          <TabsTrigger value="listings">My Listings</TabsTrigger>
          <TabsTrigger value="add">Add Listing</TabsTrigger>
          <TabsTrigger value="leads">My Leads</TabsTrigger>
        </TabsList>
        <TabsContent value="listings" className="mt-5">
          <Card className="border-slate-200">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
  <TableRow><TableHead>Title</TableHead><TableHead>Tier</TableHead><TableHead>Price</TableHead><TableHead>Phone</TableHead><TableHead></TableHead></TableRow>
</TableHeader>
<TableBody>
  {listings.map((l) => (
    <TableRow key={l.id}>
      <TableCell className="font-medium">{l.title}</TableCell>
      <TableCell><Badge variant="secondary" className={l.type === 'safari' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}>{l.type}</Badge></TableCell>
      <TableCell>{l.priceLabel}</TableCell>
      <TableCell><VerifyPhoneButton listingId={l.id} isVerified={l.isVerified} /></TableCell>
      <TableCell className="text-right"><Button size="icon" variant="ghost" onClick={() => remove(l.id)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></Button></TableCell>
    </TableRow>
  ))}
</TableBody>
              </Table>
              {listings.length === 0 && <p className="py-10 text-center text-slate-400">No listings yet. Use the "Add Listing" tab.</p>}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="add" className="mt-5">
          <Card className="border-slate-200">
            <CardContent className="grid gap-3 p-6 md:grid-cols-2">
              <div>
                <Label className="text-xs">Tier</Label>
                <Select value={form.type} onValueChange={(v) => { set('type', v); set('category', (v === 'safari' ? SAFARI_CATS : LOCAL_CATS)[1]) }}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="safari">Safari / Tourism</SelectItem><SelectItem value="local">Local Transit</SelectItem></SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Category</Label>
                <Select value={form.category} onValueChange={(v) => set('category', v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{cats.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <Field label="Title" v={form.title} on={(v) => set('title', v)} />
              <Field label="Location" v={form.location} on={(v) => set('location', v)} />
              <Field label="Map link" v={form.mapLink} on={(v) => set('mapLink', v)} />
              <Field label="Vendor office" v={form.vendorOffice} on={(v) => set('vendorOffice', v)} />
              <Field label="Website (optional)" v={form.vendorWebsite} on={(v) => set('vendorWebsite', v)} ph="yourcompany.com" />
              <div className="md:col-span-2">
                <Label className="text-xs">Description</Label>
                <Textarea value={form.description} onChange={(e) => set('description', e.target.value)} rows={3} />
              </div>
              <Field label="Includes (comma separated)" v={form.includes} on={(v) => set('includes', v)} />
              <Field label="Keywords (comma separated)" v={form.keywords} on={(v) => set('keywords', v)} />
              <Field label="Price value (number)" v={form.priceValue} on={(v) => set('priceValue', v)} />
              <div>
                <Label className="text-xs">Currency</Label>
                <Select value={form.currency} onValueChange={(v) => set('currency', v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="USD">USD ($)</SelectItem><SelectItem value="KES">KES</SelectItem></SelectContent>
                </Select>
              </div>
              <Field label="Price label" v={form.priceLabel} on={(v) => set('priceLabel', v)} ph="$350" />
              <Field label="Off-peak label" v={form.offPeakLabel} on={(v) => set('offPeakLabel', v)} ph="$280" />
              <Field label="Season note" v={form.season} on={(v) => set('season', v)} />
              <Field label="Image URL" v={form.image} on={(v) => set('image', v)} />
              <div className="md:col-span-2">
                <Button onClick={submit} disabled={saving} className="w-full gap-2 bg-[#c2410c] text-white hover:bg-[#9a3412]">
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Publish listing
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="leads" className="mt-5">
          <RecentLeads leads={stats?.recentLeads || []} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
function AdminGate({ children }) {
  const [authed, setAuthed] = useState(false)
  const [checked, setChecked] = useState(false)
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const ok = sessionStorage.getItem('osare_admin_ok') === 'true'
    setAuthed(ok)
    setChecked(true)
  }, [])

  const submit = async () => {
    if (!password) return
    setLoading(true)
    try {
      const res = await fetch('/api/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      const data = await res.json()
      if (data.success) {
        sessionStorage.setItem('osare_admin_ok', 'true')
        setAuthed(true)
      } else {
        toast.error(data.error || 'Incorrect password')
      }
    } catch (e) {
      toast.error('Could not verify password')
    } finally {
      setLoading(false)
    }
  }

  if (!checked) return null
  if (!authed) {
    return (
      <div className="mx-auto max-w-sm px-5 py-24 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1e3a8a] to-[#f97316] text-white">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900">Staff Access Only</h1>
        <p className="mt-1 text-sm text-slate-500">Enter the admin password to continue.</p>
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Password"
          className="mt-5"
        />
        <Button onClick={submit} disabled={loading} className="mt-3 w-full gap-2 bg-[#1e3a8a] text-white hover:bg-[#1e40af]">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Unlock
        </Button>
      </div>
    )
  }
  return children
}
const OSARE_WHATSAPP = '254758378729'

function VerifyPhoneButton({ listingId, isVerified, title }) {
  if (isVerified) {
    return (
      <Badge variant="secondary" className="gap-1 bg-emerald-100 text-emerald-700">
        <ShieldCheck className="h-3 w-3" /> Verified
      </Badge>
    )
  }

  const text = `Hello OSARE, please verify my listing${title ? `: ${title}` : ''}. (Listing ID: ${String(listingId).slice(0, 8)})`
  const href = `https://wa.me/${OSARE_WHATSAPP}?text=${encodeURIComponent(text)}`

  return (
    <Button
      size="sm"
      variant="outline"
      onClick={() => window.open(href, '_blank', 'noopener,noreferrer')}
      className="h-8 gap-1 text-xs"
    >
      <ShieldCheck className="h-3 w-3" />
      Verify on WhatsApp
    </Button>
  )
}
function StatCard({ label, value, icon, color }) {
  return (
    <Card className="border-slate-200">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">{label}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg text-white" style={{ backgroundColor: color }}>{icon}</span>
        </div>
        <p className="mt-3 text-3xl font-extrabold text-slate-900">{value}</p>
      </CardContent>
    </Card>
  )
}
function App() {
  const [view, setView] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [pendingQuery, setPendingQuery] = useState('')
  const [token, setToken] = useState(null)
  const [vendor, setVendor] = useState(null)
  useEffect(() => {
    fetch('/api/listings').then((r) => r.json()).then((data) => {
      if (!Array.isArray(data) || data.length === 0) {
        fetch('/api/seed', { method: 'POST' })
      }
    }).catch(() => {})
  }, [])
  useEffect(() => {
    const t = typeof window !== 'undefined' ? localStorage.getItem('osare_token') : null
    if (t) {
      setToken(t)
      fetch('/api/auth/me', { headers: { Authorization: `Bearer ${t}` } })
        .then((r) => r.ok ? r.json() : null)
        .then((d) => { if (d?.vendor) setVendor(d.vendor); else { localStorage.removeItem('osare_token'); setToken(null) } })
        .catch(() => {})
    }
  }, [])
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const v = params.get('view')    
    if (['safari', 'local', 'about', 'vendor'].includes(v)) setView(v)
  }, [])
  const onAuth = (t, v) => {
    setToken(t); setVendor(v)
    if (typeof window !== 'undefined') localStorage.setItem('osare_token', t)
  }
  const onLogout = () => {
    setToken(null); setVendor(null)
    if (typeof window !== 'undefined') localStorage.removeItem('osare_token')
    toast.success('Logged out')
  }
  const go = (v, query = '') => {
    setPendingQuery(query)
    setView(v)
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-center" richColors />
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <button onClick={() => go('home')} className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#1e3a8a] to-[#f97316] text-white"><Compass className="h-5 w-5" /></span>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">OSARE</span>
          </button>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <button
                key={n.key}
                onClick={() => go(n.key)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${view === n.key ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                {n.label}
              </button>
            ))}
          </nav>
                    <a href="/guides" className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 md:block">
            Guides
          </a>
          <a href="/blog" className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 md:block">
            Blog
          </a>
          <div className="hidden items-center gap-3 md:flex">
  <button onClick={() => go('vendor')} className="text-sm font-medium text-slate-600 hover:text-slate-900">
    Vendor Login
  </button>
  <Button onClick={() => go('safari')} className="gap-2 bg-[#c2410c] text-white hover:bg-[#9a3412]">
    Explore <ArrowRight className="h-4 w-4" />
  </Button>
</div>
          <button className="md:hidden" onClick={() => setMobileOpen((o) => !o)}>
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white md:hidden">
            {NAV.map((n) => (
              <button key={n.key} onClick={() => go(n.key)} className={`block w-full px-5 py-3 text-left text-sm font-medium ${view === n.key ? 'bg-slate-100 text-slate-900' : 'text-slate-600'}`}>
                {n.label}
              </button>
            ))}
                      <a href="/guides" className="block w-full px-5 py-3 text-left text-sm font-medium text-slate-600">Guides</a>
            <a href="/blog" className="block w-full px-5 py-3 text-left text-sm font-medium text-slate-600">Blog</a>
          </div>
        )}
      </header>
         {['home', 'safari', 'local', 'about'].includes(view) && <AdSense />}
      {view === 'home' && <Home go={go} />}
      {view === 'safari' && <TierExplorer type="safari" key={'safari' + pendingQuery} />}
      {view === 'local' && <LocalRoutesExplorer />}
      {view === 'about' && <AboutView />}
      {view === 'dashboard' && <AdminGate><Dashboard /></AdminGate>}
      {view === 'vendor' && <VendorPortal token={token} vendor={vendor} onAuth={onAuth} onLogout={onLogout} />}
      {view === 'admin' && <AdminGate><Admin /></AdminGate>}
      <footer className="border-t border-slate-200 bg-slate-900 py-10 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#1e3a8a] to-[#f97316] text-white"><Compass className="h-4 w-4" /></span>
              <span className="text-lg font-extrabold text-white">OSARE</span>
            </div>
            <p className="mt-3 text-sm text-slate-400">East Africa Safari Routes & Transit Hub. Free information for tourists & locals.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white">Platform</h4>
<ul className="mt-3 space-y-2 text-sm">
  <li><button onClick={() => go('safari')} className="hover:text-white">Safari & Tourism</button></li>
  <li><button onClick={() => go('local')} className="hover:text-white">Local Commute</button></li>
  <li><button onClick={() => go('about')} className="hover:text-white">About OSARE</button></li>
  <li><a href="/how-it-works" className="hover:text-white">How It Works</a></li>
    <li><a href="/guides" className="hover:text-white">Travel Guides</a></li>
  <li><a href="/blog" className="hover:text-white">Blog</a></li>
</ul>
</div>
         <div>
  <h4 className="font-semibold text-white">Vendors</h4>
  <ul className="mt-3 space-y-2 text-sm">
    <li><button onClick={() => go('vendor')} className="hover:text-white">Become a Partner</button></li>
    <li className="text-slate-400">Free listing, no monthly fee</li>
  </ul>
</div>
<div>
  <h4 className="font-semibold text-white">Legal</h4>
  <ul className="mt-3 space-y-2 text-sm">
    <li><a href="/vendor-agreement" className="hover:text-white">Vendor Agreement</a></li>
    <li><a href="/terms-of-use" className="hover:text-white">Terms of Use</a></li>
    <li><a href="/privacy-policy" className="hover:text-white">Privacy Policy</a></li>
    <li><a href="/cookie-policy" className="hover:text-white">Cookie Policy</a></li>
  </ul>
</div>
          <div>
            <h4 className="font-semibold text-white">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#25d366]" /> +254 758 378 729</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#25d366]" /> +254 707 618 213</li>
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> <span>Plaza Building, Oginga Odinga Street, Kisumu 40100, Kenya</span></li>
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <a href="https://x.com/osaresson" target="_blank" rel="noopener noreferrer" aria-label="X" className="text-slate-400 hover:text-white">
                <XIcon className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61593524609763" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-slate-400 hover:text-white">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/company/142404145/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-400 hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.tiktok.com/@osaressonnakinsson" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-slate-400 hover:text-white">
                <TikTokIcon className="h-5 w-5" />
              </a>
        <a href="https://www.youtube.com/channel/UCuGcuNyF62nUqzJY7XVe65g" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-slate-400 hover:text-white">
  <Youtube className="h-5 w-5" />
</a>
        <a href="https://www.threads.com/@nakinsonosareson" target="_blank" rel="noopener noreferrer" aria-label="Threads" className="text-slate-400 hover:text-white">
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
  <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.68 1.293 2.858 3.13 3.502 5.462l-2.4.664c-1.02-3.687-3.4-5.573-7.06-5.607-2.85.02-5.014.919-6.437 2.672-1.339 1.65-2.031 4.031-2.058 7.075.027 3.044.72 5.425 2.058 7.075 1.423 1.753 3.587 2.653 6.437 2.673 2.573-.018 4.293-.629 5.75-2.045 1.65-1.605 1.616-3.583 1.097-4.797-.307-.72-.865-1.32-1.618-1.756-.192 1.352-.628 2.437-1.302 3.24-.897 1.07-2.174 1.653-3.799 1.688-1.213.026-2.373-.264-3.271-.816-1.061-.652-1.68-1.633-1.742-2.762-.06-1.1.371-2.117 1.216-2.868.808-.72 1.965-1.136 3.348-1.204.996-.05 1.928.005 2.79.163-.114-.687-.35-1.24-.71-1.647-.5-.567-1.281-.857-2.324-.865h-.03c-.837 0-1.964.23-2.685 1.324l-2.038-1.383c.966-1.466 2.567-2.274 4.507-2.274h.038c3.288.023 5.246 2.032 5.44 5.53.11.05.22.1.327.155 1.526.78 2.643 1.965 3.229 3.428.813 2.03.888 5.338-1.86 7.995-1.876 1.816-4.15 2.635-7.373 2.658z"/>
</svg>
</a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">© 2026 OSARE — easafariroutes.com. All rights reserved.</p>
      </footer>
    </div>
  )
}
export default App
