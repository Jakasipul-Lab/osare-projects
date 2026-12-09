import Link from 'next/link'
import { buildMetadata, buildFAQSchema } from '@/lib/seo'

const base = buildMetadata({
  title: 'Altezza Travel: Kilimandscharo-Touren ab Moshi | OSARE',
  description:
    'Altezza Travel aus Moshi: Kilimandscharo-Routen Marangu, Machame, Lemosho, Rongai, Umbwe und Nordumgehung mit Preisen ab USD 1.956 pro Person. Kostenlos anfragen.',
  path: '/de/altezza-travel',
})

export const metadata = {
  ...base,
  alternates: {
    ...base.alternates,
    languages: {
      de: 'https://www.easafariroutes.com/de/altezza-travel',
      en: 'https://www.easafariroutes.com/vendors/altezza-travel',
    },
  },
  openGraph: { ...base.openGraph, locale: 'de_DE' },
}

// Preise laut altezzatravel.com (Oktober 2026), in USD pro Person.
// group = in einer Gruppe ab 8 Personen, solo = eine Person.
const ROUTES = [
  { name: 'Marangu-Route', days: '5 bis 6 Tage', note: 'Die einzige Route mit Hütten statt Zelten, derselbe Weg hinauf und hinunter. Teilnehmer: 12 bis 70 Jahre.', group: '1.956', solo: '3.097', href: '/safari/altezza-travel-kilimanjaro-marangu-route-5-to-6-days-trek-f9574fd9' },
  { name: 'Rongai-Route', days: '6 bis 7 Tage', note: 'Aufstieg von Norden, trockener und weniger Andrang. Passend für die Regenzeit. Teilnehmer: 12 bis 70 Jahre.', group: '2.442', solo: '3.876', href: '/safari/altezza-travel-kilimanjaro-rongai-route-6-to-7-days-trek-c99c2147' },
  { name: 'Machame-Route', days: '6 bis 7 Tage', note: 'Landschaftlich reizvoll, vom Regenwald bis zur Hochgebirgswüste. Zelt.', group: '2.364', solo: '3.803', href: '/safari/altezza-travel-kilimanjaro-machame-route-6-to-7-days-trek-e261bbc6' },
  { name: 'Umbwe-Route', days: '6 bis 7 Tage', note: 'Steil und direkt, für erfahrene Bergwanderer. Zelt.', group: '2.387', solo: null, href: '/safari/altezza-travel-kilimanjaro-umbwe-route-6-to-7-days-trek-68e2fbc6' },
  { name: 'Lemosho-Route', days: '6 bis 8 Tage', note: 'Ruhiger Start im Westen über das Shira-Plateau, gute Akklimatisierung. Zelt.', group: '2.422', solo: '3.838', href: '/safari/altezza-travel-kilimanjaro-lemosho-route-6-to-8-days-trek-5964c24d' },
  { name: 'Nordumgehung', days: '8 Tage', note: 'Umrundet den Berg, gute Akklimatisierung und wenige andere Bergsteiger. Teilnehmer: 12 bis 70 Jahre. Zelt.', group: '3.123', solo: '5.094', href: '/safari/altezza-travel-kilimanjaro-northern-circuit-route-8-days-trek-ce215cb1' },
]

// Ungefaehre Euro-Betraege. EZB-Referenzkurs vom 6. November 2026: 1 EUR = 1,1165 USD.
const USD_TO_EUR = 1 / 1.1165
function eur(usdText) {
  const n = parseInt(String(usdText).replace(/[^0-9]/g, ''), 10)
  if (!n) return ''
  return (Math.round((n * USD_TO_EUR) / 10) * 10).toLocaleString('de-DE')
}

const INCLUDED = [
  'Transfer vom und zum Flughafen',
  'Transfer zum und vom Ausgangspunkt der Route',
  'Übernachtung mit Frühstück in einem 3-Sterne-Hotel bei Moshi vor und nach der Tour',
  'Campingausrüstung: Vier-Jahreszeiten-Zelte, Isomatten, Essenszelt, Tische und Stühle (auf Marangu Hütten)',
  'Mahlzeiten am Berg, von Bergköchen zubereitet',
  'Bergführer mit Wilderness-First-Responder-Zertifikat sowie Träger und Mannschaft',
  'Sauerstoffflaschen, Erste-Hilfe-Ausrüstung und zwei Gesundheitschecks täglich',
  'GPS-Tracking-Link für Familie und Freunde',
]

const NOT_INCLUDED = [
  'Mittag- und Abendessen im Hotel',
  'Einzelzimmerzuschlag',
  'Einzelzelt',
  'Zusätzliche Hotelnächte',
]

const FAQS = [
  {
    question: 'Was kostet die Besteigung des Kilimandscharo mit Altezza Travel?',
    answer:
      'Laut der Website von Altezza Travel (Stand Oktober 2026) kostet die Marangu-Route ab USD 1.956 pro Person in einer Gruppe ab 8 Personen, die Nordumgehung ab USD 3.123. Für eine einzelne Person liegen die Preise höher, zum Beispiel ab USD 3.097 auf der Marangu-Route. Bitte lassen Sie Preis und Termin vor der Buchung bestätigen.',
  },
  {
    question: 'Was ist im Preis enthalten?',
    answer:
      'Laut Anbieter sind Flughafentransfers, die Transfers zum Ausgangspunkt, Übernachtungen mit Frühstück in einem 3-Sterne-Hotel bei Moshi, Camping- oder Hüttenunterkunft, Mahlzeiten am Berg, Bergführer, Träger, Sauerstoff, Erste-Hilfe-Ausrüstung und zwei Gesundheitschecks täglich enthalten. Ob Parkgebühren enthalten sind, bestätigen Sie bitte mit dem Anbieter.',
  },
  {
    question: 'Wo sitzt Altezza Travel?',
    answer:
      'Altezza Travel hat seinen Sitz im Gebiet Machame am Fuß des Kilimandscharo bei Moshi in Tansania. Laut eigener Website ist das Unternehmen seit 2014 in Tansania tätig und betreibt eigene Unterkünfte in der Nähe des Berges, darunter das Aishi Machame Hotel und die Brubru Lodge.',
  },
]

function Heading({ eyebrow, title, text }) {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-700">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold text-gray-900">{title}</h2>
      {text ? <p className="mt-3 max-w-3xl leading-7 text-gray-600">{text}</p> : null}
    </div>
  )
}

export default function AltezzaDePage() {
  const faqSchema = buildFAQSchema(FAQS)
  const waText = 'Hallo, ich interessiere mich für eine Kilimandscharo-Tour mit Altezza Travel. (Von easafariroutes.com)'

  return (
    <main lang="de" className="min-h-screen bg-stone-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="bg-gradient-to-br from-indigo-950 via-violet-900 to-orange-700 px-6 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            Tansania · Moshi · Kilimandscharo
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Altezza Travel: Kilimandscharo-Touren ab Moshi
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-100">
            Altezza Travel ist ein Tour-Anbieter aus dem Gebiet Machame am Fuß des Kilimandscharo.
            Hier sehen Sie die sechs Routen mit Preisen und Leistungen und können Ihre Anfrage
            kostenlos senden. Für Reisende kostet die Anfrage nichts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/de/reiseanfrage?destination=Kilimanjaro"
              className="rounded-full bg-amber-400 px-6 py-3 font-bold text-slate-900 transition hover:bg-amber-300"
            >
              Tour anfragen
            </Link>
            <a
              href={`https://wa.me/254758378729?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 font-bold text-white transition hover:opacity-90"
              style={{ backgroundColor: '#25d366' }}
            >
              Per WhatsApp fragen
            </a>
            <Link
              href="/vendors/altezza-travel"
              className="rounded-full border border-white/40 px-6 py-3 font-bold text-white transition hover:bg-white/10"
            >
              English version
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section className="mb-16">
          <Heading
            eyebrow="Routen und Preise"
            title="Die Routen von Altezza Travel"
            text="Preise in USD pro Person, laut altezzatravel.com (Oktober 2026). Die Gruppenpreise gelten ab 8 Personen, für eine einzelne Person ist der Preis höher."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ROUTES.map((r) => (
              <article key={r.name} className="flex flex-col rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-violet-100 p-6 shadow-sm">
                <p className="text-sm font-bold text-indigo-700">{r.days}</p>
                <h3 className="mt-1 text-xl font-bold text-gray-900">{r.name}</h3>
                <p className="mt-2 flex-1 leading-7 text-gray-700">{r.note}</p>
                <p className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-600 px-4 py-2 text-lg font-extrabold text-white">ab USD {r.group}</span>
                  <span className="text-sm font-semibold text-gray-600">pro Person, Gruppe (ca. {eur(r.group)} EUR)</span>
                </p>
                {r.solo ? (
                  <p className="mt-2 text-sm font-semibold text-gray-600">
                    Einzelperson: ab USD {r.solo} (ca. {eur(r.solo)} EUR)
                  </p>
                ) : (
                  <p className="mt-2 text-sm font-semibold text-gray-600">Einzelperson: auf Anfrage</p>
                )}
                <Link href={r.href} className="mt-4 text-sm font-bold text-indigo-700 hover:underline">
                  Route ansehen (auf Englisch) →
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Die Euro-Beträge sind Näherungswerte (EZB-Referenzkurs vom 6. November 2026: 1 EUR = 1,1165 USD).
            Abgerechnet wird in USD, der Anbieter bestätigt den endgültigen Preis.
          </p>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-gray-900">Im Preis enthalten</h2>
            <ul className="mt-4 space-y-2 leading-7 text-gray-700">
              {INCLUDED.map((i) => (
                <li key={i}>• {i}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-gray-900">Nicht enthalten</h2>
            <ul className="mt-4 space-y-2 leading-7 text-gray-700">
              {NOT_INCLUDED.map((i) => (
                <li key={i}>• {i}</li>
              ))}
            </ul>
            <p className="mt-4 leading-7 text-gray-600">
              Bitte lassen Sie sich außerdem bestätigen, ob Parkgebühren im Preis enthalten sind, und
              planen Sie Flüge, Visum, Reiseversicherung, persönliche Ausrüstung und das Trinkgeld
              für die Mannschaft separat ein.
            </p>
          </article>
        </section>

        <section className="mb-16 rounded-3xl bg-white p-8 shadow-sm sm:p-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Über Altezza Travel</h2>
          <p className="mt-4 max-w-3xl leading-7 text-gray-600">
            Laut eigener Website ist Altezza Travel seit 2014 in Tansania tätig. Neben
            Kilimandscharo-Besteigungen auf mehreren Routen (private und Gruppentouren) bietet das
            Unternehmen Safaris in Tansania, Tagesausflüge rund um Moshi und Arusha sowie Touren auf den
            Mount Meru und den Ol Doinyo Lengai an. In der Nähe des Kilimandscharo betreibt Altezza eigene
            Unterkünfte, das Aishi Machame Hotel und die Brubru Lodge.
          </p>
        </section>

        <section className="mb-16">
          <Heading eyebrow="Häufige Fragen" title="Fragen zu Altezza Travel" />
          <div className="mt-6 space-y-4">
            {FAQS.map((f) => (
              <article key={f.question} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">{f.question}</h3>
                <p className="mt-2 leading-7 text-gray-700">{f.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-green-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-extrabold text-gray-900">Anfrage senden</h2>
          <p className="mt-3 max-w-3xl leading-7 text-gray-600">
            Sagen Sie uns Route, Reisedatum und Gruppengröße. Wir leiten Ihre Anfrage an Altezza Travel
            weiter, der Anbieter meldet sich bei Ihnen. Für Reisende ist das kostenlos.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/de/reiseanfrage?destination=Kilimanjaro"
              className="rounded-full bg-green-700 px-6 py-3 font-bold text-white transition hover:bg-green-800"
            >
              Tour anfragen
            </Link>
            <a
              href={`https://wa.me/254758378729?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-6 py-3 font-bold text-white transition hover:opacity-90"
              style={{ backgroundColor: '#25d366' }}
            >
              Per WhatsApp fragen
            </a>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Die Angaben stammen von altezzatravel.com (Stand Oktober 2026). OSARE ist ein Verzeichnis,
            hat die Angaben noch nicht mit Altezza Travel abgestimmt und leitet Ihre Anfrage an den
            Anbieter weiter. Bitte lassen Sie Preise, Termine und Leistungen vor der Buchung bestätigen.
          </p>
        </section>
      </div>
    </main>
  )
}
