import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const metadata = buildMetadata({
  title: "Mahale Mountains & Lake Tanganyika Guide: Chimpanzee Trekking, Best Time & Access | OSARE",
  description: "Plan a trip to Mahale Mountains National Park on Lake Tanganyika, Tanzania: chimpanzee trekking, how to get there, best time to visit and what to expect in this remote park.",
  path: '/guides/tanzania/mahale',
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
  name: "Mahale Mountains & Lake Tanganyika",
  intro: "Mahale is one of Tanzania’s most remote parks: forested mountains rising from the white beaches of Lake Tanganyika, with wild chimpanzees. There are no roads, so the park is explored on foot and by boat.",
  facts: [
    {
      icon: "📍",
      title: "Location",
      value: "Far western Tanzania, Kigoma Region"
    },
    {
      icon: "🐒",
      title: "Famous for",
      value: "Chimpanzee trekking"
    },
    {
      icon: "🚫",
      title: "Roads",
      value: "None inside the park, only walking and boats"
    },
    {
      icon: "🌊",
      title: "Lake",
      value: "Lake Tanganyika, the world’s longest freshwater lake"
    }
  ],
  activitiesIntro: "Chimpanzee trekking is the main activity, with the lake and mountains as the setting.",
  activities: [
    {
      icon: "🐒",
      title: "Chimpanzee trekking",
      text: "Visitors walk with park guides to find habituated chimpanzee communities. The park is home to roughly 700 chimpanzees or more, living in several groups. The terrain is mountainous, so treks can be hot and steep. Guests need to be at least 12 years old.",
      color: "green"
    },
    {
      icon: "⛰️",
      title: "Mountain hike",
      text: "Besides chimpanzees, there is a notable hike to a summit that looks back down over the lake beaches and the forested ridges.",
      color: "amber"
    },
    {
      icon: "⛵",
      title: "Lake cruises, snorkelling and fishing",
      text: "The lake is best appreciated on a cruise in a traditional dhow. It is home to more than 250 species of cichlid fish, so snorkelling and fishing are popular.",
      color: "blue"
    },
    {
      icon: "🏖️",
      title: "Beaches and quiet",
      text: "With no roads and little infrastructure, Mahale is about space and quiet. It is rarely crowded.",
      color: "purple"
    }
  ],
  bestTime: "Chimpanzee trekking is possible all year, but it is easiest in the dry season, from about June to October, with August to October the best period. The wet season runs from November to April.",
  gettingThere: "Mahale is difficult to reach by design. Most visitors fly to the Kigoma area or to an airstrip near the park, then continue by boat, or fly by light aircraft via Tabora or Katavi. There are regular flights from Dar es Salaam to Kigoma. A lake boat transfer completes the journey, because there are no roads into the park.",
  tips: [
    "Allow extra days. The journey is part of the trip.",
    "Mahale combines well with Katavi National Park, and with Gombe near Kigoma.",
    "Park fees and transfer prices change. Ask your operator for current prices."
  ],
  photos: [
    {
      src: "https://images.unsplash.com/photo-1464388474525-cd889bc76db4?q=80&w=800&auto=format&fit=crop",
      alt: "Chimpanzee mother and child in Mahale Mountains National Park",
      caption: "Chimpanzee mother and child, Mahale"
    }
  ],
  heroImage: "https://images.unsplash.com/photo-1464388474525-cd889bc76db4?q=80&w=1600&auto=format&fit=crop",
  heroAlt: "Chimpanzee mother and child in Mahale Mountains National Park"
}

export default function Page() {
  return <DestinationGuide d={data} />
}
