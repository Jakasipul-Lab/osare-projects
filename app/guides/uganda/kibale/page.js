import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const metadata = buildMetadata({
  title: 'Kibale National Park Guide: Chimpanzee Trekking, Best Time & How to Get There | OSARE',
  description:
    'Plan chimpanzee trekking in Kibale National Park, Uganda: Kanyanchu, habituation experience, Bigodi walks, best time to visit and how to get there from Kampala.',
  path: '/guides/uganda/kibale',
})

const data = {
  name: 'Kibale National Park',
  kicker: 'Uganda Destination Guide',
  intro:
    'Kibale is Uganda’s leading chimpanzee trekking destination, with rainforest, crater lakes nearby and more primate species than most places in East Africa.',
  heroImage:
    'https://images.unsplash.com/photo-1742328114761-18b9304e0c95?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'Chimpanzee sitting on a branch in Kibale National Park',
  facts: [
    { icon: '📍', title: 'Location', value: 'Western Uganda, near Fort Portal' },
    { icon: '🚗', title: 'From Kampala', value: 'About 5 to 6 hours by road' },
    { icon: '🐒', title: 'Main activity', value: 'Chimpanzee trekking' },
    { icon: '🌳', title: 'Primates', value: '13 primate species' },
  ],
  activitiesIntro:
    'Chimpanzee trekking is the main activity, with other forest experiences around it.',
  activities: [
    {
      icon: '🐒',
      title: 'Chimpanzee trekking',
      text: 'Visitors track habituated chimpanzee communities from Kanyanchu Visitor Centre with Uganda Wildlife Authority ranger guides.',
      color: 'green',
    },
    {
      icon: '⏱️',
      title: 'Chimpanzee habituation experience',
      text: 'This gives visitors more time with the chimpanzees than standard trekking. It needs more time, patience and energy, but offers a stronger understanding of chimpanzee behaviour.',
      color: 'amber',
    },
    {
      icon: '🥾',
      title: 'Bigodi community walks',
      text: 'Nature walks and village visits are offered in the neighbouring Bigodi community.',
      color: 'blue',
    },
    {
      icon: '🌋',
      title: 'Crater lakes near Fort Portal',
      text: 'Most people spend a few days in the area, using it as a base to track chimpanzees and visit the nearby crater lakes.',
      color: 'purple',
    },
  ],
  photos: [
    {
      src: 'https://images.unsplash.com/photo-1742328114761-18b9304e0c95?q=80&w=800&auto=format&fit=crop',
      alt: 'Chimpanzee sitting on a tree branch in Kibale',
      caption: 'Chimpanzee in Kibale',
    },
    {
      src: 'https://images.unsplash.com/photo-1668140304444-2f0e78acd7ab?q=80&w=800&auto=format&fit=crop',
      alt: 'A chimpanzee clinging to a small tree in Kibale National Park',
      caption: 'Chimpanzee in the forest',
    },
  ],
  bestTime:
    'Kibale can be visited all year. The best periods for chimpanzee trekking are the dry seasons, from June to September and December to February, when trails are easier to walk.',
  gettingThere:
    'By road, the park is about 320 to 330 km from Kampala, roughly 5 to 6 hours, via Mityana, Mubende and Fort Portal. Fort Portal is the gateway town, and Kanyanchu Visitor Centre is about 35 km from there. From Queen Elizabeth National Park (Mweya) it is roughly 2.5 to 3 hours by road.',
  tips: [
    'Chimpanzee trekking is busy in peak seasons, so book ahead.',
    'Kibale works well in a western Uganda primate trip together with Bwindi and Queen Elizabeth National Park.',
    'Permit prices change. Ask your operator for current prices.',
  ],
  links: [
    { label: 'Uganda Wildlife Authority', href: 'https://ugandawildlife.org' },
    { label: 'Uganda Tourism Board', href: 'https://www.visituganda.com' },
    { label: 'Uganda e-Visa (Immigration)', href: 'https://visas.immigration.go.ug' },
  ],
}

export default function KibalePage() {
  return <DestinationGuide d={data} />
}
