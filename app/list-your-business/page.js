import ListBusinessForm from '@/components/ListBusinessForm'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'List Your Company | OSARE East Africa Safari Vendors',
  description: 'List your tour, safari, hotel or transport business on OSARE for free. No monthly fee, and enquiries from travellers go directly to you.',
  path: '/list-your-business',
})

export default function ListYourBusinessPage() {
  return (
    <div>
      <div className="bg-gradient-to-br from-[#1e3a8a] via-[#1e3a8a] to-[#f97316] px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">List Your Company on OSARE</h1>
          <p className="mt-4 text-lg text-white/90">Reach travellers planning trips to East Africa. Free to be listed, with no monthly fee.</p>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-[#1e3a8a]">Free listing</h3>
            <p className="mt-2 text-sm text-slate-600">No upfront cost and no monthly fee.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-[#1e3a8a]">Direct enquiries</h3>
            <p className="mt-2 text-sm text-slate-600">Travellers contact you directly, so you deal with them yourself.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-[#f97316]">Clear partnership</h3>
            <p className="mt-2 text-sm text-slate-600">You receive our Partnership Agreement in writing, with all terms. OSARE earns only when a booking is confirmed.</p>
          </div>
        </div>

        <div className="mt-10">
          <ListBusinessForm />
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Prefer email? Write to <a href="mailto:info@easafariroutes.com" className="underline text-[#1e3a8a]">info@easafariroutes.com</a>. See also <a href="/how-it-works" className="underline text-[#1e3a8a]">How It Works</a>.
        </p>
      </section>
    </div>
  )
}
