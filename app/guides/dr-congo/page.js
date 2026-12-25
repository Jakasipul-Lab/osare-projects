import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'DR Congo Travel Guide: Kinshasa, Virunga, Congo River & Safety Notes | OSARE',
  description:
    'Plan ahead for the Democratic Republic of the Congo: Kinshasa, the Congo River, Virunga and Kahuzi-Biega gorillas, bonobos and okapi, plus visa, health and the current travel advice you must check first.',
  path: '/guides/dr-congo',
})

const data = {
  name: 'Democratic Republic of the Congo',
  kicker: 'DR Congo (Congo-Zaire) Travel Guide',
  intro:
    'The DR Congo holds the Congo River, the second largest rainforest on Earth and gorillas, bonobos and okapi found nowhere else. It is also a country where parts of the east are unsafe, so read the travel advice section first.',
  facts: [
    { icon: '⚠️', title: 'Check first', value: 'Current government travel advice for every region' },
    { icon: '🏙️', title: 'Capital', value: 'Kinshasa, on the Congo River' },
    { icon: '🗣️', title: 'Languages', value: 'French, plus Lingala, Swahili, Kikongo and Tshiluba' },
    { icon: '💱', title: 'Money', value: 'Congolese franc; US dollars are widely used' },
  ],
  overview: [
    'Important: armed conflict has affected the east of the DR Congo, including North Kivu and South Kivu, for many years, and the situation has changed repeatedly. Many governments advise against all or nearly all travel to parts of the country. Before you plan or pay for anything, read the latest advice from your own government and speak to a tour operator who works in the area today. OSARE lists businesses but cannot assess safety for you.',
    'The DR Congo is the second largest country in Africa. The Congo River crosses it, and its rainforest is one of the great wild places of the world. The country is home to mountain gorillas, eastern lowland (Grauer’s) gorillas, bonobos, okapi, forest elephants and hundreds of bird species.',
    'The country was known as Zaire from 1971 to 1997 and is also called Congo-Kinshasa, to tell it apart from the neighbouring Republic of the Congo. Travel here is complex and expensive, and distances are huge, so most visitors travel with an experienced local operator.',
  ],
  highlightsIntro: 'The places that draw travellers when conditions allow.',
  highlights: [
    { icon: '🌋', title: 'Virunga National Park', text: 'Africa’s oldest national park, with mountain gorillas and the Nyiragongo volcano. Access depends entirely on current security in North Kivu, so confirm status before any plan.', color: 'red' },
    { icon: '🦍', title: 'Kahuzi-Biega', text: 'Home to eastern lowland gorillas, the largest gorilla in the world. It lies in South Kivu, so the same security check applies.', color: 'amber' },
    { icon: '🌊', title: 'The Congo River', text: 'Kinshasa sits on the river, facing Brazzaville across the water. River life, markets and music make the capital unlike any other in Africa.', color: 'blue' },
    { icon: '🐒', title: 'Bonobos near Kinshasa', text: 'Lola ya Bonobo is a sanctuary for orphaned bonobos just outside the capital, and one of the most accessible wildlife visits in the country.', color: 'green' },
    { icon: '🦓', title: 'Okapi Wildlife Reserve', text: 'A rainforest reserve in the north east that protects the shy okapi. It is very remote and needs specialist planning.', color: 'purple' },
  ],
  activitiesIntro: 'Experiences travellers ask about most.',
  activities: [
    { icon: '🦍', title: 'Gorilla trekking', text: 'Permits are sold through the park authorities and operators. Because of security changes in the east, many travellers see gorillas in Uganda or Rwanda instead, where trekking is well established.', color: 'green' },
    { icon: '🏙️', title: 'Kinshasa city visit', text: 'Museums, art, markets and live Congolese rumba music. Use a local guide and follow current advice about areas to avoid.', color: 'amber' },
    { icon: '🐒', title: 'Bonobo sanctuary', text: 'A visit to Lola ya Bonobo gives a close look at one of our closest living relatives.', color: 'purple' },
    { icon: '⛵', title: 'River travel', text: 'Boat travel on the Congo and its tributaries is a classic adventure, but schedules are unreliable and it needs an experienced operator.', color: 'blue' },
  ],
  wildlifeTitle: 'Wildlife of the Congo Basin',
  wildlifeIntro: 'Some of these animals live only in the DR Congo.',
  wildlife: [
    'Mountain gorilla', 'Eastern lowland gorilla', 'Bonobo', 'Chimpanzee', 'Okapi', 'Forest elephant',
    'Congo peacock', 'Red colobus', 'Hippopotamus', 'Grey parrot', 'Hornbills',
  ],
  photoKeywords: ['congo', 'kinshasa', 'virunga'],
  itinerary: {
    title: 'A Sample 5 Day Kinshasa Trip',
    intro: 'A city based plan for travellers who want an introduction. Build it with a local operator and confirm every stop first.',
    days: [
      { title: 'Day 1: Arrive in Kinshasa', text: 'Airport meeting with your operator, hotel check in and a briefing on safe areas and local rules.' },
      { title: 'Day 2: City and river', text: 'Guided city visit, a craft market and time by the Congo River.' },
      { title: 'Day 3: Bonobo sanctuary', text: 'Half day at Lola ya Bonobo outside the city, then an evening of live Congolese music.' },
      { title: 'Day 4: Culture and food', text: 'Museum or gallery visit, a local lunch and free time for shopping.' },
      { title: 'Day 5: Departure', text: 'Transfer to the airport with plenty of time, since processing is slow.' },
    ],
  },
  bestTime:
    'Climate varies a lot across such a large country. The east and the Kinshasa area generally have a drier season from roughly June to August or September, which suits travel and gorilla treks. Always confirm the season for your exact region with your operator.',
  gettingThere:
    'Most international visitors fly into Kinshasa (N’djili airport) or, when conditions allow, Goma or Lubumbashi. For gorillas, many travellers cross from Uganda or Rwanda. Domestic flights are the practical way to cover long distances, but schedules change often. Check the current status of every airport and border before you travel.',
  stay:
    'Kinshasa has international standard hotels at premium prices. Outside the capital, expect simple lodges, mission guesthouses or camps. Book through a trusted operator and confirm that the property is open.',
  costs:
    'The DR Congo is one of the more expensive countries in Africa for visitors, because of the distances, limited infrastructure and security arrangements. Gorilla permits and park fees are set by the authorities and change, so ask your operator for the current price. Carry clean, recent US dollar notes.',
  tips: [
    'Check the official travel advice of your government for the exact region you plan to visit, and check it again shortly before you leave.',
    'A visa is required for most nationalities, and a yellow fever vaccination certificate is required. Confirm entry rules with the embassy or the official immigration service.',
    'Take malaria prevention advice from a travel clinic. The risk is high across the country.',
    'Buy travel insurance that covers the DR Congo, including medical evacuation. Many standard policies exclude areas with government warnings.',
    'Photography of officials, government buildings, airports and bridges can cause trouble. Ask your guide first.',
    'If you mainly want gorillas, compare the DR Congo with Uganda and Rwanda before deciding.',
  ],
  faqs: [
    { q: 'Is it safe to travel to the DR Congo?', a: 'It depends on the region. Large parts of the east have been affected by armed conflict, and many governments advise against travel there. Kinshasa and some other areas are different, but still need care. Always read your own government’s current advice and speak to an operator who is working in the area now.' },
    { q: 'Can I see gorillas in the DR Congo?', a: 'Yes, in Virunga National Park (mountain gorillas) and Kahuzi-Biega (eastern lowland gorillas), when security allows. Because access in the east has been interrupted, many visitors go to Uganda or Rwanda for gorillas instead.' },
    { q: 'Do I need a visa for the DR Congo?', a: 'Most travellers need a visa and a yellow fever certificate. Rules change, so confirm with the embassy or official immigration service before you book.' },
    { q: 'What is the difference between the DR Congo and the Republic of the Congo?', a: 'They are two separate countries on either side of the Congo River. The DR Congo (Kinshasa) is the much larger one. The Republic of the Congo has its capital in Brazzaville.' },
    { q: 'Which languages are spoken?', a: 'French is the official language. Lingala, Swahili, Kikongo and Tshiluba are widely spoken depending on the region.' },
  ],
  related: [
    { label: 'Bwindi gorilla trekking, Uganda', href: '/guides/uganda/bwindi' },
    { label: 'Rwanda Travel Guide', href: '/guides/rwanda' },
    { label: 'Uganda Travel Guide', href: '/guides/uganda' },
    { label: 'Visa and entry requirements', href: '/guides/visa-entry-requirements' },
    { label: 'Health and safety', href: '/guides/health-safety' },
  ],
  links: [
    { label: 'Virunga National Park', href: 'https://virunga.org' },
    { label: 'Lola ya Bonobo', href: 'https://www.lolayabonobo.org' },
  ],
  country: 'DR Congo',
  guideHref: '/guides',
  guideName: 'All Travel Guides',
  ctaNote: 'Ask the operator about current safety and access before you book.',
}

export default function DrCongoPage() {
  return <DestinationGuide d={data} />
}
