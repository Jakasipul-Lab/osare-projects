import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Gombe Stream National Park Guide: Chimpanzees & Jane Goodall’s Park | OSARE',
  description:
    'Plan a trip to Gombe Stream National Park in Tanzania: chimpanzee trekking on Lake Tanganyika, Jane Goodall’s research history, best time to visit, costs and how to get there from Kigoma.',
  path: '/guides/tanzania/gombe',
})

const data = {
  country: 'Tanzania',
  guideHref: '/guides/tanzania',
  guideName: 'Tanzania Travel Guide',
  ctaNote: 'For general planning information, see our Tanzania guide.',
  kicker: 'Tanzania Destination Guide',
  links: [{ label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.com' }],
  name: 'Gombe Stream National Park',
  intro:
    'Gombe is a small forest park on the shore of Lake Tanganyika, and the place where Jane Goodall began her famous chimpanzee research in 1960. It is one of the easiest places in Tanzania to see wild chimpanzees.',
  heroImage:
    'https://images.unsplash.com/photo-1464388474525-cd889bc76db4?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'A chimpanzee mother and child in western Tanzania',
  facts: [
    { icon: '📍', title: 'Location', value: 'Western Tanzania, north of Kigoma on Lake Tanganyika' },
    { icon: '🐒', title: 'Famous for', value: 'Chimpanzees and Jane Goodall’s research' },
    { icon: '🌲', title: 'Size', value: 'Tanzania’s smallest national park' },
    { icon: '🚤', title: 'Access', value: 'By boat from Kigoma' },
  ],
  overview: [
    'Gombe Stream National Park is a narrow strip of forested hills running down to the shore of Lake Tanganyika. It is Tanzania’s smallest national park, but its place in science and conservation is huge.',
    'In 1960 Jane Goodall arrived here to study chimpanzees, and her observations changed how the world understands them. The research continues today, and the chimpanzee communities of Gombe are among the best known on earth.',
    'There are no roads into the park. Visitors travel by boat from Kigoma, walk with a guide through the forest to find the chimpanzees, and return to the lake shore afterwards. Because the park is small, a visit can be done in a day, although staying overnight gives you more time.',
  ],
  highlightsIntro: 'What makes Gombe special.',
  highlights: [
    { icon: '🐒', title: 'Chimpanzee trekking', text: 'Guided walks through the forest to find chimpanzees. Time with them is limited to protect their health.', color: 'amber' },
    { icon: '📖', title: 'A place in history', text: 'Gombe is where long term chimpanzee research began, and the park is a pilgrimage for many wildlife lovers.', color: 'blue' },
    { icon: '🏖️', title: 'Lake Tanganyika', text: 'Pebble beaches and clear freshwater, with a boat ride that is a highlight in itself.', color: 'green' },
  ],
  activitiesIntro:
    'A short, rewarding visit that can be done in a day or in a night or two.',
  activities: [
    { icon: '🐒', title: 'Chimpanzee trekking', text: 'Rangers guide small groups through the forest to find chimpanzees. The walk can be steep and take from under an hour to several hours. A permit is required.', color: 'amber' },
    { icon: '🌴', title: 'Forest walks', text: 'Besides chimpanzees, the forest has baboons, monkeys and many birds, and there are waterfalls in the hills.', color: 'green' },
    { icon: '🛶', title: 'Lake activities', text: 'Swimming and snorkelling from the beach are possible in the clear lake water, depending on your lodging and the conditions.', color: 'blue' },
    { icon: '🚤', title: 'Boat trip from Kigoma', text: 'The boat journey along the shore of Lake Tanganyika gives you views of fishing villages and forested hills.', color: 'purple' },
  ],
  photos: [
    { src: 'https://images.unsplash.com/photo-1464388474525-cd889bc76db4?q=80&w=800&auto=format&fit=crop', alt: 'A chimpanzee mother and child in western Tanzania', caption: 'Chimpanzees live in the forests along Lake Tanganyika' },
  ],
  wildlifeTitle: 'Wildlife in Gombe',
  wildlifeIntro: 'Chimpanzees are the main attraction.',
  wildlife: [
    'Chimpanzee', 'Olive baboon', 'Red colobus monkey', 'Red-tailed monkey', 'Blue monkey',
    'Bushbuck', 'Forest birds', 'Lake fish',
  ],
  photoKeywords: ['gombe'],
  itinerary: {
    title: 'A Sample 2 Day Gombe Trip from Kigoma',
    intro: 'Most visitors base themselves in Kigoma. Your operator will arrange the boat and permits.',
    days: [
      { title: 'Day 1: Boat to Gombe and trek', text: 'Take the morning boat from Kigoma, meet your ranger at the park, and trek in the forest to find the chimpanzees.' },
      { title: 'Day 2: Second trek and return', text: 'If you stay overnight, trek again in the morning, then take the boat back to Kigoma.' },
    ],
  },
  bestTime:
    'The dry seasons, from about May to October and again in January and February, are the best for trekking, because the forest paths are drier. Chimpanzees can be found throughout the year, but the wet season makes the paths slippery.',
  gettingThere:
    'Fly to Kigoma from Dar es Salaam or Arusha, or arrive by long road or rail journey. From Kigoma, a boat takes you north along the lake shore to the park. Your operator will arrange this.',
  stay:
    'Gombe has simple park accommodation and a small number of campsites. Most visitors base themselves in Kigoma and visit on a day trip, or stay one night at the park.',
  costs:
    'Gombe is one of the cheaper ways to see wild chimpanzees in Tanzania. You pay park fees, a chimpanzee trekking permit, and the boat transfer from Kigoma. Prices change, so ask your operator for a current quote.',
  tips: [
    'Bring good walking shoes, water and a light rain jacket.',
    'Anyone with a cold or flu should not trek, to protect the chimpanzees.',
    'Keep your distance from the chimpanzees, as your guide instructs.',
    'Gombe combines well with Mahale for a longer chimpanzee trip on Lake Tanganyika.',
    'Park and permit fees change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'How do I get to Gombe Stream National Park?', a: 'Fly to Kigoma, then take a boat north along Lake Tanganyika to the park. There are no roads to Gombe.' },
    { q: 'When is the best time to visit Gombe?', a: 'The dry seasons, about May to October and January to February, are the most comfortable for trekking.' },
    { q: 'Can I see chimpanzees in Gombe in one day?', a: 'Yes. A day trip by boat from Kigoma is possible, although staying one night gives you more time.' },
    { q: 'Is Gombe better than Mahale?', a: 'They are different. Gombe is small, historic and easier and cheaper to reach. Mahale is more remote and usually done as a longer stay.' },
    { q: 'Do I need a permit?', a: 'Yes. A chimpanzee trekking permit is required in addition to park fees, and your operator can arrange it.' },
  ],
  related: [
    { label: 'Mahale Mountains', href: '/guides/tanzania/mahale' },
    { label: 'Katavi National Park', href: '/guides/tanzania/katavi' },
    { label: 'Ruaha National Park', href: '/guides/tanzania/ruaha' },
    { label: 'Tanzania Travel Guide', href: '/guides/tanzania' },
  ],
}

export default function Page() {
  return <DestinationGuide d={data} />
}
