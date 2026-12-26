import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Sudan Red Sea Diving Guide: Port Sudan, Sanganeb, Umbria Wreck & Dungonab | OSARE',
  description:
    'Plan Red Sea diving in Sudan: Port Sudan, Sanganeb Atoll, the Umbria wreck, Shaab Rumi, Dungonab Bay, liveaboards, best time to dive and the old port of Suakin.',
  path: '/guides/sudan/red-sea',
})

const data = {
  name: 'Sudan Red Sea and Port Sudan',
  kicker: 'Sudan Destination Guide',
  intro:
    'Sudan’s Red Sea coast has remote coral reefs, famous wrecks and big marine life. Port Sudan is the base for diving trips, mostly run by liveaboard boat.',
  facts: [
    { icon: '📍', title: 'Base', value: 'Port Sudan, on the Red Sea coast' },
    { icon: '🤿', title: 'Main activity', value: 'Liveaboard diving and snorkelling' },
    { icon: '📅', title: 'Dive season', value: 'Roughly October to May' },
    { icon: '🧭', title: 'Before you go', value: 'Confirm current access with your operator' },
  ],
  overview: [
    'The Sudanese Red Sea has long been known to divers for its clear water, steep reef walls and sites that see few boats. Most trips run from Port Sudan on liveaboards that travel north and south along the coast to reefs and atolls.',
    'Sanganeb Marine National Park and Dungonab Bay with Mukkawar Island are together a UNESCO World Heritage Site. They protect coral reefs, sharks, manta rays and dugongs.',
    'Away from the water, Port Sudan is a working harbour town, and the ruined Ottoman port of Suakin lies about an hour south, with coral stone buildings and a history as a pilgrim and trade port.',
  ],
  highlightsIntro: 'Why divers come to Sudan.',
  highlights: [
    { icon: '🦈', title: 'Sanganeb Atoll', text: 'An isolated reef rising from deep water with a lighthouse, famous for sharks and strong currents.', color: 'blue' },
    { icon: '🚢', title: 'Umbria wreck', text: 'An Italian ship scuttled in 1940 with its cargo still on board, one of the best known wreck dives in the Red Sea.', color: 'amber' },
    { icon: '🐠', title: 'Shaab Rumi', text: 'A reef known for hammerhead sharks and for the underwater habitat built there by Jacques Cousteau’s team in 1963.', color: 'green' },
    { icon: '🦭', title: 'Dungonab Bay', text: 'A shallow, protected bay with seagrass beds that support dugongs and nesting turtles.', color: 'purple' },
    { icon: '🏛️', title: 'Suakin', text: 'The old coral stone port town, now ruins, a short trip from Port Sudan.', color: 'red' },
  ],
  activitiesIntro: 'What a Red Sea trip involves.',
  activities: [
    { icon: '🤿', title: 'Liveaboard diving', text: 'Trips of a week or more run from Port Sudan, with up to four dives a day.', color: 'blue' },
    { icon: '🤽', title: 'Snorkelling', text: 'Many reefs have shallow tops that suit snorkellers as well as divers.', color: 'green' },
    { icon: '🏺', title: 'Wreck diving', text: 'The Umbria and other wrecks suit divers with some experience.', color: 'amber' },
    { icon: '🏛️', title: 'Suakin visit', text: 'A half day among the old port ruins before or after a dive trip.', color: 'red' },
  ],
  wildlifeTitle: 'Marine life',
  wildlifeIntro: 'What divers and snorkellers can see.',
  wildlife: [
    'Hammerhead shark', 'Grey reef shark', 'Silvertip shark', 'Manta ray', 'Dolphins', 'Dugong',
    'Green and hawksbill turtles', 'Napoleon wrasse', 'Barracuda', 'Soft and hard corals',
  ],
  itinerary: {
    title: 'A Sample 7 Night Liveaboard Trip',
    intro: 'A typical outline. Routes depend on weather, season and the boat.',
    days: [
      { title: 'Day 1: Port Sudan', text: 'Arrive, meet the boat, check dive gear and have a briefing.' },
      { title: 'Day 2 to 3: Sanganeb and Umbria', text: 'Reef dives at Sanganeb, then the Umbria wreck.' },
      { title: 'Day 4 to 5: Shaab Rumi and the northern reefs', text: 'Shark dives, drift dives and snorkelling.' },
      { title: 'Day 6: Dungonab Bay', text: 'Look for dugongs and turtles in the sheltered bay.' },
      { title: 'Day 7: Return and Suakin', text: 'Return to Port Sudan and, if time allows, visit Suakin.' },
    ],
  },
  bestTime:
    'The main diving season is roughly October to May. Water is warm all year, but summer air temperatures are extremely high and winds can be strong.',
  gettingThere:
    'Port Sudan has its own airport, and Khartoum is connected by road. Confirm current flights and arrival rules with your operator.',
  stay:
    'Most divers sleep on the liveaboard boat. Port Sudan has hotels for the nights before and after the trip.',
  costs:
    'A liveaboard trip is usually priced per week, and includes meals and diving, with extras like gear hire, nitrox and park fees. Ask your operator for a current quote.',
  tips: [
    'Check that your operator uses a licensed boat with safety equipment and oxygen on board.',
    'Bring your certification card and dive insurance that covers remote areas.',
    'Many sites have strong currents, so some experience is recommended.',
    'Bring reef safe sunscreen and a long sleeved top for the deck.',
    'Combine the coast with Meroë for a full Sudan route.',
    'Confirm current access with your operator shortly before you leave.',
  ],
  faqs: [
    { q: 'When is the best time to dive in Sudan?', a: 'Roughly October to May, when air temperatures are lower and visibility is excellent.' },
    { q: 'What is the Umbria wreck?', a: 'An Italian cargo ship scuttled by its captain in 1940 near Port Sudan. It still holds its cargo and is a famous dive site.' },
    { q: 'Do I need to be an advanced diver?', a: 'Many sites suit open water divers, but some have currents or depth that suit more experienced divers. Your operator can advise.' },
    { q: 'Can non divers visit the coast?', a: 'Yes, through snorkelling trips and a visit to Suakin, although the Red Sea experience is mostly built around the boats.' },
    { q: 'Is the Sudanese Red Sea a World Heritage Site?', a: 'Yes. Sanganeb Marine National Park and Dungonab Bay and Mukkawar Island Marine National Park were listed in 2016.' },
  ],
  related: [
    { label: 'Meroë Pyramids', href: '/guides/sudan/meroe' },
    { label: 'Jebel Barkal and Karima', href: '/guides/sudan/jebel-barkal' },
    { label: 'Khartoum', href: '/guides/sudan/khartoum' },
    { label: 'Sudan Travel Guide', href: '/guides/sudan' },
    { label: 'Health and safety', href: '/guides/health-safety' },
  ],
  links: [],
  country: 'Sudan',
  guideHref: '/guides/sudan',
  guideName: 'Sudan Travel Guide',
  ctaNote: 'Ask the operator for current access before you book.',
}

export default function RedSeaPage() {
  return <DestinationGuide d={data} />
}
