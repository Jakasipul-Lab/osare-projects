import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const metadata = buildMetadata({
  title: "Gombe Stream National Park Guide: Chimpanzee Trekking Near Kigoma, Best Time & Access | OSARE",
  description: "Plan a trip to Gombe Stream National Park, Tanzania: Jane Goodall’s chimpanzee research site on Lake Tanganyika, boat access from Kigoma, best time and what to do.",
  path: '/guides/tanzania/gombe',
})

const data = {
  country: "Tanzania",
  guideHref: "/guides",
  guideName: "All Travel Guides",
  ctaNote: "For general planning information, see our travel guides.",
  kicker: "Tanzania Destination Guide",
  links: [
    {
      label: "Tanzania Tourist Board",
      href: "https://www.tanzaniatourism.com"
    }
  ],
  name: "Gombe Stream National Park",
  intro: "Gombe is Tanzania’s smallest national park and the site of Jane Goodall’s pioneering chimpanzee research on the shore of Lake Tanganyika. It can be visited as a short trip from Kigoma.",
  facts: [
    {
      icon: "📍",
      title: "Location",
      value: "About 16 km north of Kigoma, on Lake Tanganyika"
    },
    {
      icon: "🚤",
      title: "Access",
      value: "By boat from Kigoma only"
    },
    {
      icon: "🐒",
      title: "Famous for",
      value: "Chimpanzee trekking and research history"
    },
    {
      icon: "🌳",
      title: "Size",
      value: "Tanzania’s smallest national park"
    }
  ],
  activitiesIntro: "A small park with a big story: forest walks, chimpanzees and the lake.",
  activities: [
    {
      icon: "🐒",
      title: "Chimpanzee trekking",
      text: "Guided treks look for habituated chimpanzee families in the forest. The park is small, so travel times between sightings are short, but the forest slopes are steep.",
      color: "green"
    },
    {
      icon: "🔬",
      title: "Research history",
      text: "Gombe is where Jane Goodall began her research. Learn about the research centre and the park’s conservation history.",
      color: "amber"
    },
    {
      icon: "🥾",
      title: "Forest hikes",
      text: "Walks include a hike up to Jane’s Peak, with views over the forest and the lake.",
      color: "blue"
    },
    {
      icon: "🏊",
      title: "Lake time",
      text: "Swimming and snorkelling in Lake Tanganyika are possible, and the lake is home to nearly 100 colourful cichlid species.",
      color: "purple"
    }
  ],
  bestTime: "Chimpanzees can be tracked all year, but the odds of finding them quickly are better in the dry season, from about June or July to October.",
  gettingThere: "Fly to Kigoma, with scheduled flights from Dar es Salaam and from Arusha, then take a boat to the park. The boat ride is roughly 1 to 1.5 hours by speedboat, and longer by passenger boat. There is no road access to Gombe.",
  tips: [
    "Two nights give a better chance of good chimpanzee viewing.",
    "The park is rarely crowded.",
    "Gombe combines with Mahale for a western Tanzania chimpanzee trip.",
    "Permit and boat prices change. Ask your operator for current prices."
  ],
  photos: []
}

export default function Page() {
  return <DestinationGuide d={data} />
}
