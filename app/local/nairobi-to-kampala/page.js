import Link from 'next/link'
import { buildFAQSchema } from '@/lib/seo'

export const metadata = {
  title: 'Nairobi to Kampala by Bus: Border, Travel Time and Fares',
  description:
    'How to travel from Nairobi to Kampala by bus through Busia or Malaba: about 13 to 16 hours, typical fares, where to board, documents, and the flight option of about 1 hour 15 minutes.',
  alternates: { canonical: 'https://www.easafariroutes.com/local/nairobi-to-kampala' },
}

const FAQS = [
  {
    question: 'How long is the bus from Nairobi to Kampala?',
    answer:
      'About 13 to 16 hours by road, depending on traffic and how long the queue at the border is. Most buses travel overnight.',
  },
  {
    question: 'How much is the bus from Nairobi to Kampala?',
    answer:
      'Published fares are roughly USD 25 to 40 depending on the company and the class of seat, with VIP seats costing more. Fares change with fuel prices and busy travel periods, so confirm the price with the company when you book.',
  },
  {
    question: 'Which border do the buses use?',
    answer:
      'Buses cross at Busia or at Malaba. Many services run through Eldoret and Kisumu to the Busia border. Everyone gets off the bus with their belongings to clear Kenyan departure and Ugandan arrival.',
  },
  {
    question: 'Which bus companies run Nairobi to Kampala?',
    answer:
      'Several companies serve the route, including Mash, Modern Coast, Easy Coach, Buscar, Bebeto and Kampala Coach. Departure times and prices are similar, so choose the departure time that suits you.',
  },
  {
    question: 'Can I fly from Nairobi to Kampala?',
    answer:
      'Yes. Direct flights from Nairobi to Entebbe take about 1 hour 15 minutes. Kenya Airways and Uganda Airlines fly the route, with flights every day. Entebbe airport is about 40 km from the centre of Kampala, so allow extra time for the road into the city.',
  },
  {
    question: 'What documents do I need?',
    answer:
      'A valid passport, a Ugandan visa if your passport needs one, and a Yellow Fever vaccination certificate if it is required for you. Check the visa rules for your passport before you travel.',
  },
]

const WA_URL = `https://wa.me/254758378729?text=${encodeURIComponent('Hello, I need help with a bus from Nairobi to Kampala.')}`

const MAPS_URL =
  'https://www.google.com/maps/dir/?api=1&origin=Nairobi+Kenya&destination=Kampala+Uganda&waypoints=Busia+Kenya&travelmode=driving'

export default function NairobiToKampalaPage() {
  const faqSchema = buildFAQSchema(FAQS)

  return (
    <main style={{ backgroundColor: '#eef2f9' }} className="min-h-screen pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section
        className="px-5 py-12 text-white"
        style={{ background: 'linear-gradient(135deg, #172a69, #1e3a8a)' }}
      >
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-white/70">Local Commute · Route guide</p>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">Nairobi to Kampala by bus</h1>
          <p className="mt-3 max-w-2xl text-white/90">
            The overnight bus, the border at Busia or Malaba, how long it takes, what it costs, and the flight option.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-5 py-3 text-sm font-semibold text-white"
              style={{ backgroundColor: '#f59e0b' }}
            >
              See the route on Google Maps
            </a>
            <Link
              href="/local"
              className="rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Find buses on this route
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-8 max-w-4xl space-y-6 px-5">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">At a glance</h2>
          <ul className="mt-3 space-y-2 text-slate-700">
            <li><strong>By bus:</strong> about 13 to 16 hours, mostly overnight.</li>
            <li><strong>By air:</strong> about 1 hour 15 minutes on a direct flight to Entebbe.</li>
            <li><strong>Border:</strong> Busia or Malaba, between Kenya and Uganda.</li>
            <li><strong>Departures:</strong> most buses leave Nairobi in the evening, between about 5 pm and 9 pm.</li>
            <li><strong>Fares:</strong> roughly USD 25 to 40 by bus, depending on the company and seat class.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">By bus</h2>
          <p className="mt-3 text-slate-700">
            Several companies run this route, including Mash, Modern Coast, Easy Coach, Buscar, Bebeto and Kampala Coach. Most travel by night, and there are departures through the evening. Prices and comfort are similar between companies, so choose the departure time that suits you, and ask whether the bus goes through Busia or Malaba. Many services pass through Eldoret and Kisumu on the way to the Busia border.
          </p>
          <p className="mt-3 text-slate-700">
            Bus companies sell tickets at their offices in the Nairobi city centre, many of them around Accra Road, and some also sell online. Agree the seat and the departure time before you pay.
          </p>
        </section>

        <section className="rounded-xl border-2 border-amber-300 bg-amber-50 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Typical fares</h2>
          <ul className="mt-3 space-y-2 text-slate-700">
            <li><strong>Standard seat:</strong> roughly USD 25 to 30.</li>
            <li><strong>VIP or premium seat:</strong> up to about USD 40.</li>
          </ul>
          <p className="mt-4 rounded-lg bg-white p-4 text-sm text-slate-700">
            <strong>Fares change.</strong> Companies adjust prices with fuel costs, and fares can rise in busy periods such as Christmas. Treat these figures as a guide, and confirm the price with the company when you book.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">The border</h2>
          <p className="mt-3 text-slate-700">
            At the border everyone gets off the bus with all their belongings to clear Kenyan departure and Ugandan arrival, then boards again on the Ugandan side. The time you spend there depends on the queue, which is why the journey length varies.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
            <li>A valid passport.</li>
            <li>A Ugandan visa, if your passport needs one. Check the rules for your passport before you travel.</li>
            <li>A Yellow Fever vaccination certificate, if it is required for you.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Keep your passport and your valuables with you, not in the luggage compartment.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">By air</h2>
          <p className="mt-3 text-slate-700">
            Direct flights from Nairobi to Entebbe take about 1 hour 15 minutes. Kenya Airways and Uganda Airlines fly the route, with flights every day from Jomo Kenyatta International Airport. Entebbe airport is about 40 km from the centre of Kampala, so allow another hour or so for the road into the city. Fares depend on the date, so compare prices on the airline websites before you book.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Arriving in Kampala</h2>
          <p className="mt-3 text-slate-700">
            Buses stop at the companies' own offices and stops in central Kampala, for example along De Winton Road near the National Theatre and on Namirembe Road. Ask your company where your bus stops, then continue by taxi, boda boda or ride-hailing.
          </p>
        </section>

        <section className="rounded-xl bg-gradient-to-br from-[#1e3a8a] to-[#15803d] p-6 text-white shadow-sm">
          <h2 className="text-xl font-bold">Heading to Uganda as a visitor?</h2>
          <p className="mt-3 text-white/90">
            Gorilla trekking in Bwindi, wildlife in Queen Elizabeth and Murchison Falls, chimpanzees in Kibale and rafting in Jinja. Plan your trip with our Uganda guides.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/guides/uganda" className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#1e3a8a] hover:bg-slate-100">Uganda travel guide</Link>
            <Link href="/guides/uganda/bwindi" className="rounded-md border border-white/50 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Bwindi gorillas</Link>
            <Link href="/guides/uganda/murchison-falls" className="rounded-md border border-white/50 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Murchison Falls</Link>
            <Link href="/guides/uganda/jinja" className="rounded-md border border-white/50 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Jinja</Link>
          </div>
          <p className="mt-4 text-sm text-white/85">
            Breaking the trip in western Kenya? Many buses pass through Kisumu. See the{' '}
            <Link href="/guides/kenya/kisumu" className="font-semibold underline">Kisumu travel guide</Link>.
          </p>
        </section>

        <section className="rounded-xl border-2 border-green-300 bg-green-50 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Need help with this trip?</h2>
          <p className="mt-3 text-slate-700">
            Tell us your date and how many of you are travelling, and we will point you to bus companies on this route. It is free.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md px-5 py-3 text-sm font-semibold text-white"
              style={{ backgroundColor: '#25d366' }}
            >
              Ask us on WhatsApp
            </a>
            <Link
              href="/local"
              className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-white"
            >
              See other local routes
            </Link>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Frequently asked questions</h2>
          <div className="mt-4 space-y-5">
            {FAQS.map((f) => (
              <div key={f.question}>
                <h3 className="font-semibold text-slate-900">{f.question}</h3>
                <p className="mt-1 text-slate-700">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-sm text-slate-500">
          This guide is free information from public sources. Border rules, fares and times can change, so always check on the day with the operator.
        </p>
      </div>
    </main>
  )
}
