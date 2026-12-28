import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const metadata = buildMetadata({
  title: 'Bwindi Gorilla Trekking 2027: Permit Prices, Sectors & Best Time | OSARE',
  description:
    'Gorilla trekking in Bwindi, Uganda: 2027 permits cost USD 800 (USD 600 in April, May and November), the four sectors, best time, how fit you need to be and how to get there.',
  path: '/guides/uganda/bwindi',
})

const data = {
  vendors: [
    { name: 'Brovad Tours and Travel', text: 'Uganda gorilla tours.', href: '/safari/brovad-tours-and-travel-uganda-gorilla-tours-822eff45' },
    { name: 'Gorilla Encounters', text: 'Gorilla trekking trips.', href: '/safari/gorilla-encounters-gorilla-trekking-761c65ea' },
    { name: 'Umurage Eco Safaris', text: 'Gorilla trekking and day tours in Rwanda.', href: '/safari/umurage-eco-safaris-rwanda-gorilla-trekking-and-day-tours-309ea479' },
  ],
  name: 'Bwindi Impenetrable National Park',
  kicker: 'Uganda Destination Guide',
  intro:
    'Bwindi is Uganda’s leading gorilla trekking destination. The forest is divided into four trekking sectors, and the sector on your permit decides where you stay and how you travel.',
  heroImage:
    'https://images.unsplash.com/photo-1672932238132-3cf53963c73c?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'Mountain gorilla in Bwindi Impenetrable Forest',
  facts: [
    { icon: '📍', title: 'Location', value: 'South-western Uganda' },
    { icon: '🚗', title: 'From Kampala', value: 'A full day by road, around 8 to 9 hours' },
    { icon: '🦍', title: 'Main activity', value: 'Gorilla trekking' },
    { icon: '🧭', title: 'Trekking sectors', value: 'Buhoma, Ruhija, Rushaga, Nkuringo' },
  ],
  overview: [
    'Bwindi Impenetrable National Park is an ancient rainforest on steep hills in the far south west of Uganda. It is a UNESCO World Heritage Site, and it protects about half of the world’s remaining mountain gorillas, which makes it one of the most important conservation areas in Africa.',
    'The forest is thick, green and very steep, which is how it earned its name. Gorillas live in family groups, and some of these groups have been gradually habituated to the presence of people, so rangers can take small groups of visitors to meet them.',
    'A gorilla trek is usually the high point of a trip to Uganda. After a ranger briefing in the morning, you walk into the forest with a guide and trackers, find the family, and spend one hour sitting quietly within a few metres of these huge, gentle animals.',
  ],
  highlightsIntro: 'Why Bwindi is on so many travellers’ lists.',
  highlights: [
    { icon: '🦍', title: 'Mountain gorillas', text: 'Spend one hour with a habituated gorilla family. For most people it is the most memorable wildlife encounter of their life.', color: 'green' },
    { icon: '🌳', title: 'Ancient rainforest', text: 'One of the oldest and most biologically rich forests in Africa, with hundreds of bird, butterfly and tree species.', color: 'blue' },
    { icon: '🪘', title: 'Batwa culture', text: 'Visit the Batwa, the original forest people, to learn how they lived and what the forest means to them.', color: 'purple' },
  ],
  activitiesIntro:
    'Gorilla trekking is the main reason to visit, but the forest offers more.',
  activities: [
    { icon: '🦍', title: 'Gorilla trekking', text: 'Treks start in the morning after a ranger briefing, and a permit gives you one hour with a habituated gorilla family. Trails are generally moderately to highly challenging, depending on where the family is that day.', color: 'green' },
    { icon: '⏱️', title: 'Gorilla habituation experience', text: 'A longer encounter of about four hours, spent with trackers and researchers and a semi-habituated gorilla group. From January 2027 the permit is USD 1,800 for foreign non-residents.', color: 'amber' },
    { icon: '🪘', title: 'Batwa cultural visits', text: 'Community visits give insight into the forest people who lived in this area, and are offered near the trekking sectors.', color: 'purple' },
    { icon: '🌿', title: 'Forest nature walks', text: 'Guided walks in the forest and around the sector are an option for travellers who want more time in the forest.', color: 'blue' },
  ],
  photos: [
    { src: 'https://images.unsplash.com/photo-1672932238132-3cf53963c73c?q=80&w=800&auto=format&fit=crop', alt: 'Mountain gorilla in Bwindi forest', caption: 'Mountain gorilla in Bwindi' },
    { src: 'https://images.unsplash.com/photo-1669830512962-6624050ffd6a?q=80&w=800&auto=format&fit=crop', alt: 'A gorilla in the forest', caption: 'Gorilla in the forest' },
  ],
  wildlifeTitle: 'Wildlife in Bwindi',
  wildlifeIntro: 'Gorillas are the headline, but the forest is full of life.',
  wildlife: [
    'Mountain gorilla', 'Chimpanzee', 'L’Hoest’s monkey', 'Black and white colobus', 'Blue monkey',
    'Red-tailed monkey', 'Forest elephant', 'African green broadbill', 'Hornbills', 'Turacos', 'Butterflies',
  ],
  photoKeywords: ['bwindi', 'gorilla'],
  itinerary: {
    title: 'A Sample 3 Day Gorilla Trip',
    intro: 'A short plan if you fly into Entebbe. Most operators will build it around your permit date.',
    days: [
      { title: 'Day 1: Travel to Bwindi', text: 'Fly or drive from Kampala to the sector on your permit, and settle into a lodge near the trailhead.' },
      { title: 'Day 2: Gorilla trek', text: 'Join the ranger briefing in the morning, trek into the forest, spend one hour with the gorillas and return to the lodge in the afternoon.' },
      { title: 'Day 3: Return', text: 'Optionally visit a Batwa community or take a nature walk, then travel back to Kampala or on to Queen Elizabeth National Park.' },
    ],
  },
  bestTime:
    'Gorilla trekking is possible all year, but it is easiest in the dry months: June to August and December to February. Permits sell out early in these months, so book well ahead.',
  gettingThere:
    'Most visitors drive from Kampala in a 4x4, a journey of a full day. Buhoma and Ruhija are reached from the north and east, and Rushaga and Nkuringo through Kisoro in the south. You can also fly: Kihihi airstrip is closest to Buhoma and Ruhija, and Kisoro is closest to Rushaga and Nkuringo. From either airstrip, expect a drive of roughly 1.5 hours to the trekking sector.',
  stay:
    'Lodges and camps are spread around the four sectors, from simple budget camps to luxury lodges with forest views. Book a lodge in the same sector as your permit, because the sectors are far apart.',
  costs:
    'The gorilla permit is the main cost, sold per person per trek. For 2027 it is USD 800 for foreign non-residents and USD 700 for foreign residents, with a lower rate of USD 600 and USD 500 in April, May and November. The four-hour habituation permit is USD 1,800 for foreign non-residents. Prices are set by the Uganda Wildlife Authority and can change, so confirm with your operator. Allow for transport, accommodation and a tip for the rangers and porters.',
  tips: [
    'Your permit is for one specific sector. Book a lodge in the same sector, because the sectors are far apart and not connected by quick roads.',
    'Buhoma is the original and most accessible sector, with the most established tourism infrastructure.',
    'Ruhija is the largest sector, and Rushaga offers the most variety of gorilla groups.',
    'Hiring a porter is worth it. It helps local families and makes the steep trail easier.',
    'You must be at least 15 years old to trek, and anyone who is ill should not go, to protect the gorillas.',
    'See the main Uganda guide for visas and health rules.',
  ],
  faqs: [
    { q: 'How much is a gorilla permit in Bwindi in 2027?', a: 'USD 800 per person for foreign non-residents, or USD 600 in April, May and November. The longer habituation experience is USD 1,800. Prices are set by the Uganda Wildlife Authority, so confirm the current rate when you book.' },
    { q: 'How fit do I need to be for gorilla trekking?', a: 'A moderate level of fitness is enough. Treks can last from one to several hours each way on steep, muddy trails. You can hire a porter to carry your bag and help you on difficult sections.' },
    { q: 'How long do you spend with the gorillas?', a: 'One hour once you find the family. The total trek time depends on where the gorillas are that day.' },
    { q: 'What is the best time to go to Bwindi?', a: 'The drier months, June to August and December to February, are the easiest for walking, but trekking is possible all year.' },
    { q: 'How do I choose a sector?', a: 'Buhoma is the easiest to reach and has the most facilities. Rushaga has the most gorilla families. Ruhija and Nkuringo offer quieter, more remote experiences. Your operator can match the sector to your fitness and itinerary.' },
    { q: 'How far ahead should I book my permit?', a: 'Several months ahead for the dry seasons, because permits are limited each day and sell out.' },
  ],
  related: [
    { label: 'Queen Elizabeth National Park', href: '/guides/uganda/queen-elizabeth' },
    { label: 'Kibale Forest (chimpanzees)', href: '/guides/uganda/kibale' },
    { label: 'Murchison Falls', href: '/guides/uganda/murchison-falls' },
    { label: 'Kampala', href: '/guides/uganda/kampala' },
    { label: 'Uganda Travel Guide', href: '/guides/uganda' },
  ],
  links: [
    { label: 'Uganda Wildlife Authority', href: 'https://ugandawildlife.org' },
    { label: 'Uganda Tourism Board', href: 'https://www.visituganda.com' },
    { label: 'Uganda e-Visa (Immigration)', href: 'https://visas.immigration.go.ug' },
  ],
}

export default function BwindiPage() {
  return <DestinationGuide d={data} />
}
