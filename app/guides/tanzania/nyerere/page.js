import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const metadata = buildMetadata({
  title: "Nyerere National Park (Selous) Guide: Boat Safaris, Walking Safaris & Best Time | OSARE",
  description: "Plan a safari to Nyerere National Park, formerly Selous, in Tanzania: boat safaris on the Rufiji River, walking safaris, wildlife, best time to visit and how to get there.",
  path: '/guides/tanzania/nyerere',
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
  name: "Nyerere National Park",
  intro: "Nyerere National Park, formerly part of the Selous Game Reserve, is Tanzania’s largest national park. The Rufiji River makes it one of the few places where you can combine game drives, boat safaris and walking safaris.",
  facts: [
    {
      icon: "📍",
      title: "Location",
      value: "Southern Tanzania"
    },
    {
      icon: "🛶",
      title: "Famous for",
      value: "Boat safaris on the Rufiji River"
    },
    {
      icon: "🐊",
      title: "Wildlife",
      value: "Hippos, crocodiles, elephants, lions, wild dogs"
    },
    {
      icon: "✈️",
      title: "Access",
      value: "Short flight from Dar es Salaam"
    }
  ],
  activitiesIntro: "Water, bush and walking: Nyerere offers a more rounded bush experience than most parks.",
  activities: [
    {
      icon: "🛶",
      title: "Boat safaris",
      text: "Boat trips on the Rufiji River and its lakes bring you close to hippos and crocodiles, with elephants and birds on the banks. Boat safaris are not possible in the Serengeti.",
      color: "blue"
    },
    {
      icon: "🚙",
      title: "Game drives",
      text: "Game drives search the plains, woodland and lake shores for lions, giraffes, buffalo and elephants. Early mornings are best for predators.",
      color: "green"
    },
    {
      icon: "🥾",
      title: "Walking safaris",
      text: "Guided walks, and fly-camping trips at some camps, give a closer feeling of the bush.",
      color: "amber"
    },
    {
      icon: "🦅",
      title: "Birdwatching",
      text: "More than 400 bird species have been recorded, including many waterbirds.",
      color: "purple"
    }
  ],
  bestTime: "The dry season, from June to October, is the best time for wildlife viewing. It is very hot and humid in the wet season, and many lodges are closed in April and May.",
  gettingThere: "Most visitors take a short flight from Dar es Salaam or Zanzibar to an airstrip in the park. Road transfers are also possible from Dar es Salaam.",
  tips: [
    "Nyerere is a good first-time southern safari because it is close to Dar es Salaam.",
    "The main tourist area around the Rufiji River can get busy in high season.",
    "Park fees and activity prices change. Ask your operator for current prices."
  ],
  photos: [
    {
      src: "https://images.unsplash.com/photo-1695304043101-a74d1229b837?q=80&w=800&auto=format&fit=crop",
      alt: "A crocodile in Nyerere National Park",
      caption: "A crocodile in Nyerere"
    },
    {
      src: "https://images.unsplash.com/photo-1737553108420-0005ff0d8323?q=80&w=800&auto=format&fit=crop",
      alt: "A herd of hippos in Nyerere National Park",
      caption: "Hippos in Nyerere"
    },
    {
      src: "https://images.unsplash.com/photo-1695304908397-d1163c4e70f7?q=80&w=800&auto=format&fit=crop",
      alt: "A lion cub in Nyerere National Park",
      caption: "A lion cub in Nyerere"
    }
  ],
  heroImage: "https://images.unsplash.com/photo-1737553108420-0005ff0d8323?q=80&w=1600&auto=format&fit=crop",
  heroAlt: "A herd of hippos in Nyerere National Park"
}

export default function Page() {
  return <DestinationGuide d={data} />
}
