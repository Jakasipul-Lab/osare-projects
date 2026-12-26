import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Sudan Travel Guide: Meroë Pyramids, the Nile, Red Sea & Diving | OSARE',
  description:
    'Plan ahead for Sudan: the Nubian pyramids of Meroë, Jebel Barkal, the Nile and Red Sea diving, plus visa and health basics.',
  path: '/guides/sudan',
})

const data = {
  name: 'Sudan',
  kicker: 'Sudan Travel Guide',
  intro:
    'Sudan has more ancient pyramids than Egypt, the Nile running through the desert and a Red Sea coast with some of the best diving in Africa. Conditions change, so confirm current access with an operator before you book.',
  facts: [
    { icon: '🧭', title: 'Before you go', value: 'Confirm current access with your operator' },
    { icon: '🏙️', title: 'Capital', value: 'Khartoum, where the Blue and White Nile meet' },
    { icon: '🗣️', title: 'Languages', value: 'Arabic and English' },
    { icon: '🏛️', title: 'Famous for', value: 'Nubian pyramids, the Nile and Red Sea reefs' },
  ],
  overview: [
    'Conditions in Sudan change, so confirm current access and entry rules with an operator who is working in the country before you book. OSARE lists businesses and does not arrange travel itself.',
    'Sudan was the home of ancient Nubia and the Kingdom of Kush, which ruled Egypt for a time. Along the Nile you find about 200 steep sided pyramids at Meroë and more at Nuri and El Kurru. They are smaller than Egypt’s, but travellers often see them with very few other visitors.',
    'Beyond the monuments, Sudan is known for its hospitality, the meeting of the Blue Nile and White Nile at Khartoum, desert landscapes, and a Red Sea coast with coral reefs and a famous shipwreck. Tourism is small and is mostly arranged through local operators.',
  ],
  highlightsIntro: 'The places travellers have asked about most.',
  highlights: [
    { icon: '🔺', title: 'Meroë pyramids', text: 'A UNESCO World Heritage Site with the largest group of Nubian pyramids, set in open desert north east of Khartoum.', color: 'amber' },
    { icon: '⛰️', title: 'Jebel Barkal', text: 'A sacred sandstone hill with temples and pyramids near Karima, part of the UNESCO listed Napatan sites.', color: 'red' },
    { icon: '🌊', title: 'The Nile', text: 'Villages, date palms and desert edge landscapes along the river in the north.', color: 'blue' },
    { icon: '🤿', title: 'Red Sea diving', text: 'Sanganeb Marine National Park and Dungonab Bay are UNESCO listed, with reefs, sharks and the Umbria wreck.', color: 'green' },
    { icon: '🏙️', title: 'Khartoum', text: 'Where the Blue and White Nile join. Confirm current conditions with your operator.', color: 'purple' },
  ],
  activitiesIntro: 'What visitors come for.',
  activities: [
    { icon: '🔺', title: 'Pyramids and temples', text: 'Visits to Meroë, Nuri, El Kurru and Jebel Barkal, usually on a multi day tour from Khartoum.', color: 'amber' },
    { icon: '🤿', title: 'Diving and snorkelling', text: 'Red Sea trips from Port Sudan, often by liveaboard boat.', color: 'blue' },
    { icon: '🏜️', title: 'Desert and Nile journeys', text: 'Overland trips in 4x4 vehicles with a local guide, camping or staying in simple guesthouses.', color: 'green' },
    { icon: '🥁', title: 'Culture and Sufi music', text: 'Local markets, food, and the weekly Sufi ceremonies that were a Khartoum tradition.', color: 'purple' },
  ],
  wildlifeTitle: 'Nature in Sudan',
  wildlifeIntro: 'The Red Sea reefs are the main draw for wildlife.',
  wildlife: [
    'Hammerhead shark', 'Grey reef shark', 'Manta ray', 'Dolphins', 'Napoleon wrasse', 'Coral reefs',
    'Nile crocodile', 'Shoebill (south)', 'Birds along the Nile',
  ],
  photoKeywords: ['sudan', 'khartoum'],
  itinerary: {
    title: 'A Classic 7 Day Sudan Route',
    intro: 'A typical plan that operators build around current conditions.',
    days: [
      { title: 'Day 1: Khartoum', text: 'Arrive, then see the meeting of the two Niles and the national museum.' },
      { title: 'Day 2 to 3: Meroë', text: 'Drive to the Meroë pyramids and the ruins of the royal city, with a night in a desert camp.' },
      { title: 'Day 4 to 5: Karima and Jebel Barkal', text: 'Visit Jebel Barkal, Nuri and El Kurru, and watch sunset from the sacred hill.' },
      { title: 'Day 6: Return', text: 'Drive back along the Nile to Khartoum.' },
      { title: 'Day 7: Departure', text: 'Transfer to the airport.' },
    ],
  },
  bestTime:
    'Sudan is extremely hot for much of the year. The most comfortable months for the Nile and the pyramids are roughly November to February. For Red Sea diving, October to May is generally preferred.',
  gettingThere:
    'Most visitors fly into Khartoum or Port Sudan. Confirm current flights and borders with an operator working in Sudan.',
  stay:
    'Travellers stay in hotels in Khartoum and Port Sudan, simple guesthouses in the north, or camp by the pyramids. Confirm availability with your operator.',
  costs:
    'A visa and a travel permit are required for travel outside Khartoum, and tours usually had to be arranged through a licensed local operator. Costs vary, so ask an operator who is currently working in the country.',
  tips: [
    'Confirm current access with your operator shortly before you leave.',
    'Buy travel insurance that covers Sudan, including medical evacuation.',
    'A visa is required for most nationalities, and a yellow fever certificate may be requested. Confirm with the embassy.',
    'Dress modestly. Alcohol and some photography are restricted. Ask permission before photographing people, military or government sites.',
    'Cash and cards are very limited. Plan to carry cash in US dollars.',
    'Combine Sudan with Egypt’s Nile valley for a fuller picture of ancient Nubia.',
  ],
  faqs: [
    { q: 'Can I visit Sudan now?', a: 'Access depends on current conditions, which change. Ask an operator who is working in Sudan about the route you want, and confirm visa and permit rules before you book.' },
    { q: 'Why are the Meroë pyramids famous?', a: 'Meroë has around 200 pyramids built by the Kushite kings. They are narrower and steeper than the pyramids of Egypt, and are a UNESCO World Heritage Site.' },
    { q: 'Are there more pyramids in Sudan than in Egypt?', a: 'Yes. Sudan has more pyramids than Egypt, although they are smaller.' },
    { q: 'Can you dive in Sudan?', a: 'Yes. The Red Sea around Port Sudan is a well known diving destination, with Sanganeb reef and the Umbria wreck. Trips are usually run by liveaboard boat.' },
    { q: 'What else can I combine with Sudan?', a: 'Egypt’s Nile valley pairs well for ancient history, and our East Africa guides cover wildlife.' },
  ],
  related: [
    { label: 'Meroë Pyramids', href: '/guides/sudan/meroe' },
    { label: 'Jebel Barkal and Karima', href: '/guides/sudan/jebel-barkal' },
    { label: 'Khartoum and Omdurman', href: '/guides/sudan/khartoum' },
    { label: 'Red Sea and Port Sudan', href: '/guides/sudan/red-sea' },
    { label: 'DR Congo Travel Guide', href: '/guides/congo-drc' },
    { label: 'Visa and entry requirements', href: '/guides/visa-entry-requirements' },
  ],
  links: [
    { label: 'UNESCO: Island of Meroe', href: 'https://whc.unesco.org/en/list/1336' },
    { label: 'UNESCO: Gebel Barkal and the Napatan sites', href: 'https://whc.unesco.org/en/list/1073' },
  ],
  country: 'Sudan',
  guideHref: '/guides',
  guideName: 'All Travel Guides',
  ctaNote: 'Ask the operator for current access before you book.',
}

export default function SudanPage() {
  return <DestinationGuide d={data} />
}
