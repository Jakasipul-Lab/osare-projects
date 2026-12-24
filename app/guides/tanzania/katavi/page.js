import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const metadata = buildMetadata({
  title: "Katavi National Park Guide: Hippos, Buffalo & Remote Safari in Western Tanzania | OSARE",
  description: "Plan a trip to Katavi National Park in western Tanzania: huge hippo and buffalo herds, remote wilderness safaris, best time to visit and how to get there.",
  path: '/guides/tanzania/katavi',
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
  name: "Katavi National Park",
  intro: "Katavi is one of Tanzania’s wildest and least visited parks. In the dry season hundreds of hippos crowd into shrinking pools, and buffalo herds can number in the hundreds or more.",
  facts: [
    {
      icon: "📍",
      title: "Location",
      value: "Far west of Tanzania, east of Lake Tanganyika"
    },
    {
      icon: "🦛",
      title: "Famous for",
      value: "Hippo and buffalo concentrations"
    },
    {
      icon: "🌾",
      title: "Landscape",
      value: "The Katisunga Plain and seasonal floodplains"
    },
    {
      icon: "✈️",
      title: "Access",
      value: "Mostly by air"
    }
  ],
  activitiesIntro: "A remote park with few camps and few other visitors.",
  activities: [
    {
      icon: "🦛",
      title: "Hippo pools",
      text: "At the end of the dry season, up to a thousand hippos can gather in a single muddy pool. Late September to early October is the best time to see this.",
      color: "blue"
    },
    {
      icon: "🚙",
      title: "Game drives",
      text: "Game drives look for buffalo herds, elephants, zebra, giraffe and antelope, plus lions, leopards and other predators.",
      color: "green"
    },
    {
      icon: "🥾",
      title: "Walking safaris",
      text: "Guided walks are possible at some camps, for travellers who want to feel the space of the wilderness.",
      color: "amber"
    },
    {
      icon: "🐒",
      title: "Combine with Mahale",
      text: "Katavi works as a stop on the way to the chimpanzees of Mahale Mountains National Park.",
      color: "purple"
    }
  ],
  bestTime: "Katavi is a classic dry-season park. The best game viewing is from June or July to October, with August to October the peak. The wet season brings green scenery and birdlife, from about November to April.",
  gettingThere: "Katavi is remote. The easiest way is a flight from Dar es Salaam or Arusha, which takes several hours and may involve more than one flight. A long road journey is possible from Kigoma or Mbeya.",
  tips: [
    "Only a few camps operate, and some are seasonal, so book early.",
    "Katavi combines naturally with Mahale and Ruaha.",
    "Park fees and flight prices change. Ask your operator for current prices."
  ],
  photos: [
    {
      src: "https://images.unsplash.com/photo-1516466094808-e1b2ab1694bc?q=80&w=800&auto=format&fit=crop",
      alt: "A lioness and her cub in Katavi National Park",
      caption: "A lioness and cub in Katavi"
    },
    {
      src: "https://images.unsplash.com/photo-1667377532685-7048d322143e?q=80&w=800&auto=format&fit=crop",
      alt: "A lioness with cubs in Katavi",
      caption: "Lioness and cubs in Katavi"
    }
  ],
  heroImage: "https://images.unsplash.com/photo-1516466094808-e1b2ab1694bc?q=80&w=1600&auto=format&fit=crop",
  heroAlt: "A lioness and her cub in Katavi National Park"
}

export default function Page() {
  return <DestinationGuide d={data} />
}
