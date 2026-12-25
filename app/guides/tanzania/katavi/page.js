import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Katavi National Park Guide: Hippos, Buffalo & Remote Safari in Western Tanzania | OSARE',
  description:
    'Plan a trip to Katavi National Park in western Tanzania: huge hippo and buffalo herds, remote wilderness safaris, best time to visit, costs and how to get there.',
  path: '/guides/tanzania/katavi',
})

const data = {
  country: 'Tanzania',
  guideHref: '/guides/tanzania',
  guideName: 'Tanzania Travel Guide',
  ctaNote: 'For general planning information, see our Tanzania guide.',
  kicker: 'Tanzania Destination Guide',
  links: [{ label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.com' }],
  name: 'Katavi National Park',
  intro:
    'Katavi is one of Tanzania’s wildest and least visited parks. In the dry season hundreds of hippos crowd into shrinking pools, and buffalo herds can number in the hundreds or more.',
  heroImage:
    'https://images.unsplash.com/photo-1516466094808-e1b2ab1694bc?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'A lioness and her cub in Katavi National Park',
  facts: [
    { icon: '📍', title: 'Location', value: 'Far west of Tanzania, east of Lake Tanganyika' },
    { icon: '🦛', title: 'Famous for', value: 'Hippo and buffalo concentrations' },
    { icon: '🌾', title: 'Landscape', value: 'The Katisunga Plain and seasonal floodplains' },
    { icon: '✈️', title: 'Access', value: 'Mostly by air' },
  ],
  overview: [
    'Katavi sits deep in western Tanzania, far from the usual safari routes. Few travellers ever get here, and that is exactly the appeal: you can spend a whole game drive without seeing another vehicle.',
    'The park is a mix of open floodplains, miombo woodland and seasonal lakes. In the wet season the plains flood and the park turns green. As the dry season takes hold, the water shrinks into a few pools and rivers, and wildlife gathers around them in large numbers.',
    'That concentration is what Katavi is famous for. Late in the dry season, you can see crowded hippo pools, big buffalo herds, crocodiles, elephants and prides of lions all within a short distance of each other.',
  ],
  highlightsIntro: 'Three reasons to make the long journey to Katavi.',
  highlights: [
    { icon: '🦛', title: 'Crowded hippo pools', text: 'At the end of the dry season, hundreds of hippos gather in shrinking pools. It is one of the most dramatic sights in Tanzania.', color: 'blue' },
    { icon: '🐃', title: 'Huge buffalo herds', text: 'Buffalo gather in large herds on the plains, and lions follow them. Katavi is known for strong predator sightings.', color: 'amber' },
    { icon: '🌌', title: 'True wilderness', text: 'Very few camps and very few visitors. Katavi feels like a safari from decades ago.', color: 'green' },
  ],
  activitiesIntro:
    'A remote park with few camps and few other visitors.',
  activities: [
    { icon: '🦛', title: 'Hippo pools', text: 'At the end of the dry season, up to a thousand hippos can gather in a single muddy pool. Late September to early October is the best time to see this.', color: 'blue' },
    { icon: '🚙', title: 'Game drives', text: 'Game drives look for buffalo herds, elephants, zebra, giraffe and antelope, plus lions, leopards and other predators.', color: 'green' },
    { icon: '🥾', title: 'Walking safaris', text: 'Guided walks are possible at some camps, for travellers who want to feel the space of the wilderness.', color: 'amber' },
    { icon: '🐒', title: 'Combine with Mahale', text: 'Katavi works as a stop on the way to the chimpanzees of Mahale Mountains National Park.', color: 'purple' },
  ],
  photos: [
    { src: 'https://images.unsplash.com/photo-1516466094808-e1b2ab1694bc?q=80&w=800&auto=format&fit=crop', alt: 'A lioness and her cub in Katavi National Park', caption: 'A lioness and cub in Katavi' },
    { src: 'https://images.unsplash.com/photo-1667377532685-7048d322143e?q=80&w=800&auto=format&fit=crop', alt: 'A lioness with cubs in Katavi', caption: 'Lioness and cubs in Katavi' },
  ],
  wildlifeIntro: 'Animals most often seen in Katavi. Sightings are never guaranteed.',
  wildlife: [
    'Hippo', 'Crocodile', 'Buffalo', 'Elephant', 'Lion', 'Leopard', 'Giraffe', 'Zebra',
    'Roan antelope', 'Sable antelope', 'Topi', 'Eland', 'Impala', 'Waterbuck', 'Fish eagle', 'Storks',
  ],
  photoKeywords: ['katavi'],
  itinerary: {
    title: 'A Sample 4 Day Katavi Safari',
    intro: 'Most visitors fly in. Your operator will arrange the flights and adjust the plan to your camp.',
    days: [
      { title: 'Day 1: Fly in', text: 'Take a morning flight to the park’s airstrip, settle into camp and go out on a first game drive in the late afternoon.' },
      { title: 'Day 2: Plains and hippo pools', text: 'A full day on the Katisunga Plain and around the hippo pools, with a break at camp in the heat of the day.' },
      { title: 'Day 3: Walk and drive', text: 'A guided walk in the morning if your camp offers it, then an afternoon drive to look for lions and buffalo herds.' },
      { title: 'Day 4: Last drive and fly out', text: 'A short sunrise drive, breakfast, then your flight onward, for example to Mahale or back to Arusha or Dar es Salaam.' },
    ],
  },
  bestTime:
    'Katavi is a classic dry-season park. The best game viewing is from June or July to October, with August to October the peak. The wet season brings green scenery and birdlife, from about November to April.',
  gettingThere:
    'Katavi is remote. The easiest way is a flight from Dar es Salaam or Arusha, which takes several hours and may involve more than one flight. A long road journey is possible from Kigoma or Mbeya.',
  stay:
    'Only a few camps operate in Katavi, mostly small tented camps near the plains and seasonal lakes. Some are seasonal and close in the wet season, so book early.',
  costs:
    'Katavi is usually an expensive trip, because of the flights and the remote camps. Park fees are charged per person per day and prices change, so ask your operator for a current quote.',
  tips: [
    'Only a few camps operate, and some are seasonal, so book early.',
    'Katavi combines naturally with Mahale and Ruaha.',
    'Tsetse flies can be a nuisance in some areas, so wear light long sleeves and neutral colours.',
    'Park fees and flight prices change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'When is the best time to visit Katavi?', a: 'The dry season from June to October. August to October is the peak, when hippos and buffalo concentrate around the remaining water.' },
    { q: 'How do I get to Katavi National Park?', a: 'Most visitors fly from Dar es Salaam or Arusha, sometimes with a change of plane. A long road journey is possible from Kigoma or Mbeya.' },
    { q: 'Can I combine Katavi with Mahale?', a: 'Yes. Many operators combine Katavi and Mahale in one trip, with a flight between the two parks.' },
    { q: 'How many days do I need in Katavi?', a: 'Three to four nights is a good minimum, because of the travel time to reach the park.' },
    { q: 'Is Katavi crowded?', a: 'No. It is one of the quietest parks in Tanzania, with only a few camps.' },
  ],
  related: [
    { label: 'Mahale Mountains', href: '/guides/tanzania/mahale' },
    { label: 'Ruaha National Park', href: '/guides/tanzania/ruaha' },
    { label: 'Gombe Stream', href: '/guides/tanzania/gombe' },
    { label: 'Nyerere National Park', href: '/guides/tanzania/nyerere' },
    { label: 'Tanzania Travel Guide', href: '/guides/tanzania' },
  ],
}

export default function Page() {
  return <DestinationGuide d={data} />
}
