import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Kibale National Park Guide: Chimpanzee Trekking, Primates & Fort Portal | OSARE',
  description:
    'Plan chimpanzee trekking in Kibale National Park, Uganda: Kanyanchu, the habituation experience, Bigodi wetland, crater lakes near Fort Portal, best time, costs and how to get there.',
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
  overview: [
    'Kibale National Park is a block of tropical rainforest in western Uganda, close to the town of Fort Portal and within sight of the Rwenzori Mountains on a clear day. It is cooler, greener and quieter than the savannah parks.',
    'The forest is famous for its primates. Thirteen species live here, and the chimpanzees are the main attraction, with several communities that are used to visitors. Tracking them on foot with a ranger guide is one of the most exciting wildlife experiences in East Africa.',
    'Kibale is also an easy part of a wider western Uganda route. It sits between Queen Elizabeth National Park and the north of the country, and Fort Portal is surrounded by crater lakes, tea estates and viewpoints that make good rest days.',
  ],
  highlightsIntro: 'Why Kibale is a favourite for primate lovers.',
  highlights: [
    { icon: '🐒', title: 'Chimpanzee trekking', text: 'Follow a ranger through the forest to find a chimpanzee community. It is often noisy and full of movement, very different from a quiet gorilla visit.', color: 'green' },
    { icon: '🦜', title: 'Birds and monkeys', text: 'Colobus, red-tailed and L’Hoest’s monkeys, plus many forest birds, make every walk rewarding.', color: 'amber' },
    { icon: '🌋', title: 'Crater lakes nearby', text: 'The Fort Portal area has dramatic crater lakes and viewpoints, ideal for a walk or a rest day.', color: 'blue' },
  ],
  activitiesIntro:
    'Chimpanzee trekking is the main activity, with other forest experiences around it.',
  activities: [
    { icon: '🐒', title: 'Chimpanzee trekking', text: 'Visitors track habituated chimpanzee communities from Kanyanchu Visitor Centre with Uganda Wildlife Authority ranger guides.', color: 'green' },
    { icon: '⏱️', title: 'Chimpanzee habituation experience', text: 'This gives visitors more time with the chimpanzees than standard trekking. It needs more time, patience and energy, but offers a stronger understanding of chimpanzee behaviour.', color: 'amber' },
    { icon: '🥾', title: 'Bigodi community walks', text: 'Nature walks and village visits are offered in the neighbouring Bigodi community.', color: 'blue' },
    { icon: '🌋', title: 'Crater lakes near Fort Portal', text: 'Most people spend a few days in the area, using it as a base to track chimpanzees and visit the nearby crater lakes.', color: 'purple' },
  ],
  photos: [
    { src: 'https://images.unsplash.com/photo-1742328114761-18b9304e0c95?q=80&w=800&auto=format&fit=crop', alt: 'Chimpanzee sitting on a tree branch in Kibale', caption: 'Chimpanzee in Kibale' },
    { src: 'https://images.unsplash.com/photo-1668140304444-2f0e78acd7ab?q=80&w=800&auto=format&fit=crop', alt: 'A chimpanzee clinging to a small tree in Kibale National Park', caption: 'Chimpanzee in the forest' },
  ],
  wildlifeTitle: 'Primates and Wildlife in Kibale',
  wildlifeIntro: 'Kibale has 13 primate species and many other forest animals.',
  wildlife: [
    'Chimpanzee', 'Red colobus', 'Black and white colobus', 'L’Hoest’s monkey', 'Red-tailed monkey',
    'Blue monkey', 'Grey-cheeked mangabey', 'Olive baboon', 'Bushbaby', 'Forest elephant', 'Hornbills', 'Turacos',
  ],
  photoKeywords: ['kibale', 'chimpanzee', 'fort portal'],
  itinerary: {
    title: 'A Sample 3 Day Kibale and Fort Portal Trip',
    intro: 'Easy to fit between Kampala and Queen Elizabeth National Park.',
    days: [
      { title: 'Day 1: Drive to Fort Portal', text: 'Travel from Kampala, check into a lodge near Kibale or Fort Portal and relax or take a short walk.' },
      { title: 'Day 2: Chimpanzee trek', text: 'Join the morning briefing at Kanyanchu, trek into the forest to find the chimpanzees, then spend the afternoon on a Bigodi wetland walk or at a crater lake.' },
      { title: 'Day 3: Move on', text: 'Continue to Queen Elizabeth National Park or return to Kampala.' },
    ],
  },
  bestTime:
    'Kibale can be visited all year. The best periods for chimpanzee trekking are the dry seasons, from June to September and December to February, when trails are easier to walk.',
  gettingThere:
    'By road, the park is about 320 to 330 km from Kampala, roughly 5 to 6 hours, via Mityana, Mubende and Fort Portal. Fort Portal is the gateway town, and Kanyanchu Visitor Centre is about 35 km from there. From Queen Elizabeth National Park (Mweya) it is roughly 2.5 to 3 hours by road.',
  stay:
    'You can stay in the forest edge lodges near Kanyanchu, in Fort Portal town, or by the crater lakes. Pick a lodge based on your budget and whether you want quiet forest views or a base with restaurants.',
  costs:
    'The chimpanzee trekking permit is the main cost, sold per person. A habituation experience costs more than a standard trek. Permit prices are set by the Uganda Wildlife Authority and can change, so ask your operator for a current quote.',
  tips: [
    'Chimpanzee trekking is busy in peak seasons, so book ahead.',
    'Kibale works well in a western Uganda primate trip together with Bwindi and Queen Elizabeth National Park.',
    'Bring waterproofs and good walking shoes. The forest can be wet and muddy.',
    'Permit prices change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'Is Kibale better than Bwindi for primates?', a: 'They offer different experiences. Kibale is the best place in Uganda for chimpanzees and monkeys. Bwindi is the place for mountain gorillas.' },
    { q: 'How long do you spend with the chimpanzees?', a: 'A standard trek allows about one hour with the chimpanzees once they are found. The habituation experience allows much more time.' },
    { q: 'What is the best time for chimpanzee trekking in Kibale?', a: 'The dry seasons, June to September and December to February, are easier for walking, but trekking is possible all year.' },
    { q: 'How far is Kibale from Kampala?', a: 'About 320 to 330 km, roughly 5 to 6 hours by road via Fort Portal.' },
    { q: 'Can I combine Kibale with other parks?', a: 'Yes. It combines easily with Queen Elizabeth National Park, Bwindi and the Rwenzori area.' },
  ],
  related: [
    { label: 'Queen Elizabeth National Park', href: '/guides/uganda/queen-elizabeth' },
    { label: 'Bwindi (gorillas)', href: '/guides/uganda/bwindi' },
    { label: 'Murchison Falls', href: '/guides/uganda/murchison-falls' },
    { label: 'Kampala', href: '/guides/uganda/kampala' },
    { label: 'Uganda Travel Guide', href: '/guides/uganda' },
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
