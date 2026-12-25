import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Jinja Guide: White-Water Rafting, Source of the Nile & Adventure Activities | OSARE',
  description:
    'Plan a trip to Jinja, Uganda: white-water rafting on the Nile, the source of the Nile, kayaking, bungee jumping and other adventures, best time, costs and how to get there from Kampala.',
  path: '/guides/uganda/jinja',
})

const data = {
  name: 'Jinja',
  kicker: 'Uganda Destination Guide',
  intro:
    'Jinja sits where the Nile flows out of Lake Victoria. It is known as East Africa’s adventure capital, with white-water rafting, kayaking and the source of the Nile.',
  heroImage:
    'https://images.unsplash.com/photo-1578805264874-050a89b27796?q=80&w=1600&auto=format&fit=crop',
  heroAlt: 'Sunset on the Nile at the source of the Nile near Jinja',
  facts: [
    { icon: '📍', title: 'Location', value: 'Eastern Uganda, on Lake Victoria' },
    { icon: '🚗', title: 'From Kampala', value: 'About 80 km, around 2 to 3 hours by road' },
    { icon: '🌊', title: 'Famous for', value: 'Source of the Nile and white-water rafting' },
    { icon: '⛰️', title: 'Rapids', value: 'Up to grade 5' },
  ],
  overview: [
    'Jinja is a relaxed town on the northern shore of Lake Victoria, just downstream from where the White Nile begins its long journey north to the Mediterranean. Old colonial buildings, a lively market and a riverside setting give it a character of its own.',
    'The Nile below Jinja has some of the best commercial white-water rafting in the world, with big rapids, warm water and calm stretches between them. Many visitors come for a single day of rafting and end up staying several nights.',
    'Beyond the rapids, Jinja is a good place to slow down. You can take a boat trip to the source of the Nile, paddle a quiet channel, walk in the countryside or watch the sunset over the water. Its position close to Kampala and Entebbe makes it an easy start or end to a Uganda trip.',
  ],
  highlightsIntro: 'The best of Jinja.',
  highlights: [
    { icon: '🛶', title: 'White-water rafting', text: 'Big rapids, warm water and experienced guides. Trips suit both first timers and experienced paddlers.', color: 'blue' },
    { icon: '📍', title: 'Source of the Nile', text: 'A boat trip to the place where the Nile leaves Lake Victoria, especially beautiful around sunset.', color: 'amber' },
    { icon: '🪂', title: 'Adventure for everyone', text: 'Kayaking, bungee jumping, quad biking, horse riding and more, all close to town.', color: 'green' },
  ],
  activitiesIntro:
    'Jinja offers water activities and land adventures on and around the Nile.',
  activities: [
    { icon: '🛶', title: 'White-water rafting', text: 'Rafting on the Nile is Jinja’s signature activity. Trips run as half-day or full-day excursions and combine thunderous rapids with calm, forested stretches. Different grades are available, so ask your operator which fits your group.', color: 'blue' },
    { icon: '🚣', title: 'Kayaking and paddleboarding', text: 'The calmer channels and islands of the upper Nile can be explored by kayak or paddleboard, with close views of kingfishers, cormorants and other birdlife.', color: 'green' },
    { icon: '📍', title: 'Source of the Nile', text: 'In 1862 the British explorer John Hanning Speke reached this spot and declared it the source of the Nile. A monument marks the place on the west bank, and sunset on the river is a highlight.', color: 'amber' },
    { icon: '🪂', title: 'Other adventures', text: 'Options include bungee jumping, jet boat trips, quad biking, horse riding and mountain biking.', color: 'purple' },
  ],
  photos: [
    { src: 'https://images.unsplash.com/photo-1578805264874-050a89b27796?q=80&w=800&auto=format&fit=crop', alt: 'Sunset over the Nile at the source of the Nile', caption: 'The source of the Nile' },
  ],
  wildlifeTitle: 'Birds and Wildlife Around Jinja',
  wildlifeIntro: 'Jinja is better for birds and river life than for big game.',
  wildlife: [
    'Kingfishers', 'Cormorants', 'African fish eagle', 'Herons', 'Hornbills', 'Monitor lizards', 'Otters (rare)', 'Colobus monkeys',
  ],
  photoKeywords: ['jinja'],
  itinerary: {
    title: 'A Sample 3 Day Jinja Trip',
    intro: 'A relaxed plan that suits a first or last stop on a Uganda trip.',
    days: [
      { title: 'Day 1: Arrive and sunset boat trip', text: 'Travel from Kampala or Entebbe, check in, and take a sunset boat trip to the source of the Nile.' },
      { title: 'Day 2: Rafting day', text: 'A full day of white-water rafting with lunch on the river. Rest in the evening at your lodge or in town.' },
      { title: 'Day 3: Kayak or explore', text: 'Try a calmer kayak or paddleboard trip, or a bike ride through nearby villages, then travel on or back to Kampala.' },
    ],
  },
  bestTime:
    'The rafting season runs all year, so Jinja can be visited at any time. Two to three nights is a good minimum: a day for rafting, a day for kayaking, and time for the source of the Nile and the town.',
  gettingThere:
    'Jinja lies about 80 km east of Kampala on the Kampala–Jinja highway. The journey takes around 2 to 3 hours, depending on traffic through the capital. A private transfer or a rafting operator pick-up are the easiest ways to arrive.',
  stay:
    'Jinja has riverside camps, lodges and guesthouses for all budgets, from backpacker hostels to comfortable lodges overlooking the Nile. Staying close to the river makes early rafting starts easier.',
  costs:
    'Rafting and other activities are priced per person and vary by operator and season. Prices change, so ask your operator for a current quote and check what is included, such as lunch, photos and transport.',
  tips: [
    'Jinja works well as a first or last stop on a Uganda trip, close to Kampala and Entebbe.',
    'Drink bottled or sealed drinks and wash fruit before eating it.',
    'Check age limits and safety standards with your rafting operator before you book.',
    'Bring a swimsuit, sunscreen, sandals that stay on, and a dry change of clothes.',
  ],
  faqs: [
    { q: 'Is white-water rafting in Jinja safe?', a: 'Reputable operators use trained guides, safety kayakers and proper equipment. Check safety standards and age limits before you book.' },
    { q: 'Do I need experience to raft on the Nile?', a: 'No. Trips are run for beginners and experienced paddlers. Your guide will explain the safety rules before you start.' },
    { q: 'How far is Jinja from Kampala?', a: 'About 80 km, usually 2 to 3 hours by road depending on traffic.' },
    { q: 'When is the best time to visit Jinja?', a: 'Rafting runs all year. The drier months are more comfortable, but the water is warm in every season.' },
    { q: 'How many days do I need in Jinja?', a: 'Two to three nights is a good minimum for rafting, a quieter activity and the source of the Nile.' },
  ],
  related: [
    { label: 'Kampala', href: '/guides/uganda/kampala' },
    { label: 'Murchison Falls', href: '/guides/uganda/murchison-falls' },
    { label: 'Kibale Forest', href: '/guides/uganda/kibale' },
    { label: 'Bwindi (gorillas)', href: '/guides/uganda/bwindi' },
    { label: 'Uganda Travel Guide', href: '/guides/uganda' },
  ],
  links: [
    { label: 'Uganda Tourism Board', href: 'https://www.visituganda.com' },
    { label: 'Uganda e-Visa (Immigration)', href: 'https://visas.immigration.go.ug' },
  ],
}

export default function JinjaPage() {
  return <DestinationGuide d={data} />
}
