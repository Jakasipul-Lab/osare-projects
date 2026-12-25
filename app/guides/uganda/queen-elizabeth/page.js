import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Queen Elizabeth National Park Guide: Tree-Climbing Lions, Kazinga Channel & Best Time | OSARE',
  description:
    'Plan a trip to Queen Elizabeth National Park in Uganda: tree-climbing lions in Ishasha, the Kazinga Channel boat cruise, Kyambura Gorge chimpanzees, game drives, best time, costs and how to get there.',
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
  overview: [
    'Queen Elizabeth National Park lies in the west of Uganda, between Lake George and Lake Edward and in the shadow of the Rwenzori Mountains. It is a varied park: open grassland, wooded areas, swamps, crater lakes and a long channel full of hippos.',
    'It is one of the few places where you can combine a classic savannah safari with a chimpanzee trek and a boat cruise on the same trip. That variety, together with good roads from Kampala, is why it is often paired with Bwindi on a longer Uganda itinerary.',
    'The park is also a good place for birdwatchers. More than 600 bird species have been recorded, and the Kazinga Channel is especially rich in waterbirds.',
  ],
  highlightsIntro: 'The best reasons to visit Queen Elizabeth.',
  highlights: [
    { icon: '🦁', title: 'Tree-climbing lions', text: 'In the quiet Ishasha sector in the south, lions are often seen resting in the branches of large fig trees.', color: 'amber' },
    { icon: '🚤', title: 'Kazinga Channel', text: 'A boat cruise brings you close to hippos, crocodiles, buffalo and elephants coming down to drink.', color: 'blue' },
    { icon: '🐒', title: 'Kyambura Gorge', text: 'A green gorge of forest in the savannah, home to chimpanzees and other primates.', color: 'green' },
  ],
  activitiesIntro:
    'The park offers boat trips, game drives and chimpanzee tracking in one area.',
  activities: [
    { icon: '🚤', title: 'Kazinga Channel boat cruise', text: 'The channel is a 32 km waterway connecting Lake George and Lake Edward. A cruise of about two hours gives close views of hippos, crocodiles, buffalo, elephants and many waterbirds.', color: 'blue' },
    { icon: '🚙', title: 'Game drives', text: 'Game drives usually focus on the Kasenyi Plains, where lions, buffalo and Uganda kob are common. Morning and evening drives give the best chances.', color: 'green' },
    { icon: '🌳', title: 'Tree-climbing lions of Ishasha', text: 'The Ishasha sector in the south is famous for lions resting in fig trees. Ask your guide about recent sightings.', color: 'amber' },
    { icon: '🐒', title: 'Chimpanzee tracking in Kyambura Gorge', text: 'Kyambura Gorge is a green sliver of forest that is home to chimpanzees and other primates, and it can be visited as a guided activity.', color: 'purple' },
  ],
  photos: [
    { src: 'https://images.unsplash.com/photo-1661882144744-d1c9c6bc0e22?q=80&w=800&auto=format&fit=crop', alt: 'Tree-climbing lions in Ishasha', caption: 'Tree-climbing lions of Ishasha' },
    { src: 'https://images.unsplash.com/photo-1660988251043-7998126125c9?q=80&w=800&auto=format&fit=crop', alt: 'Elephants drinking water from the Kazinga Channel', caption: 'Elephants at the Kazinga Channel' },
  ],
  wildlifeTitle: 'Wildlife in Queen Elizabeth',
  wildlifeIntro: 'Animals and birds often seen in the park. Sightings are never guaranteed.',
  wildlife: [
    'Lion', 'Leopard', 'Elephant', 'Hippo', 'Buffalo', 'Uganda kob', 'Topi', 'Waterbuck', 'Warthog',
    'Chimpanzee', 'Giant forest hog', 'Crocodile', 'African fish eagle', 'Pelicans', 'Shoebill (rare)',
  ],
  photoKeywords: ['queen elizabeth', 'kazinga'],
  itinerary: {
    title: 'A Sample 3 Day Queen Elizabeth Trip',
    intro: 'A simple plan if you travel by road from Kampala or from Bwindi.',
    days: [
      { title: 'Day 1: Arrive and game drive', text: 'Travel to the park, check in at your lodge and take an afternoon game drive on the Kasenyi Plains.' },
      { title: 'Day 2: Kazinga cruise and Kyambura', text: 'Visit Kyambura Gorge in the early morning if you want to track chimpanzees, then take the Kazinga Channel boat cruise in the afternoon.' },
      { title: 'Day 3: Ishasha and onward', text: 'Travel south through the Ishasha sector to look for tree-climbing lions on your way to Bwindi, or return towards Kampala.' },
    ],
  },
  bestTime:
    'The dry seasons, from December to February and from June to August, are the best for game viewing, when animals gather near water. The park is open and green all year, and the wet months are good for birdwatching.',
  gettingThere:
    'Queen Elizabeth is a long drive from Kampala, usually six to eight hours on good roads. It is easy to combine with Bwindi, Kibale or Fort Portal, and some visitors fly into airstrips in or near the park.',
  stay:
    'Lodges range from simple budget camps to luxury lodges overlooking the Kazinga Channel. Choose a lodge near the area you want to focus on: the north for the channel and plains, or the south for Ishasha.',
  costs:
    'Park entry is charged per person per day, and the Kazinga cruise, chimpanzee tracking and other activities are priced separately. Fees change, so ask your operator for a current quote.',
  tips: [
    'Queen Elizabeth is a very good stop between Bwindi and Kibale or Murchison Falls.',
    'The Ishasha sector is a long way south, so plan extra time if you want the tree-climbing lions.',
    'Bring binoculars. The birdlife is excellent, especially along the channel.',
    'Park fees and activity prices change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'What is Queen Elizabeth National Park famous for?', a: 'The tree-climbing lions of Ishasha, the Kazinga Channel with its hippos and elephants, and Kyambura Gorge with its chimpanzees.' },
    { q: 'When is the best time to visit Queen Elizabeth?', a: 'The dry seasons, December to February and June to August, are best for game viewing. The park is open all year.' },
    { q: 'How many days do I need?', a: 'Two to three days lets you do a game drive, the boat cruise and one other activity such as chimpanzee tracking.' },
    { q: 'Can I see tree-climbing lions every time?', a: 'No. They are famous, but sightings are never guaranteed. Ask your guide about recent sightings in Ishasha.' },
    { q: 'How far is it from Kampala?', a: 'Usually six to eight hours by road, depending on traffic and the route.' },
  ],
  related: [
    { label: 'Bwindi (gorillas)', href: '/guides/uganda/bwindi' },
    { label: 'Kibale Forest (chimpanzees)', href: '/guides/uganda/kibale' },
    { label: 'Murchison Falls', href: '/guides/uganda/murchison-falls' },
    { label: 'Jinja', href: '/guides/uganda/jinja' },
    { label: 'Uganda Travel Guide', href: '/guides/uganda' },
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
