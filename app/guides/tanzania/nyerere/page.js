import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Nyerere National Park (Selous) Guide: Boat Safaris, Walking Safaris & Best Time | OSARE',
  description:
    'Plan a safari to Nyerere National Park, formerly Selous, in Tanzania: boat safaris on the Rufiji River, walking safaris, wildlife, best time to visit, costs and how to get there.',
  path: '/guides/tanzania/nyerere',
})

const data = {
  country: 'Tanzania',
  guideHref: '/guides/tanzania',
  guideName: 'Tanzania Travel Guide',
  ctaNote: 'For general planning information, see our Tanzania guide.',
  kicker: 'Tanzania Destination Guide',
  links: [{ label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.com' }],
  name: 'Nyerere National Park',
  intro:
    'Nyerere National Park, formerly part of the Selous Game Reserve, is Tanzania’s largest national park. The Rufiji River makes it one of the few places where you can combine game drives, boat safaris and walking safaris.',
  heroImage:
    'https://images.unsplash.com/photo-1737553108420-0005ff0d8323?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'A herd of hippos in Nyerere National Park',
  facts: [
    { icon: '📍', title: 'Location', value: 'Southern Tanzania' },
    { icon: '🛶', title: 'Famous for', value: 'Boat safaris on the Rufiji River' },
    { icon: '🐊', title: 'Wildlife', value: 'Hippos, crocodiles, elephants, lions, wild dogs' },
    { icon: '✈️', title: 'Access', value: 'Short flight from Dar es Salaam' },
  ],
  overview: [
    'Nyerere is a huge park of rivers, lakes, open plains and thick woodland in southern Tanzania. It was created in 2019 from the northern part of the old Selous Game Reserve, and the Selous name is still widely used by travellers and operators.',
    'What sets it apart is water. The Rufiji River and its channels and lakes mean you can watch wildlife from a boat as well as from a vehicle, and that opens up views of hippos, crocodiles and birds that a normal game drive does not give you.',
    'Because it is a short flight from Dar es Salaam, Nyerere is the easiest southern park to reach, and it fits well at the start or end of a Tanzania trip, or as a beach and bush combination with Zanzibar.',
  ],
  highlightsIntro: 'Why travellers choose Nyerere.',
  highlights: [
    { icon: '🛶', title: 'Boat safaris', text: 'Glide along the Rufiji and its lakes with hippos, crocodiles and elephants on the banks. A quiet way to see wildlife up close.', color: 'blue' },
    { icon: '🐕', title: 'African wild dogs', text: 'The southern parks are among the better places in Tanzania to look for African wild dogs, one of Africa’s rarest predators.', color: 'amber' },
    { icon: '🥾', title: 'Walking and fly-camping', text: 'Several camps offer guided bush walks, and some arrange fly-camping, where you sleep in a simple camp in the bush.', color: 'green' },
  ],
  activitiesIntro:
    'Water, bush and walking: Nyerere offers a more rounded bush experience than most parks.',
  activities: [
    { icon: '🛶', title: 'Boat safaris', text: 'Boat trips on the Rufiji River and its lakes bring you close to hippos and crocodiles, with elephants and birds on the banks. Boat safaris are not possible in the Serengeti.', color: 'blue' },
    { icon: '🚙', title: 'Game drives', text: 'Game drives search the plains, woodland and lake shores for lions, giraffes, buffalo and elephants. Early mornings are best for predators.', color: 'green' },
    { icon: '🥾', title: 'Walking safaris', text: 'Guided walks, and fly-camping trips at some camps, give a closer feeling of the bush.', color: 'amber' },
    { icon: '🦅', title: 'Birdwatching', text: 'More than 400 bird species have been recorded, including many waterbirds.', color: 'purple' },
  ],
  photos: [
    { src: 'https://images.unsplash.com/photo-1737553108420-0005ff0d8323?q=80&w=800&auto=format&fit=crop', alt: 'A herd of hippos in Nyerere National Park', caption: 'Hippos in Nyerere' },
    { src: 'https://images.unsplash.com/photo-1695304043101-a74d1229b837?q=80&w=800&auto=format&fit=crop', alt: 'A crocodile in Nyerere National Park', caption: 'A crocodile in Nyerere' },
    { src: 'https://images.unsplash.com/photo-1695304908397-d1163c4e70f7?q=80&w=800&auto=format&fit=crop', alt: 'A lion cub in Nyerere National Park', caption: 'A lion cub in Nyerere' },
  ],
  wildlifeIntro: 'Animals most often seen in Nyerere. Sightings are never guaranteed.',
  wildlife: [
    'Hippo', 'Crocodile', 'Elephant', 'Lion', 'Leopard', 'African wild dog', 'Giraffe', 'Buffalo',
    'Zebra', 'Wildebeest', 'Impala', 'Waterbuck', 'Sable antelope', 'Fish eagle', 'Kingfishers', 'Pelicans',
  ],
  photoKeywords: ['nyerere', 'selous'],
  itinerary: {
    title: 'A Sample 3 Day Nyerere Safari',
    intro: 'A simple plan from Dar es Salaam. Your operator will adjust it to your camp and dates.',
    days: [
      { title: 'Day 1: Fly in and boat safari', text: 'Take the morning flight from Dar es Salaam, check in at camp, then head out on an afternoon boat safari on the Rufiji River.' },
      { title: 'Day 2: Game drive and walk', text: 'A morning game drive across the plains and lakes, a rest at camp at midday, then a guided bush walk or a second drive in the late afternoon.' },
      { title: 'Day 3: Last drive and fly out', text: 'A short sunrise game drive and breakfast, then the flight back to Dar es Salaam or on to Zanzibar.' },
    ],
  },
  bestTime:
    'The dry season, from June to October, is the best time for wildlife viewing. It is very hot and humid in the wet season, and many lodges are closed in April and May.',
  gettingThere:
    'Most visitors take a short flight from Dar es Salaam or Zanzibar to an airstrip in the park. Road transfers are also possible from Dar es Salaam, but the drive is long.',
  stay:
    'Most camps and lodges sit beside the Rufiji River or its lakes, from simple tented camps to comfortable lodges. Some close in the wet season, so check dates when you book.',
  costs:
    'Park fees are charged per person per day, and boat and walking activities may cost extra at some camps. Flights add to the price. Ask your operator for a current quote.',
  tips: [
    'Nyerere is a good first-time southern safari because it is close to Dar es Salaam.',
    'The main tourist area around the Rufiji River can get busy in high season.',
    'It combines well with a Zanzibar beach stay or with Ruaha for a longer southern trip.',
    'Park fees and activity prices change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'Is Nyerere the same as Selous?', a: 'Nyerere National Park was created in 2019 from the northern part of the old Selous Game Reserve. Many people and operators still use the name Selous.' },
    { q: 'When is the best time to visit Nyerere?', a: 'The dry season from June to October is the best time for wildlife viewing. The wet season is hot and humid and some lodges close.' },
    { q: 'How many days do I need in Nyerere?', a: 'Two to three nights is enough for boat safaris, game drives and a walk. Add more if you want to combine it with Ruaha or a longer southern trip.' },
    { q: 'Can I do a boat safari in Nyerere?', a: 'Yes. Boat safaris on the Rufiji River and its lakes are one of the main reasons to visit, and they are not possible in the Serengeti.' },
    { q: 'How do I get to Nyerere National Park?', a: 'Most visitors fly from Dar es Salaam or Zanzibar to an airstrip in the park. You can also travel by road from Dar es Salaam.' },
  ],
  related: [
    { label: 'Ruaha National Park', href: '/guides/tanzania/ruaha' },
    { label: 'Katavi National Park', href: '/guides/tanzania/katavi' },
    { label: 'Zanzibar', href: '/guides/tanzania/zanzibar' },
    { label: 'Dar es Salaam', href: '/guides/tanzania/dar-es-salaam' },
    { label: 'Tanzania Travel Guide', href: '/guides/tanzania' },
  ],
}

export default function Page() {
  return <DestinationGuide d={data} />
}
