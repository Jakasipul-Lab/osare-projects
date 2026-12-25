import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const metadata = buildMetadata({
  title: 'Bwindi Impenetrable National Park Guide: Gorilla Trekking Sectors, Best Time & Access | OSARE',
  description:
    'Plan gorilla trekking in Bwindi Impenetrable National Park, Uganda: the four sectors (Buhoma, Ruhija, Rushaga, Nkuringo), best time to go and how to get there.',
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
  activitiesIntro:
    'Gorilla trekking is the main reason to visit, but the forest offers more.',
  activities: [
    {
      icon: '🦍',
      title: 'Gorilla trekking',
      text: 'Treks start in the morning after a ranger briefing, and a permit gives you one hour with a habituated gorilla family. Trails are generally moderately to highly challenging, depending on where the family is that day.',
      color: 'green',
    },
    {
      icon: '⏱️',
      title: 'Gorilla habituation experience',
      text: 'A longer encounter of about four hours, spent with trackers and researchers and a semi-habituated gorilla group. It costs more than a standard permit, so ask your operator for the current price.',
      color: 'amber',
    },
    {
      icon: '🪘',
      title: 'Batwa cultural visits',
      text: 'Community visits give insight into the forest people who lived in this area, and are offered near the trekking sectors.',
      color: 'purple',
    },
    {
      icon: '🌿',
      title: 'Forest nature walks',
      text: 'Guided walks in the forest and around the sector are an option for travellers who want more time in the forest.',
      color: 'blue',
    },
  ],
  photos: [
    {
      src: 'https://images.unsplash.com/photo-1672932238132-3cf53963c73c?q=80&w=800&auto=format&fit=crop',
      alt: 'Mountain gorilla in Bwindi forest',
      caption: 'Mountain gorilla in Bwindi',
    },
    {
      src: 'https://images.unsplash.com/photo-1669830512962-6624050ffd6a?q=80&w=800&auto=format&fit=crop',
      alt: 'A gorilla in the forest',
      caption: 'Gorilla in the forest',
    },
  ],
  bestTime:
    'Gorilla trekking is possible all year, but it is easiest in the dry months: June to August and December to February. Permits sell out early in these months, so book well ahead.',
  gettingThere:
    'Most visitors drive from Kampala in a 4x4, a journey of a full day. Buhoma and Ruhija are reached from the north and east, and Rushaga and Nkuringo through Kisoro in the south. You can also fly: Kihihi airstrip is closest to Buhoma and Ruhija, and Kisoro is closest to Rushaga and Nkuringo. From either airstrip, expect a drive of roughly 1.5 hours to the trekking sector.',
  tips: [
    'Your permit is for one specific sector. Book a lodge in the same sector, because the sectors are far apart and not connected by quick roads.',
    'Buhoma is the original and most accessible sector, with the most established tourism infrastructure.',
    'Ruhija is the largest sector, and Rushaga offers the most variety of gorilla groups.',
    'See the main Uganda guide for permit prices, visas and health rules.',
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
