import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const metadata = buildMetadata({
  title: 'Murchison Falls National Park Guide: Boat Cruise, Game Drives & Best Time | OSARE',
  description:
    'Plan a trip to Murchison Falls National Park in Uganda: the Nile boat cruise, game drives, the falls, best time to visit and how to get there from Kampala.',
  path: '/guides/uganda/murchison-falls',
})

const data = {
  name: 'Murchison Falls National Park',
  kicker: 'Uganda Destination Guide',
  intro:
    'Murchison Falls is where the Nile squeezes through a narrow gap and drops 45 metres. The park combines the falls, river cruises and savannah game drives in one trip.',
  heroImage:
    'https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'The Nile at Murchison Falls in northern Uganda',
  facts: [
    { icon: '📍', title: 'Location', value: 'North-western Uganda' },
    { icon: '🚗', title: 'From Kampala', value: 'About 4 to 6 hours by road' },
    { icon: '🌊', title: 'Main sight', value: 'Murchison Falls on the Nile' },
    { icon: '🦒', title: 'Wildlife', value: 'Giraffes, elephants, lions, hippos, crocodiles' },
  ],
  activitiesIntro:
    'Most visitors combine a river cruise, a game drive and a visit to the falls.',
  activities: [
    {
      icon: '🚤',
      title: 'Nile boat cruise',
      text: 'Boat trips run to the base of the falls along a stretch of the Nile alive with hippos, crocodiles and birds. The downstream cruise passes the Nile delta, a good area for birdwatching where shoebill storks can be seen.',
      color: 'blue',
    },
    {
      icon: '🚙',
      title: 'Game drives',
      text: 'Game drives take place mainly on the northern bank of the Nile and offer chances to see lions, giraffes, elephants, buffalo and antelopes. Early morning and late afternoon are the best times.',
      color: 'green',
    },
    {
      icon: '🥾',
      title: 'Hike to the top of the falls',
      text: 'From the viewpoints near the falls you can feel the force of the Nile. Many itineraries include a visit to the top of the falls.',
      color: 'amber',
    },
    {
      icon: '🐒',
      title: 'Chimpanzees and birds',
      text: 'Chimpanzee tracking is possible in Budongo Forest nearby, and the park is one of the best places to look for the rare shoebill.',
      color: 'purple',
    },
  ],
  photos: [
    {
      src: 'https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=800&auto=format&fit=crop',
      alt: 'The Nile at Murchison Falls',
      caption: 'Murchison Falls on the Nile',
    },
    {
      src: 'https://images.unsplash.com/photo-1665081661649-8656335a6cbb?q=80&w=800&auto=format&fit=crop',
      alt: 'Giraffes crossing a road in Murchison Falls National Park',
      caption: 'Giraffes in the park',
    },
  ],
  bestTime:
    'For the best wildlife viewing, plan your visit in the dry months: December to February and June to September. The park can be visited all year. The wettest months are April to May and August to October.',
  gettingThere:
    'By road, the park is roughly 4 to 6 hours from Kampala, depending on the route and traffic. Most visitors travel with a guided tour that includes transport.',
  tips: [
    'Two to four days is an ideal length for a visit.',
    'The park is a long drive from Kampala and from Uganda’s other main parks, so many itineraries break the journey with stops.',
    'Park fees and activity prices change. Ask your operator for current prices.',
  ],
  links: [
    { label: 'Uganda Wildlife Authority', href: 'https://ugandawildlife.org' },
    { label: 'Uganda Tourism Board', href: 'https://www.visituganda.com' },
    { label: 'Uganda e-Visa (Immigration)', href: 'https://visas.immigration.go.ug' },
  ],
}

export default function MurchisonFallsPage() {
  return <DestinationGuide d={data} />
}
