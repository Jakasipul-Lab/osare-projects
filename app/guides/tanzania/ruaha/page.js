import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const metadata = buildMetadata({
  title: 'Queen Elizabeth National Park Guide: Tree-Climbing Lions, Kazinga Channel & Best Time | OSARE',
  description:
    'Plan a trip to Queen Elizabeth National Park in Uganda: tree-climbing lions in Ishasha, the Kazinga Channel boat cruise, game drives, best time and how to get there.',
  path: '/guides/uganda/queen-elizabeth',
})

const data = {
  name: 'Queen Elizabeth National Park',
  kicker: 'Uganda Destination Guide',
  intro:
    'Queen Elizabeth National Park is known for open savannah, crater lakes, the Kazinga Channel and the tree-climbing lions of Ishasha. It is one of the most popular parks in Uganda.',
  heroImage:
    'https://images.unsplash.com/photo-1661882144744-d1c9c6bc0e22?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'Tree-climbing lions in Ishasha, Queen Elizabeth National Park',
  facts: [
    { icon: '📍', title: 'Location', value: 'Western Uganda' },
    { icon: '🚗', title: 'From Kampala', value: 'About 6 to 8 hours by road' },
    { icon: '🦁', title: 'Famous for', value: 'Tree-climbing lions in Ishasha' },
    { icon: '🦅', title: 'Birdlife', value: 'More than 600 bird species' },
  ],
  activitiesIntro:
    'The park offers boat trips, game drives and chimpanzee tracking in one area.',
  activities: [
    {
      icon: '🚤',
      title: 'Kazinga Channel boat cruise',
      text: 'The channel is a 32 km waterway connecting Lake George and Lake Edward. A cruise of about two hours gives close views of hippos, crocodiles, buffalo, elephants and many waterbirds.',
      color: 'blue',
    },
    {
      icon: '🚙',
      title: 'Game drives',
      text: 'Game drives usually focus on the Kasenyi Plains, where lions, buffalo and Uganda kob are common. Morning and evening drives give the best chances.',
      color: 'green',
    },
    {
      icon: '🦁',
      title: 'Tree-climbing lions of Ishasha',
      text: 'The Ishasha sector in the south is famous for lions resting in fig trees. Ask your guide about recent sightings.',
      color: 'amber',
    },
    {
      icon: '🐒',
      title: 'Chimpanzee tracking in Kyambura Gorge',
      text: 'Kyambura Gorge is a green sliver of forest that is home to chimpanzees and other primates, and it can be visited as a guided activity.',
      color: 'purple',
    },
  ],
  photos: [
    {
      src: 'https://images.unsplash.com/photo-1661882144744-d1c9c6bc0e22?q=80&w=800&auto=format&fit=crop',
      alt: 'Tree-climbing lions in Ishasha',
      caption: 'Tree-climbing lions of Ishasha',
    },
    {
      src: 'https://images.unsplash.com/photo-1660988251043-7998126125c9?q=80&w=800&auto=format&fit=crop',
      alt: 'Elephants drinking water from the Kazinga Channel',
      caption: 'Elephants at the Kazinga Channel',
    },
  ],
  bestTime:
    'Wildlife viewing is at its best in the two dry seasons: January to February and June to July. For birdwatching, visit between late May and September. The animals are not migratory, so wildlife can be seen all year.',
  gettingThere:
    'The park is around 6 to 8 hours by road from Kampala via the Kampala–Mbarara highway, continuing towards Kasese or Bushenyi depending on the sector. Flights are possible to the Mweya airstrip inside the park or to Kasese airport.',
  tips: [
    'Choose your base by activity: Kasenyi and Mweya for the channel and plains, Ishasha for the tree-climbing lions.',
    'The park combines well with Kibale (chimpanzees) and Bwindi (gorillas) on a western Uganda circuit.',
    'Park fees and activity prices change. Ask your operator for current prices.',
  ],
  links: [
    { label: 'Uganda Wildlife Authority', href: 'https://ugandawildlife.org' },
    { label: 'Uganda Tourism Board', href: 'https://www.visituganda.com' },
    { label: 'Uganda e-Visa (Immigration)', href: 'https://visas.immigration.go.ug' },
  ],
}

export default function QueenElizabethPage() {
  return <DestinationGuide d={data} />
}
