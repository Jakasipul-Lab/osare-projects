import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Khartoum Travel Guide, Sudan: Where the Two Niles Meet, Omdurman & Museums | OSARE',
  description:
    'Plan a visit to Khartoum and Omdurman in Sudan: the meeting of the Blue and White Nile, the National Museum, Omdurman souq, Sufi ceremonies, food and getting around.',
  path: '/guides/sudan/khartoum',
})

const data = {
  name: 'Khartoum and Omdurman',
  kicker: 'Sudan Destination Guide',
  intro:
    'Khartoum sits where the Blue Nile and the White Nile join to form the Nile. With Omdurman and Bahri across the water, it is the usual starting point for every journey in Sudan.',
  facts: [
    { icon: '📍', title: 'Location', value: 'Confluence of the Blue and White Nile' },
    { icon: '🏙️', title: 'Three cities', value: 'Khartoum, Omdurman and Bahri' },
    { icon: '🗣️', title: 'Languages', value: 'Arabic and English' },
    { icon: '🧭', title: 'Before you go', value: 'Confirm current access with your operator' },
  ],
  overview: [
    'Khartoum is the capital of Sudan and, with Omdurman and Khartoum North (Bahri), forms one large urban area on the banks of the Nile. The meeting point of the two rivers, the Blue Nile from Ethiopia and the White Nile from Lake Victoria, is the heart of the city.',
    'For visitors the city has traditionally been a place for a day or two before heading to the pyramids or the Red Sea. The National Museum holds temples moved from Nubia, and Omdurman has the great souq, the Khalifa’s House and a long tradition of Sufi music.',
    'Food, hospitality and tea are a big part of the experience. Sudanese hosts are known for inviting visitors to share a meal, and street tea sellers are on nearly every corner.',
  ],
  highlightsIntro: 'The classic things to see.',
  highlights: [
    { icon: '🌊', title: 'Al-Mogran, the meeting of the Niles', text: 'Watch the pale White Nile and the darker Blue Nile merge at the point where the city began.', color: 'blue' },
    { icon: '🏛️', title: 'National Museum', text: 'Holds Nubian temples moved before the Nile dams were built, plus pottery, statues and royal finds.', color: 'amber' },
    { icon: '🛍️', title: 'Omdurman souq', text: 'A huge market of spices, gold, perfume, leather and handicrafts.', color: 'red' },
    { icon: '🥁', title: 'Sufi ceremonies', text: 'Weekly gatherings with drums and chanting have been a Khartoum tradition near Omdurman.', color: 'purple' },
    { icon: '🏝️', title: 'Tuti Island', text: 'A green island at the confluence with farms, riverside cafes and a village feel.', color: 'green' },
  ],
  activitiesIntro: 'How visitors spend a day or two.',
  activities: [
    { icon: '🏛️', title: 'Museum visit', text: 'A morning at the National Museum is the best introduction to Nubian and Kushite history.', color: 'amber' },
    { icon: '🛍️', title: 'Market walk', text: 'A guided walk through the Omdurman souq, with tea and snacks.', color: 'red' },
    { icon: '🍽️', title: 'Sudanese food', text: 'Try ful, kisra, grilled meat and fresh juices.', color: 'green' },
    { icon: '⛵', title: 'River evening', text: 'Sit on the riverbank at sunset, as local families do.', color: 'blue' },
  ],
  wildlifeTitle: 'Local flavours',
  wildlifeIntro: 'A few things to taste and bring home.',
  wildlife: ['Ful medames', 'Kisra bread', 'Sudanese coffee with ginger', 'Hibiscus drink (karkadeh)', 'Dates', 'Gum arabic', 'Leather and silver crafts'],
  itinerary: {
    title: 'A Sample 2 Day Khartoum Trip',
    intro: 'A relaxed plan before an onward journey.',
    days: [
      { title: 'Day 1: Museum and the Niles', text: 'The National Museum in the morning, lunch by the river and sunset at the meeting of the Niles.' },
      { title: 'Day 2: Omdurman', text: 'The Omdurman souq, the Khalifa’s House and an evening of local music if available.' },
    ],
  },
  bestTime:
    'November to February is the coolest and most pleasant time. March to June is very hot, and the rains from July to September can bring dust storms and flooding.',
  gettingThere:
    'Khartoum International Airport is the main gateway. Confirm current flights and arrival rules with your operator. Overland routes connect Khartoum with Port Sudan, Meroë and Karima.',
  stay:
    'Hotels have ranged from simple guesthouses to international style hotels along the Nile. Confirm what is open through your operator.',
  costs:
    'Prices are modest by international standards except for hotels and tours. Cash in US dollars is often needed. Ask your operator for current costs.',
  tips: [
    'Dress modestly. Women and men should cover shoulders and knees.',
    'Ask before photographing people, and avoid photographing government buildings, bridges and the military.',
    'Carry cash, because cards are rarely accepted.',
    'Accept the tea. It is part of the hospitality.',
    'A registration and travel permit are normally needed for visitors, and your operator can arrange them.',
    'Confirm current access with your operator shortly before you leave.',
  ],
  faqs: [
    { q: 'What is the meeting of the Niles?', a: 'It is where the Blue Nile, which starts in Ethiopia, joins the White Nile, which flows from Lake Victoria. After the confluence the river is simply called the Nile.' },
    { q: 'How long do I need in Khartoum?', a: 'Two days is enough for the main sights, and it also serves as the arrival and departure base.' },
    { q: 'What is Omdurman known for?', a: 'The huge souq, the Khalifa’s House museum and a long tradition of Sufi music and poetry.' },
    { q: 'What language is spoken?', a: 'Arabic is the main language. English is understood in hotels and by many tour operators.' },
    { q: 'What should I wear?', a: 'Light, loose clothing that covers the shoulders and knees. A scarf is useful for sun and dust.' },
  ],
  related: [
    { label: 'Meroë Pyramids', href: '/guides/sudan/meroe' },
    { label: 'Jebel Barkal and Karima', href: '/guides/sudan/jebel-barkal' },
    { label: 'Red Sea and Port Sudan', href: '/guides/sudan/red-sea' },
    { label: 'Sudan Travel Guide', href: '/guides/sudan' },
    { label: 'Money, costs and tipping', href: '/guides/money-costs-tipping' },
  ],
  links: [],
  country: 'Sudan',
  guideHref: '/guides/sudan',
  guideName: 'Sudan Travel Guide',
  ctaNote: 'Ask the operator for current access before you book.',
}

export default function KhartoumPage() {
  return <DestinationGuide d={data} />
}
