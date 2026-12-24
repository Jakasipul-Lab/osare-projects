import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const metadata = buildMetadata({
  title: "Lake Natron Guide: Flamingos, Ol Doinyo Lengai Volcano & Best Time | OSARE",
  description: "Plan a trip to Lake Natron in northern Tanzania: flamingos, the Ol Doinyo Lengai volcano, fossil footprints, Maasai culture, best time to visit and how to get there.",
  path: '/guides/tanzania/lake-natron',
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
  name: "Lake Natron",
  intro: "Lake Natron is a salt and soda lake in the Gregory Rift, overlooked by the active volcano Ol Doinyo Lengai, the Maasai “Mountain of God”. The landscape is one of the most unusual in East Africa.",
  facts: [
    {
      icon: "📍",
      title: "Location",
      value: "Northern Tanzania, near the Kenyan border"
    },
    {
      icon: "🦩",
      title: "Famous for",
      value: "Lesser flamingos"
    },
    {
      icon: "🌋",
      title: "Volcano",
      value: "Ol Doinyo Lengai, 2,962 m"
    },
    {
      icon: "🚗",
      title: "From Arusha",
      value: "About 5 to 6 hours by road"
    }
  ],
  activitiesIntro: "Scenery, culture and adventure rather than a classic big-game safari.",
  activities: [
    {
      icon: "🦩",
      title: "Flamingos",
      text: "Lake Natron is one of the best places in East Africa to see flamingos, and flocks of lesser flamingos can usually be seen in the shallows at any time of year. Numbers vary by season.",
      color: "purple"
    },
    {
      icon: "🌋",
      title: "Climb Ol Doinyo Lengai",
      text: "The active volcano is climbed overnight for a sunrise view over the Rift Valley. It is a hard climb on loose ground, so go with a guide.",
      color: "red"
    },
    {
      icon: "👣",
      title: "Fossil footprints",
      text: "Not far from the shore are some of the world’s oldest fossilised human footprints, preserved in volcanic ash. No shoes are allowed at the site.",
      color: "amber"
    },
    {
      icon: "🏘️",
      title: "Maasai culture",
      text: "Visit a Maasai village and walk in the area around the lake with local guides.",
      color: "green"
    }
  ],
  bestTime: "The dry season, from about June to October, is best. In the wet seasons the roads can turn to mud and vehicles can get stuck. Early morning and sunset are the best times for walking near the lake and at the footprints.",
  gettingThere: "Lake Natron is roughly 5 to 6 hours from Arusha by road, with the last section on rough tracks. A 4x4 and a driver who knows the route are essential. It is often combined with Lake Manyara or the Serengeti.",
  tips: [
    "Lake Natron is not a national park, so there are no national park entry fees, but local village fees may apply.",
    "It is hot, so bring sun protection and water.",
    "Ask your operator about road conditions before you go."
  ],
  photos: []
}

export default function Page() {
  return <DestinationGuide d={data} />
}
