'use client'
import { useState } from 'react'
import { toast } from 'sonner'

const COUNTRIES = ['Kenya', 'Tanzania', 'Uganda', 'Rwanda', 'Burundi', 'DR Congo', 'Other']
const TYPES = ['Safari / tour operator', 'Hotel / lodge / camp', 'Transport / car hire', 'Travel agent', 'Other']

const inputClass = 'border border-slate-200 rounded-2xl p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]'

export default function ListBusinessForm() {
  const [f, setF] = useState({ company: '', person: '', email: '', phone: '', country: 'Kenya', type: TYPES[0], website: '', details: '' })
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const set = (k, v) => setF((c) => ({ ...c, [k]: v }))

  const submit = async () => {
    if (!f.company.trim() || !f.person.trim() || !f.email.trim() || !f.phone.trim()) {
      toast.error('Please fill in company name, your name, email and phone / WhatsApp')
      return
    }
    setSending(true)
    try {
      const message = [
        'LIST MY COMPANY REQUEST',
        `Company: ${f.company}`,
        `Business type: ${f.type}`,
        `Country: ${f.country}`,
        `Website / social page: ${f.website || '-'}`,
        `Details: ${f.details || '-'}`,
      ].join('\n')
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: f.person, email: f.email, phone: f.phone, message }),
      })
      if (!res.ok) throw new Error('failed')
      setDone(true)
      toast.success('Request received. We will contact you soon.')
    } catch (e) {
      toast.error('Could not send your request right now. Please email info@easafariroutes.com')
    } finally {
      setSending(false)
    }
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-2xl font-black text-slate-900">Thank you</h2>
        <p className="mt-3 text-slate-600">Your request has been received. We will contact you on the email or phone number you gave.</p>
        <a href="/safari" className="mt-6 inline-block rounded-xl bg-[#1e3a8a] px-6 py-3 font-bold text-white shadow transition-opacity hover:opacity-90">Browse the directory</a>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-black text-slate-900">Tell us about your company</h2>
      <div className="grid gap-4 mt-6">
        <input value={f.company} onChange={(e) => set('company', e.target.value)} className={inputClass} placeholder="Company name" />
        <input value={f.person} onChange={(e) => set('person', e.target.value)} className={inputClass} placeholder="Your name" />
        <input value={f.email} onChange={(e) => set('email', e.target.value)} className={inputClass} placeholder="Email address" type="email" />
        <input value={f.phone} onChange={(e) => set('phone', e.target.value)} className={inputClass} placeholder="Phone / WhatsApp (with country code)" />
        <div className="grid gap-4 sm:grid-cols-2">
          <select value={f.country} onChange={(e) => set('country', e.target.value)} className={inputClass}>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={f.type} onChange={(e) => set('type', e.target.value)} className={inputClass}>
            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <input value={f.website} onChange={(e) => set('website', e.target.value)} className={inputClass} placeholder="Website or Facebook / Instagram page (optional)" />
        <textarea value={f.details} onChange={(e) => set('details', e.target.value)} className={inputClass + ' h-32'} placeholder="What do you offer? (tours, destinations, prices, anything you want shown) — optional" />
      </div>
      <button onClick={submit} disabled={sending} className="mt-6 rounded-xl bg-gradient-to-r from-[#1e3a8a] to-[#f97316] px-6 py-3 font-bold text-white shadow transition-opacity hover:opacity-90 disabled:opacity-60">
        {sending ? 'Sending…' : 'Send my request'}
      </button>
    </div>
  )
}
