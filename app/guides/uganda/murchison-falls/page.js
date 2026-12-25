import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Murchison Falls National Park Guide: Nile Cruise, Game Drives & Best Time | OSARE',
  description:
    'Plan a trip to Murchison Falls National Park in Uganda: the Nile boat cruise, the falls, game drives, shoebill birdwatching, Budongo Forest chimpanzees, best time, costs and how to get there.',
  path: '/guides/uganda/murchison-falls',
})

const data = {
  name: 'Murchison Falls National Park',
  kicker: 'Uganda Destination Guide',
  intro:
    'Murchison Falls is where the Nile squeezes through a narrow gap and drops more than 40 metres. The park combines the falls, river cruises and savannah game drives in one trip.',
  heroImage:
    'https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'The Nile at Murchison Falls in northern Uganda',
  facts: [
    { icon: '📍', title: 'Location', value: 'North-western Uganda' },
    { icon: '🚗', title: 'From Kampala', value: 'About 4 to 6 hours by road' },
    { icon: '🌊', title: 'Main sight', value: 'Murchison Falls on the Nile' },
    { icon: '🦒', title: 'Wildlife', value: 'Giraffes, elephants, lions, hippos, crocodiles' },
  ],
  overview: [
    'Murchison Falls National Park is Uganda’s largest national park, lying in the north west of the country where the Nile flows from Lake Victoria towards Lake Albert. The river is the heart of the park, and almost every activity is built around it.',
    'The famous falls are where the Nile is forced through a very narrow rocky gap, then drops in a thundering cascade. You can see them from the bottom on a boat cruise, or walk to the top and feel the spray and the power of the water.',
    'North of the river the land opens into savannah, with palm trees, grassland and woodland. It is a good park for classic game drives, and it is quieter than many of the more famous parks in East Africa.',
  ],
  highlightsIntro: 'The best of Murchison Falls.',
  highlights: [
    { icon: '🌊', title: 'The falls', text: 'One of the most powerful waterfalls in Africa, seen from the river below or from a viewpoint at the top.', color: 'blue' },
    { icon: '🚤', title: 'Nile boat cruise', text: 'A relaxed cruise with hippos, crocodiles, elephants and a huge range of birds along the banks.', color: 'green' },
    { icon: '🦒', title: 'Giraffes and big game', text: 'Giraffes, elephants, buffalo and lions on open savannah north of the river.', color: 'amber' },
  ],
  activitiesIntro:
    'Most visitors combine a river cruise, a game drive and a visit to the falls.',
  activities: [
    { icon: '🚤', title: 'Nile boat cruise', text: 'Boat trips run to the base of the falls along a stretch of the Nile alive with hippos, crocodiles and birds. The downstream cruise passes the Nile delta, a good area for birdwatching where shoebill storks can be seen.', color: 'blue' },
    { icon: '🚙', title: 'Game drives', text: 'Game drives take place mainly on the northern bank of the Nile and offer chances to see lions, giraffes, elephants, buffalo and antelopes. Early morning and late afternoon are the best times.', color: 'green' },
    { icon: '🥾', title: 'Hike to the top of the falls', text: 'From the viewpoints near the falls you can feel the force of the Nile. Many itineraries include a visit to the top of the falls.', color: 'amber' },
    { icon: '🐒', title: 'Chimpanzees and birds', text: 'Chimpanzee tracking is possible in Budongo Forest nearby, and the park is one of the best places to look for the rare shoebill.', color: 'purple' },
  ],
  photos: [
    { src: 'https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=800&auto=format&fit=crop', alt: 'The Nile at Murchison Falls', caption: 'Murchison Falls on the Nile' },
    { src: 'https://images.unsplash.com/photo-1665081661649-8656335a6cbb?q=80&w=800&auto=format&fit=crop', alt: 'Giraffes crossing a road in Murchison Falls National Park', caption: 'Giraffes in the park' },
  ],
  wildlifeTitle: 'Wildlife in Murchison Falls',
  wildlifeIntro: 'Animals and birds often seen in the park. Sightings are never guaranteed.',
  wildlife: [
    'Giraffe', 'Elephant', 'Buffalo', 'Lion', 'Leopard', 'Hippo', 'Nile crocodile', 'Uganda kob',
    'Oribi', 'Hartebeest', 'Waterbuck', 'Warthog', 'Chimpanzee (Budongo)', 'Shoebill', 'Fish eagle', 'Bee-eaters',
  ],
  photoKeywords: ['murchison', 'nile cruise'],
  itinerary: {
    title: 'A Sample 3 Day Murchison Falls Trip',
    intro: 'A simple plan from Kampala. Many operators also add a stop at the Ziwa rhino sanctuary on the way.',
    days: [
      { title: 'Day 1: Drive to the park', text: 'Travel from Kampala, optionally stopping to track rhinos at Ziwa, and arrive in time for an afternoon at your lodge near the Nile.' },
      { title: 'Day 2: Game drive and Nile cruise', text: 'An early game drive north of the river, then an afternoon boat cruise up to the base of the falls.' },
      { title: 'Day 3: Top of the falls and return', text: 'Walk to the top of the falls in the morning, then drive back to Kampala or on towards the west.' },
    ],
  },
  bestTime:
    'For the best wildlife viewing, plan your visit in the dry months: December to February and June to September. The park can be visited all year. Rain is heaviest in roughly March to May and in October and November, when some roads are slow.',
  gettingThere:
    'By road, the park is roughly 4 to 6 hours from Kampala, depending on the route and traffic. Most visitors travel with a guided tour that includes transport. Crossing the Nile to the northern game drive area is by ferry at Paraa.',
  stay:
    'Lodges and camps sit on both sides of the Nile, with views over the river. Choose a lodge on the north bank if game drives are your priority, or on the south bank for an easier drive in and a closer start to the falls.',
  costs:
    'Park entry is charged per person per day, and the boat cruise, game drives and activities are priced separately. Prices change, so ask your operator for a current quote.',
  tips: [
    'Two to four days is an ideal length for a visit.',
    'The park is a long drive from Kampala and from Uganda’s other main parks, so many itineraries break the journey with stops.',
    'Bring binoculars for the boat cruise. The birdlife is excellent.',
    'Park fees and activity prices change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'How high is Murchison Falls?', a: 'The Nile drops more than 40 metres at the falls after being squeezed through a very narrow gap in the rock.' },
    { q: 'When is the best time to visit Murchison Falls?', a: 'The dry months, December to February and June to September, are the best for game viewing. The park is open all year.' },
    { q: 'Can I see the shoebill at Murchison Falls?', a: 'It is possible. The Nile delta area is one of the better places in Uganda to look for it, but sightings are never guaranteed.' },
    { q: 'How many days do I need?', a: 'Two to three days is enough for the boat cruise, a game drive and the falls. Add more if you want to track chimpanzees in Budongo.' },
    { q: 'How far is Murchison Falls from Kampala?', a: 'Roughly 4 to 6 hours by road depending on the route and traffic.' },
  ],
  related: [
    { label: 'Queen Elizabeth National Park', href: '/guides/uganda/queen-elizabeth' },
    { label: 'Kibale Forest (chimpanzees)', href: '/guides/uganda/kibale' },
    { label: 'Jinja (source of the Nile)', href: '/guides/uganda/jinja' },
    { label: 'Kampala', href: '/guides/uganda/kampala' },
    { label: 'Uganda Travel Guide', href: '/guides/uganda' },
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
