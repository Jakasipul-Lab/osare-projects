import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Ruaha National Park Guide: Lions, Elephants, Baobabs & Best Time | OSARE',
  description:
    'Plan a trip to Ruaha National Park in southern Tanzania: big lion and elephant populations, baobab landscapes, walking safaris, best time to visit, costs and how to get there.',
  path: '/guides/tanzania/ruaha',
})

const data = {
  country: 'Tanzania',
  guideHref: '/guides/tanzania',
  guideName: 'Tanzania Travel Guide',
  ctaNote: 'For general planning information, see our Tanzania guide.',
  kicker: 'Tanzania Destination Guide',
  links: [{ label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.com' }],
  name: 'Ruaha National Park',
  intro:
    'Ruaha is one of the largest national parks in Africa, a wild and quiet park in central southern Tanzania. Rugged hills, baobab trees and the Great Ruaha River make it a very different safari from the busy northern circuit.',
  heroImage:
    'https://images.unsplash.com/photo-1516466094808-e1b2ab1694bc?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'A lioness on safari in Tanzania',
  facts: [
    { icon: '📍', title: 'Location', value: 'Central southern Tanzania, near Iringa' },
    { icon: '🦁', title: 'Famous for', value: 'Lions, elephants and big open wilderness' },
    { icon: '🌳', title: 'Landscape', value: 'Baobabs, rocky hills and the Great Ruaha River' },
    { icon: '✈️', title: 'Access', value: 'Short flights, or a long drive via Iringa' },
  ],
  overview: [
    'Ruaha covers roughly 20,000 square kilometres of wild bush, and most of it is seen by very few visitors. Where the northern parks can feel crowded in the high season, Ruaha often means a whole afternoon with no other vehicle in sight.',
    'The park sits where the dry east African savannah meets the woodlands of the south. That mix is why you can find species here that are hard to see on a northern safari, such as greater kudu, sable and roan antelope, alongside the usual lions, elephants, giraffe and buffalo.',
    'The Great Ruaha River runs along the edge of the park and is the heart of the wildlife. In the dry season animals depend on it, and that makes the river the best place to look.',
  ],
  highlightsIntro: 'Three reasons travellers choose Ruaha over a more famous park.',
  highlights: [
    {
      icon: '🦁',
      title: 'Strong predator country',
      text: 'Ruaha is known for one of the largest lion populations in East Africa. Leopards, cheetah and African wild dogs are also seen here.',
      color: 'amber',
    },
    {
      icon: '🐘',
      title: 'Elephants and baobabs',
      text: 'Large elephant herds move between ancient baobab trees, giving Ruaha some of the most distinctive scenery of any Tanzanian park.',
      color: 'green',
    },
    {
      icon: '🌄',
      title: 'Quiet and uncrowded',
      text: 'With fewer camps and fewer vehicles, drives and walks feel private, and your guide has time to follow a sighting properly.',
      color: 'blue',
    },
  ],
  activitiesIntro:
    'Ruaha is quiet, so game drives and walks feel private.',
  activities: [
    {
      icon: '🚙',
      title: 'Game drives',
      text: 'Drives follow the Great Ruaha River and its dry sand tributaries, looking for lions, elephants, giraffe, buffalo, zebra and antelope. Ruaha is also one of the better places to look for greater and lesser kudu and sable antelope.',
      color: 'green',
    },
    {
      icon: '🥾',
      title: 'Walking safaris',
      text: 'Some camps offer guided walks with an armed ranger, a good way to notice tracks, birds, insects and trees that you miss from a vehicle.',
      color: 'amber',
    },
    {
      icon: '🌙',
      title: 'Night drives',
      text: 'Some camps run night drives in certain areas outside the park. Ask your operator what is allowed where you stay.',
      color: 'purple',
    },
    {
      icon: '🦅',
      title: 'Birdwatching',
      text: 'The river, dry riverbeds and woodland attract a wide range of birds, with the best birding in the green season.',
      color: 'blue',
    },
  ],
  photos: [
    {
      src: 'https://images.unsplash.com/photo-1516466094808-e1b2ab1694bc?q=80&w=800&auto=format&fit=crop',
      alt: 'A lioness and cub on safari in Tanzania',
      caption: 'A lioness and cub on safari in Tanzania',
    },
    {
      src: 'https://images.unsplash.com/photo-1667377532685-7048d322143e?q=80&w=800&auto=format&fit=crop',
      alt: 'A lioness with cubs on safari in Tanzania',
      caption: 'Lions are one of Ruaha’s main draws',
    },
    {
      src: 'https://images.unsplash.com/photo-1737553108420-0005ff0d8323?q=80&w=800&auto=format&fit=crop',
      alt: 'A herd of hippos in a Tanzanian river',
      caption: 'Hippos in a Tanzanian river',
    },
  ],
  wildlifeIntro: 'Animals most often seen in Ruaha. Sightings are never guaranteed.',
  wildlife: [
    'Lion', 'Leopard', 'Cheetah', 'African wild dog', 'Elephant', 'Giraffe', 'Buffalo',
    'Zebra', 'Hippo', 'Crocodile', 'Greater kudu', 'Lesser kudu', 'Sable antelope',
    'Roan antelope', 'Impala', 'Eland',
  ],
  photoKeywords: ['ruaha'],
  itinerary: {
    title: 'A Sample 4 Day Ruaha Safari',
    intro: 'A simple plan for a first visit. Your operator will adjust it to your dates and camp.',
    days: [
      { title: 'Day 1: Fly in and first drive', text: 'Take the morning flight from Dar es Salaam or Arusha, check in at camp and head out on a first game drive along the river in the late afternoon.' },
      { title: 'Day 2: Full day in the park', text: 'Early game drive, a break at camp in the heat of the day, then an afternoon drive to look for lions, elephants and kudu.' },
      { title: 'Day 3: Walk and explore', text: 'Join a guided bush walk in the morning if your camp offers it, then drive to a different part of the park, such as the dry riverbeds and baobab areas.' },
      { title: 'Day 4: Last drive and fly out', text: 'A short sunrise drive, breakfast, then the flight back to Dar es Salaam or Arusha.' },
    ],
  },
  bestTime:
    'The dry season from June to October is the best time for game viewing, when animals gather along the river and the bush is thin. The green season, from about November to April, is good for birds and scenery, but roads can be difficult and some camps close.',
  gettingThere:
    'The quickest way is a short flight from Dar es Salaam or Arusha, usually arranged by your camp or operator. By road, the usual route is Dar es Salaam to Iringa, then on to the park, which takes a full day or more.',
  stay:
    'Ruaha has a small number of camps, from simple tented camps to comfortable lodges, mostly near the river. Some are seasonal and close in the wet season, so book early for the dry season.',
  costs:
    'A Ruaha safari is usually more expensive than a basic northern trip because of flights and the remote camps. Park fees are charged per person per day, and prices change, so ask your operator for a current quote.',
  tips: [
    'Ruaha is remote, so book camps and flights early for the dry season.',
    'Three to four nights is a good minimum for the long travel days.',
    'It combines well with Nyerere (Selous), Katavi and Mahale for a southern and western circuit.',
    'Park fees and flight prices change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'When is the best time to visit Ruaha National Park?', a: 'The dry season from June to October is the best time for game viewing. Animals gather along the Great Ruaha River and the bush is thinner, so they are easier to see.' },
    { q: 'How many days do I need in Ruaha?', a: 'Three to four nights is a good minimum. Ruaha is large and remote, so a shorter stay leaves little time for game viewing after the travel.' },
    { q: 'Is Ruaha better than the Serengeti?', a: 'They are different. The Serengeti is famous for the migration and larger crowds. Ruaha is quieter, with strong lion and elephant populations and species such as kudu and sable that are harder to see in the north.' },
    { q: 'How do I get to Ruaha National Park?', a: 'Most visitors fly from Dar es Salaam or Arusha on a short flight to an airstrip in the park. It is also possible to drive via Iringa, but the road journey is long.' },
    { q: 'Can I walk in Ruaha?', a: 'Some camps offer guided walking safaris with an armed ranger. Ask your operator whether your camp offers walks.' },
  ],
  related: [
    { label: 'Nyerere (Selous) National Park', href: '/guides/tanzania/nyerere' },
    { label: 'Katavi National Park', href: '/guides/tanzania/katavi' },
    { label: 'Mahale Mountains', href: '/guides/tanzania/mahale' },
    { label: 'Serengeti', href: '/guides/tanzania/serengeti' },
    { label: 'Tanzania Travel Guide', href: '/guides/tanzania' },
  ],
}

export default function Page() {
  return <DestinationGuide d={data} />
}
