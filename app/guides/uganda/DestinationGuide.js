import Link from 'next/link'
import GuideTripCta from '../GuideTripCta'
import GuideOffers from '@/components/GuideOffers'
import { buildFAQSchema } from '@/lib/seo'

export default function DestinationGuide({ d }) {
  const country = d.country || 'Uganda'
  const guideHref = d.guideHref || '/guides/uganda'
  const guideName = d.guideName || 'Uganda Travel Guide'
  const ctaNote =
    d.ctaNote ||
    'For visas, gorilla permit prices and general entry rules, see the main Uganda guide.'
  const photos = d.photos || []
  const faqSchema = d.faqs && d.faqs.length > 0 ? buildFAQSchema(d.faqs.map((f) => ({ question: f.q, answer: f.a }))) : null

  return (
    <main className="min-h-screen bg-stone-50">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-800 to-emerald-700 text-white">
        {d.heroImage && (
          <div className="absolute inset-0">
            <img
              src={d.heroImage}
              alt={d.heroAlt}
              className="h-full w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/40 to-green-950/20" />
          </div>
        )}

        <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <div className="max-w-4xl">
            <Link
              href={guideHref}
              className="text-sm font-semibold text-amber-300 hover:underline"
            >
              ← {guideName}
            </Link>

            <p className="mb-4 mt-5 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
              {d.kicker}
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              {d.name}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-green-50 sm:text-xl">
              {d.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/safari"
                className="rounded-full bg-amber-400 px-6 py-3 font-bold text-green-950 transition hover:bg-amber-300"
              >
                Find travel providers
              </Link>
              <a
                href="#plan"
                className="rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10"
              >
                Plan your visit
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick facts strip */}
      <section className="border-b border-green-100 bg-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {d.facts.map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <span className="text-3xl">{f.icon}</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  {f.title}
                </p>
                <p className="mt-1 text-sm font-semibold leading-6 text-gray-800">
                  {f.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Trips and stays: near the top, so readers see the operators first */}
        <div id="trips-stays" className="scroll-mt-6">
          <GuideOffers country={country} />
        </div>

        {/* Operators chosen by hand for this guide */}
        {d.vendors && d.vendors.length > 0 && (
          <section className="mb-14 rounded-3xl border border-amber-200 bg-amber-50 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-amber-950 sm:text-3xl">
              Book this trek with a vendor on OSARE
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-amber-900">
              These vendors list this kind of trip. Open a listing to see the
              details and send an enquiry.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {d.vendors.map((v) => (
                <Link
                  key={v.href}
                  href={v.href}
                  className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <h3 className="font-bold text-gray-900">{v.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{v.text}</p>
                  <p className="mt-3 text-sm font-semibold text-green-700">View listing →</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Overview with photo */}
        {d.overview && d.overview.length > 0 && (
          <section className="mb-14 grid items-center gap-8 md:grid-cols-2">
            <div>
              <SectionHeading icon="🌍" title={`About ${d.name}`} />
              <div className="mt-5 space-y-4 leading-8 text-gray-700">
                {d.overview.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
            {photos[0] && (
              <figure className="overflow-hidden rounded-3xl bg-white shadow-lg">
                <img
                  src={photos[0].src}
                  alt={photos[0].alt}
                  loading="lazy"
                  className="h-80 w-full object-cover md:h-96"
                />
                <figcaption className="px-5 py-3 text-sm font-semibold text-green-950">
                  {photos[0].caption}
                </figcaption>
              </figure>
            )}
          </section>
        )}

        {/* Highlights */}
        {d.highlights && d.highlights.length > 0 && (
          <section className="mb-14">
            <SectionHeading
              icon="⭐"
              title="Highlights"
              description={d.highlightsIntro}
            />
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {d.highlights.map((h) => (
                <InfoCard
                  key={h.title}
                  icon={h.icon}
                  title={h.title}
                  text={h.text}
                  color={h.color || 'green'}
                />
              ))}
            </div>
          </section>
        )}

        {/* Activities */}
        <section className="mb-14">
          <SectionHeading
            icon="🧭"
            title="What to Do"
            description={d.activitiesIntro}
          />

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {d.activities.map((a) => (
              <InfoCard
                key={a.title}
                icon={a.icon}
                title={a.title}
                text={a.text}
                color={a.color}
              />
            ))}
          </div>
        </section>

        {/* Photos */}
        {photos.length > (d.overview ? 1 : 0) && (
          <section className="mb-14">
            <SectionHeading icon="📸" title={`${d.name} in Pictures`} />

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.slice(d.overview ? 1 : 0).map((p) => (
                <PhotoCard key={p.src} src={p.src} alt={p.alt} caption={p.caption} />
              ))}
            </div>
          </section>
        )}

        {/* Wildlife */}
        {d.wildlife && d.wildlife.length > 0 && (
          <section className="mb-14 rounded-3xl bg-white p-8 shadow-sm sm:p-10">
            <SectionHeading
              icon="🦁"
              title={d.wildlifeTitle || 'Wildlife You May See'}
              description={d.wildlifeIntro}
            />
            <div className="mt-6 flex flex-wrap gap-3">
              {d.wildlife.map((w) => (
                <span
                  key={w}
                  className="rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-900"
                >
                  {w}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Itinerary */}
        {d.itinerary && d.itinerary.days && d.itinerary.days.length > 0 && (
          <section className="mb-14">
            <SectionHeading
              icon="🗺️"
              title={d.itinerary.title}
              description={d.itinerary.intro}
            />
            <ol className="mt-6 space-y-4">
              {d.itinerary.days.map((day, i) => (
                <li
                  key={day.title}
                  className="flex gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-800 font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-gray-900">{day.title}</h3>
                    <p className="mt-1 leading-7 text-gray-700">{day.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Practical */}
        <section id="plan" className="mb-14 scroll-mt-20">
          <SectionHeading
            icon="🗓️"
            title="Planning Your Visit"
            description="Practical information for getting there and choosing when to go."
          />

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <InfoCard
              icon="☀️"
              title="Best Time to Visit"
              text={d.bestTime}
              color="amber"
            />
            <InfoCard
              icon="🚙"
              title="Getting There"
              text={d.gettingThere}
              color="blue"
            />
            {d.stay && (
              <InfoCard icon="🛏️" title="Where to Stay" text={d.stay} color="purple" />
            )}
            {d.costs && (
              <InfoCard icon="💵" title="Costs and Permits" text={d.costs} color="red" />
            )}
          </div>

          {d.tips && d.tips.length > 0 && (
            <div className="mt-6 rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900">Good to know</h3>
              <ul className="mt-4 space-y-3">
                {d.tips.map((t) => (
                  <li key={t} className="flex gap-3 leading-7 text-gray-700">
                    <span className="text-green-700">✔</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* FAQ */}
        {d.faqs && d.faqs.length > 0 && (
          <section className="mb-14">
            <SectionHeading icon="❓" title="Frequently Asked Questions" />
            <div className="mt-6 space-y-3">
              {d.faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-green-100 bg-white p-5 shadow-sm"
                >
                  <summary className="cursor-pointer font-bold text-gray-900">
                    {f.q}
                  </summary>
                  <p className="mt-3 leading-7 text-gray-700">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related */}
        {d.related && d.related.length > 0 && (
          <section className="mb-14">
            <SectionHeading icon="🔗" title="Keep Exploring" />
            <div className="mt-6 flex flex-wrap gap-3">
              {d.related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="rounded-full border border-green-200 bg-white px-5 py-2 font-semibold text-green-900 shadow-sm transition hover:bg-green-50"
                >
                  {r.label}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Plan CTA */}
        <section className="mb-14 rounded-3xl bg-green-950 p-8 text-white sm:p-10">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">
            Plan your trip
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Ready to plan {d.name}?
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-green-100">
            Compare tourism businesses and send an enquiry on WhatsApp. {ctaNote}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/safari"
              className="rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-green-950 hover:bg-amber-300"
            >
              Find Travel Providers
            </Link>

            <Link
              href={guideHref}
              className="rounded-xl border border-white/30 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              {guideName}
            </Link>
          </div>
        </section>

        <GuideTripCta country={country} links={d.links} offers={false} />

        {/* Navigation */}
        <section className="border-t pt-8">
          <Link
            href={guideHref}
            className="font-semibold text-green-700 transition hover:text-green-900 hover:underline"
          >
            ← Back to {guideName}
          </Link>
        </section>
      </div>
    </main>
  )
}

function SectionHeading({ icon, title, description }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="text-3xl">{icon}</span>

        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          {title}
        </h2>
      </div>

      {description && (
        <p className="mt-3 max-w-3xl leading-7 text-gray-600">
          {description}
        </p>
      )}
    </div>
  )
}

function InfoCard({ icon, title, text, color }) {
  const colors = {
    green: 'border-green-200 bg-green-50',
    amber: 'border-amber-200 bg-amber-50',
    blue: 'border-sky-200 bg-sky-50',
    red: 'border-red-200 bg-red-50',
    purple: 'border-purple-200 bg-purple-50',
  }

  return (
    <article
      className={`rounded-2xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
        colors[color] || colors.green
      }`}
    >
      <div className="text-3xl">{icon}</div>

      <h3 className="mt-4 text-xl font-bold text-gray-900">{title}</h3>

      <p className="mt-3 leading-7 text-gray-700">{text}</p>
    </article>
  )
}

function PhotoCard({ src, alt, caption }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <p className="p-3 text-sm font-semibold text-green-950">{caption}</p>
    </div>
  )
}
