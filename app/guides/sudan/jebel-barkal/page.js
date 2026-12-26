import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Jebel Barkal & Karima Guide, Sudan: Napata, Nuri and El Kurru Pyramids | OSARE',
  description:
    'Visit Jebel Barkal, the sacred mountain of ancient Napata, near Karima in northern Sudan, with the pyramids of Nuri and El Kurru, temples of Amun and the Nile.',
  path: '/guides/sudan/jebel-barkal',
})

const data = {
  name: 'Jebel Barkal and Karima',
  kicker: 'Sudan Destination Guide',
  intro:
    'Jebel Barkal is a flat topped sandstone hill beside the Nile that ancient Egyptians and Kushites treated as the home of the god Amun. Around it sit temples, royal pyramids and the town of Karima.',
  facts: [
    { icon: '📍', title: 'Location', value: 'Karima, Northern State, on the Nile' },
    { icon: '🚗', title: 'From Khartoum', value: 'About 400 km north, a long day by road' },
    { icon: '🏛️', title: 'Main sights', value: 'Jebel Barkal, Nuri, El Kurru' },
    { icon: '🧭', title: 'Before you go', value: 'Confirm current access with your operator' },
  ],
  overview: [
    'Jebel Barkal rises about 100 metres out of the desert plain, with a rock pinnacle on one side that Egyptians saw as a sacred cobra. Pharaohs of the New Kingdom built a temple of Amun at its foot, and later the kings of Napata, the Kushite capital, rebuilt and expanded it.',
    'The Kushite rulers who conquered Egypt and ruled it as the 25th Dynasty came from this region. Their royal burial grounds are nearby: El Kurru, where the first kings were buried, and Nuri, which has the largest pyramid of the group, built for King Taharqa.',
    'The Gebel Barkal and Napatan sites are a UNESCO World Heritage Site. Karima is a quiet river town with simple guesthouses, and it is the base for exploring the area on foot and by 4x4.',
  ],
  highlightsIntro: 'The sites worth your time around Karima.',
  highlights: [
    { icon: '⛰️', title: 'Jebel Barkal', text: 'Climb or walk around the sacred hill for views over the temples, the palms and the river.', color: 'amber' },
    { icon: '🏛️', title: 'Temples of Amun', text: 'Ruins at the foot of the hill, including large temples with painted columns in the best preserved parts.', color: 'red' },
    { icon: '🔺', title: 'Nuri pyramids', text: 'A group of around twenty royal pyramids across the river, including the tallest Kushite pyramid.', color: 'blue' },
    { icon: '👑', title: 'El Kurru', text: 'Early Kushite royal tombs, some with painted burial chambers.', color: 'purple' },
    { icon: '🌴', title: 'Nile villages', text: 'Date palm groves, small farms and river ferries around Karima.', color: 'green' },
  ],
  activitiesIntro: 'Typical activities in the Karima area.',
  activities: [
    { icon: '🥾', title: 'Sunrise climb', text: 'Walk up Jebel Barkal for sunrise or sunset. The sandstone changes colour as the light moves.', color: 'amber' },
    { icon: '🚙', title: 'Pyramid day trip', text: 'Cross the river to Nuri and El Kurru with a guide.', color: 'blue' },
    { icon: '⛵', title: 'Nile ferry crossing', text: 'A short local ferry ride is part of getting to the western bank sites.', color: 'green' },
    { icon: '🍵', title: 'Evening tea in Karima', text: 'Sit by the river and meet local people over sweet tea.', color: 'purple' },
  ],
  wildlifeTitle: 'Landscape and nature',
  wildlifeIntro: 'Desert, river and palm groves.',
  wildlife: ['Nile birdlife', 'Date palms', 'Desert acacia', 'Camels', 'Egrets and hoopoes'],
  itinerary: {
    title: 'A Sample 3 Day Karima Trip',
    intro: 'Often combined with Meroë on a longer Nile route.',
    days: [
      { title: 'Day 1: Khartoum to Karima', text: 'A full day of driving north through the desert, arriving in time for sunset on Jebel Barkal.' },
      { title: 'Day 2: Barkal and the pyramids', text: 'Morning at the temples and the hill, afternoon at Nuri and El Kurru.' },
      { title: 'Day 3: Return', text: 'Drive back to Khartoum, or continue north to Kerma and the Nubian forts.' },
    ],
  },
  bestTime:
    'November to February is the most comfortable time. Summer is very hot, so climbs and visits are limited to dawn and dusk.',
  gettingThere:
    'The paved road from Khartoum to Karima takes six to eight hours. Most travellers go with an operator who arranges the vehicle, permits and guesthouse.',
  stay:
    'Karima has simple guesthouses and riverside camps. Facilities are basic, so confirm bookings through your operator.',
  costs:
    'Costs are mainly the vehicle, driver, guide and lodging. Ask an operator for a current quote, including site entry fees.',
  tips: [
    'Start climbs at dawn. The sandstone gets very hot by mid morning.',
    'Bring sturdy shoes, a hat, a scarf and plenty of water.',
    'A travel permit is normally needed outside Khartoum, and your operator should arrange it.',
    'Dress modestly in towns and ask before photographing people.',
    'Combine with Meroë for the full story of the Kingdom of Kush.',
    'Confirm current access with your operator shortly before you leave.',
  ],
  faqs: [
    { q: 'Why is Jebel Barkal sacred?', a: 'Egyptians and Kushites believed that Amun lived in the hill, and the pinnacle on its side was seen as a sacred cobra. Kings were crowned and confirmed here.' },
    { q: 'What is Napata?', a: 'Napata was the early capital of the Kingdom of Kush, based around Jebel Barkal. The kings who later ruled Egypt came from here.' },
    { q: 'Are the Nuri pyramids worth visiting?', a: 'Yes. Nuri has the largest of the Kushite pyramids and a quiet desert setting with few visitors.' },
    { q: 'How many days do I need?', a: 'Two nights in Karima cover the hill, temples and the two pyramid fields comfortably.' },
    { q: 'Is it a UNESCO site?', a: 'Yes. Gebel Barkal and the sites of the Napatan region were listed in 2003.' },
  ],
  related: [
    { label: 'Meroë Pyramids', href: '/guides/sudan/meroe' },
    { label: 'Khartoum', href: '/guides/sudan/khartoum' },
    { label: 'Red Sea and Port Sudan', href: '/guides/sudan/red-sea' },
    { label: 'Sudan Travel Guide', href: '/guides/sudan' },
    { label: 'Health and safety', href: '/guides/health-safety' },
  ],
  links: [{ label: 'UNESCO: Gebel Barkal and the Napatan sites', href: 'https://whc.unesco.org/en/list/1073' }],
  country: 'Sudan',
  guideHref: '/guides/sudan',
  guideName: 'Sudan Travel Guide',
  ctaNote: 'Ask the operator for current access before you book.',
}

export default function JebelBarkalPage() {
  return <DestinationGuide d={data} />
}
