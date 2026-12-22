'use client'

import { useEffect, useState } from 'react'

function pct(v) {
  return `${(v * 100).toFixed(1)}%`
}

function shortPage(url, site) {
  if (!url) return ''
  return url.replace(/^https?:\/\/(www\.)?easafariroutes\.com/, '') || '/'
}

function Card({ label, value, note }) {
  return (
    <div className="rounded-xl border border-slate-200 border-t-4 border-blue-600 bg-white p-4 shadow-md">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-extrabold text-slate-900">{value}</p>
      {note ? <p className="mt-1 text-xs text-slate-500">{note}</p> : null}
    </div>
  )
}

function Table({ title, intro, rows, accent, withAdvice }) {
  return (
    <section className={`rounded-xl border border-slate-200 border-l-8 ${accent} bg-white p-5 shadow-md`}>
      <h2 className="text-lg font-bold text-blue-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{intro}</p>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">Nothing to show yet. More data will appear as the site gets more visitors.</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-2 pr-3">Search</th>
                <th className="py-2 pr-3">Page</th>
                <th className="py-2 pr-3 text-right">Seen</th>
                <th className="py-2 pr-3 text-right">Clicks</th>
                <th className="py-2 text-right">Position</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-slate-100 align-top">
                  <td className="py-2 pr-3 font-semibold text-slate-900">
                    {r.query}
                    {withAdvice && r.advice ? <div className="mt-1 text-xs font-normal text-slate-600">{r.advice}</div> : null}
                  </td>
                  <td className="py-2 pr-3 text-slate-600">{shortPage(r.page)}</td>
                  <td className="py-2 pr-3 text-right">{r.impressions}</td>
                  <td className="py-2 pr-3 text-right">{r.clicks}</td>
                  <td className="py-2 text-right">{r.position.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default function SearchOpportunitiesPage() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    fetch('/api/admin/osare-ai/search', { credentials: 'same-origin' })
      .then(async (res) => {
        const d = await res.json().catch(() => ({}))
        if (!alive) return
        if (!res.ok) setError(d.error || 'Something went wrong.')
        else setData(d)
      })
      .catch(() => alive && setError('Something went wrong.'))
      .finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [])

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <a href="/admin/osare-ai" className="text-sm font-semibold text-blue-700 underline">Back to OSARE AI</a>
        <h1 className="mt-2 text-2xl font-extrabold text-blue-900">Search opportunities</h1>
        <p className="mt-1 text-sm text-slate-600">
          What people searched on Google before they found you, and where a small change can bring more visitors.
          {data ? ` Last 28 days: ${data.range.startDate} to ${data.range.endDate}.` : ''}
        </p>
      </div>

      {loading ? <p className="text-slate-600">Loading...</p> : null}
      {error ? <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p> : null}

      {data ? (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <Card label="Clicks" value={data.totals.clicks} />
            <Card label="Times seen" value={data.totals.impressions} />
            <Card label="Click rate" value={pct(data.totals.ctr)} />
            <Card label="Average position" value={data.totals.position.toFixed(1)} note="1 is the top of Google" />
          </div>

          <Table
            title="Close to page one"
            intro="You already show up for these searches, but not high enough. A small improvement can bring clicks."
            rows={data.near}
            accent="border-amber-500"
            withAdvice
          />
          <Table
            title="Seen but never clicked"
            intro="Google shows your page for these searches, but nobody opens it. The title or description needs to fit the search better."
            rows={data.unseen}
            accent="border-red-500"
            withAdvice
          />
          <Table
            title="What already brings visitors"
            intro="Your best searches in the last 28 days. Keep these pages up to date."
            rows={data.winners}
            accent="border-emerald-600"
          />
        </>
      ) : null}
    </main>
  )
}
