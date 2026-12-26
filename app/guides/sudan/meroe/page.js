import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Meroë Pyramids Guide, Sudan: History, Naqa, Musawwarat & How to Visit | OSARE',
  description:
    'Plan a visit to the Meroë pyramids in Sudan: the royal city of Kush, the pyramid fields, Naqa and Musawwarat es-Sufra, best time to go and how to get there from Khartoum.',
  path: '/guides/sudan/meroe',
})

const data = {
  name: 'Meroë Pyramids',
  kicker: 'Sudan Destination Guide',
  intro:
    'Meroë is the best known ancient site in Sudan: steep sided royal pyramids standing in the desert beside the Nile, in the old capital of the Kingdom of Kush.',
  facts: [
    { icon: '📍', title: 'Location', value: 'Nile valley, north east of Khartoum, near Shendi' },
    { icon: '🏛️', title: 'Era', value: 'Kingdom of Kush, roughly 300 BC to AD 350' },
    { icon: '🔺', title: 'Main sight', value: 'About 200 pyramids in three groups' },
    { icon: '🧭', title: 'Before you go', value: 'Confirm current access with your operator' },
  ],
  overview: [
    'Meroë was the capital of the Kingdom of Kush for several centuries. The kings and queens of Kush were buried here under pyramids that are smaller and much steeper than the pyramids of Egypt, usually between six and thirty metres high, built from sandstone blocks and once topped with decorated chapels.',
    'The pyramids stand in three main groups, the north, south and west cemeteries, spread along low ridges on the east bank of the Nile. The ruins of the royal city, with its temple of Amun, royal baths and palace area, lie on the plain nearby. The whole site is a UNESCO World Heritage Site.',
    'Kush rose from the same Nubian lands that once ruled Egypt as the 25th Dynasty, the so called Black Pharaohs. Meroë was the later chapter of that story, and its queens, the Kandake, are among the best known rulers of ancient Africa.',
  ],
  highlightsIntro: 'What to look for at Meroë and nearby.',
  highlights: [
    { icon: '🔺', title: 'The north cemetery', text: 'The best preserved group of pyramids, on a ridge with wide desert views. Many still carry traces of their chapel reliefs.', color: 'amber' },
    { icon: '🏛️', title: 'The royal city', text: 'Foundations of the Amun temple, the royal baths and palace area, set on the plain by the river.', color: 'blue' },
    { icon: '🦁', title: 'Naqa', text: 'A desert temple site with the Lion Temple and a carved kiosk that mixes Egyptian, Greek and Kushite styles.', color: 'red' },
    { icon: '🐘', title: 'Musawwarat es-Sufra', text: 'A sprawling sandstone complex known as the Great Enclosure, with courtyards, ramps and carved elephants.', color: 'green' },
    { icon: '🌅', title: 'Sunrise and sunset', text: 'The low light turns the pyramids gold and keeps the heat manageable.', color: 'purple' },
  ],
  activitiesIntro: 'How most visitors spend their time.',
  activities: [
    { icon: '🚶', title: 'Walk the pyramid fields', text: 'Allow two to three hours for the north and south groups, ideally early in the morning.', color: 'amber' },
    { icon: '📷', title: 'Photography', text: 'Few visitors means clear, quiet shots. Ask your guide about local rules for drones and for photographing people.', color: 'blue' },
    { icon: '🏕️', title: 'Desert camp', text: 'Many operators arrange a night in a tented camp near the pyramids, with a sunrise visit.', color: 'green' },
    { icon: '🚙', title: 'Day trip to Naqa and Musawwarat', text: 'A 4x4 trip into the Butana desert to two temple sites that are rarely visited.', color: 'purple' },
  ],
  wildlifeTitle: 'Landscape and nature',
  wildlifeIntro: 'This is a desert and river landscape rather than a wildlife destination.',
  wildlife: ['Nile birdlife', 'Desert acacia', 'Camels', 'Goats and local herds', 'Palm groves along the Nile'],
  itinerary: {
    title: 'A Sample 3 Day Meroë Trip',
    intro: 'A short plan from Khartoum. Operators adjust it to the season and current road conditions.',
    days: [
      { title: 'Day 1: Khartoum to Meroë', text: 'Drive north east along the Nile, with a stop at Shendi market, then settle at a camp near the pyramids for sunset.' },
      { title: 'Day 2: Pyramids and royal city', text: 'Sunrise at the north cemetery, breakfast, the royal city ruins and a visit to the south group.' },
      { title: 'Day 3: Naqa and return', text: 'Optional excursion to Naqa and Musawwarat es-Sufra, then return to Khartoum.' },
    ],
  },
  bestTime:
    'November to February is the most comfortable time, with warm days and cool nights. From April to September it is extremely hot in the desert, so visits should be at dawn or dusk.',
  gettingThere:
    'Meroë is roughly 200 km north east of Khartoum, about three hours by road on the paved highway to Shendi, then a short track to the pyramids. Most visitors travel with an operator who handles permits, vehicle and camp.',
  stay:
    'Options near the site have included simple desert camps and guesthouses in Shendi. Book through an operator and confirm what is open when you travel.',
  costs:
    'Costs depend mainly on transport and whether you camp. Ask an operator for a current quote, including the site entry fee and any photography permit.',
  tips: [
    'Visit at sunrise or sunset. Midday sun is intense and there is almost no shade.',
    'Bring a hat, sunscreen, a scarf and at least two litres of water per person.',
    'Wear modest, loose clothing. It suits the culture and the sun.',
    'A travel permit is normally needed outside Khartoum, and your operator should arrange it.',
    'Combine Meroë with Jebel Barkal and Nuri for the full Kushite story.',
    'Confirm current access with your operator shortly before you leave.',
  ],
  faqs: [
    { q: 'Why are the Meroë pyramids so steep?', a: 'Kushite builders used a steeper angle than the Egyptians, so the pyramids are narrower and taller for their base. They were tomb markers for kings, queens and nobles of Kush.' },
    { q: 'How many pyramids are at Meroë?', a: 'There are around 200 across the three cemeteries, which is more than at the famous sites in Egypt, although they are smaller.' },
    { q: 'How long should I spend at Meroë?', a: 'Half a day covers the main pyramid groups and the royal city. Add a day if you want Naqa and Musawwarat es-Sufra.' },
    { q: 'Can I visit from Khartoum in one day?', a: 'It is possible but long. Staying one night near the site gives you sunrise at the pyramids and a more relaxed visit.' },
    { q: 'Is Meroë a UNESCO World Heritage Site?', a: 'Yes. The Archaeological Sites of the Island of Meroe were listed in 2011.' },
  ],
  related: [
    { label: 'Jebel Barkal and Karima', href: '/guides/sudan/jebel-barkal' },
    { label: 'Khartoum', href: '/guides/sudan/khartoum' },
    { label: 'Red Sea and Port Sudan', href: '/guides/sudan/red-sea' },
    { label: 'Sudan Travel Guide', href: '/guides/sudan' },
    { label: 'Visa and entry requirements', href: '/guides/visa-entry-requirements' },
  ],
  links: [{ label: 'UNESCO: Island of Meroe', href: 'https://whc.unesco.org/en/list/1336' }],
  country: 'Sudan',
  guideHref: '/guides/sudan',
  guideName: 'Sudan Travel Guide',
  ctaNote: 'Ask the operator for current access before you book.',
}

export default function MeroePage() {
  return <DestinationGuide d={data} />
}
