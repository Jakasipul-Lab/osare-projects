import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Mahale Mountains National Park Guide: Chimpanzee Trekking on Lake Tanganyika | OSARE',
  description:
    'Plan a trip to Mahale Mountains National Park in Tanzania: chimpanzee trekking, Lake Tanganyika beaches, best time to visit, costs and how to get there by boat or air.',
  path: '/guides/tanzania/mahale',
})

const data = {
  country: 'Tanzania',
  guideHref: '/guides/tanzania',
  guideName: 'Tanzania Travel Guide',
  ctaNote: 'For general planning information, see our Tanzania guide.',
  kicker: 'Tanzania Destination Guide',
  links: [{ label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.com' }],
  name: 'Mahale Mountains National Park',
  intro:
    'Mahale is a remote forested mountain range on the shore of Lake Tanganyika, home to one of the largest wild chimpanzee populations in Africa. There are no roads into the park, so the journey is part of the adventure.',
  heroImage:
    'https://images.unsplash.com/photo-1464388474525-cd889bc76db4?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'A chimpanzee mother and child in Mahale Mountains National Park',
  facts: [
    { icon: '📍', title: 'Location', value: 'Western Tanzania, on Lake Tanganyika' },
    { icon: '🐒', title: 'Famous for', value: 'Wild chimpanzee trekking' },
    { icon: '🏖️', title: 'Setting', value: 'Forested mountains and white sand beaches' },
    { icon: '🛥️', title: 'Access', value: 'By boat or small plane only' },
  ],
  overview: [
    'Mahale Mountains National Park lies on the eastern shore of Lake Tanganyika, one of the deepest and oldest lakes in the world. Forested slopes rise steeply from the beach, and the peaks behind them reach more than 2,400 metres.',
    'The park is best known for its chimpanzees. Researchers have studied them here for decades, and some groups are used to people, so trekking visits can bring you close to a chimpanzee community going about its day.',
    'There are no roads to the park. Visitors arrive by small plane or by boat across the lake, then stay in a small camp on the beach. After a morning in the forest, you can swim, kayak or snorkel in the clear lake water.',
  ],
  highlightsIntro: 'Why Mahale is one of Tanzania’s most special places.',
  highlights: [
    { icon: '🐒', title: 'Chimpanzee trekking', text: 'Follow a guide into the forest to find a chimpanzee group. Your time with them is limited, but it is often unforgettable.', color: 'amber' },
    { icon: '🏖️', title: 'Beaches on a great lake', text: 'Camps sit right on the shore of Lake Tanganyika, with white sand and clear water for swimming and kayaking.', color: 'blue' },
    { icon: '⛰️', title: 'Remote and quiet', text: 'No roads, few visitors and only a handful of camps. Mahale is as far from a crowded safari as you can get.', color: 'green' },
  ],
  activitiesIntro:
    'Forest in the morning, lake in the afternoon.',
  activities: [
    { icon: '🐒', title: 'Chimpanzee trekking', text: 'Guided treks look for chimpanzees in the mountain forest. The walk can be steep and take from under an hour to several hours. A permit is required, and the time with the chimpanzees is limited to protect them.', color: 'amber' },
    { icon: '🛶', title: 'Kayaking and swimming', text: 'The lake is clear and calm in the mornings. Many camps offer kayaks, and swimming from the beach is a highlight after a trek.', color: 'blue' },
    { icon: '🤿', title: 'Snorkelling', text: 'Lake Tanganyika is home to many colourful freshwater fish, and the clear water makes snorkelling rewarding.', color: 'green' },
    { icon: '⛰️', title: 'Hiking the mountains', text: 'Experienced walkers can arrange longer hikes in the Mahale range with a guide.', color: 'purple' },
  ],
  photos: [
    { src: 'https://images.unsplash.com/photo-1464388474525-cd889bc76db4?q=80&w=800&auto=format&fit=crop', alt: 'A chimpanzee mother and child in Mahale Mountains National Park', caption: 'A chimpanzee mother and child, Mahale' },
  ],
  wildlifeTitle: 'Wildlife in Mahale',
  wildlifeIntro: 'Chimpanzees are the main attraction, but the forest has more.',
  wildlife: [
    'Chimpanzee', 'Red colobus monkey', 'Blue monkey', 'Red-tailed monkey', 'Yellow baboon',
    'Bushbuck', 'Forest birds', 'Lake fish (cichlids)',
  ],
  photoKeywords: ['mahale'],
  itinerary: {
    title: 'A Sample 4 Day Mahale Trip',
    intro: 'Most visitors stay three to four nights. Your operator will arrange transport and adjust the plan.',
    days: [
      { title: 'Day 1: Fly or boat in', text: 'Arrive by small plane or by boat across Lake Tanganyika, settle into your beach camp and relax on the shore.' },
      { title: 'Day 2: Chimpanzee trek', text: 'Set out early with a guide to find a chimpanzee group. Spend time with them, then return to camp for lunch and a swim in the lake.' },
      { title: 'Day 3: Second trek or lake day', text: 'Trek again if you want more time with the chimpanzees, or spend the day kayaking and snorkelling on the lake.' },
      { title: 'Day 4: Depart', text: 'A relaxed morning, then your flight or boat onward, for example to Katavi or Kigoma.' },
    ],
  },
  bestTime:
    'The dry season, from May to October, is the most comfortable time and the best for trekking, because chimpanzees often move to lower ground and the forest paths are drier. The wet season is possible, but paths can be slippery.',
  gettingThere:
    'There are no roads. Most visitors take a small plane from Arusha, Dar es Salaam or Katavi to an airstrip near the park. Another option is a boat from Kigoma across Lake Tanganyika, which takes several hours.',
  stay:
    'Camps are small and sit on the beach, with only a few rooms each. Some operate only in the dry season, so book early.',
  costs:
    'Mahale is one of Tanzania’s more expensive destinations because of flights and remote camps. A chimpanzee trekking permit is charged per person on top of park fees, and prices change, so ask your operator for a current quote.',
  tips: [
    'Only a few camps operate, and some are seasonal, so book early.',
    'Chimpanzee trekking can be steep. Bring good walking shoes and a light rain jacket.',
    'Anyone with a cold or flu should not trek, to protect the chimpanzees.',
    'Mahale combines well with Katavi and Ruaha for a western and southern Tanzania trip.',
    'Park and permit fees change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'When is the best time to see chimpanzees in Mahale?', a: 'The dry season from May to October is the best time. Trekking is more comfortable and chimpanzees are often easier to find.' },
    { q: 'How do I get to Mahale Mountains National Park?', a: 'There are no roads. Most visitors take a small plane from Arusha, Dar es Salaam or Katavi. You can also take a boat from Kigoma across Lake Tanganyika.' },
    { q: 'How long do I get with the chimpanzees?', a: 'Time with the chimpanzees is limited to protect them, usually about one hour once you find them.' },
    { q: 'Is Mahale or Gombe better for chimpanzees?', a: 'Both are on Lake Tanganyika. Gombe is smaller and easier to reach from Kigoma. Mahale is more remote, with more space, and is usually done as a longer stay.' },
    { q: 'Can I combine Mahale with a safari?', a: 'Yes. Mahale is often combined with Katavi, and with Ruaha or the northern parks, for a bush and beach trip.' },
  ],
  related: [
    { label: 'Gombe Stream National Park', href: '/guides/tanzania/gombe' },
    { label: 'Katavi National Park', href: '/guides/tanzania/katavi' },
    { label: 'Ruaha National Park', href: '/guides/tanzania/ruaha' },
    { label: 'Tanzania Travel Guide', href: '/guides/tanzania' },
  ],
}

export default function Page() {
  return <DestinationGuide d={data} />
}
