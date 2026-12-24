import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../DestinationGuide'

export const metadata = buildMetadata({
  title: 'Jinja Uganda Guide: Source of the Nile, White-Water Rafting & Things to Do | OSARE',
  description:
    'Plan a trip to Jinja, Uganda: white-water rafting on the Nile, the source of the Nile, kayaking and other activities, how far it is from Kampala and how long to stay.',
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
  activitiesIntro:
    'Jinja offers water activities and land adventures on and around the Nile.',
  activities: [
    {
      icon: '🛶',
      title: 'White-water rafting',
      text: 'Rafting on the Nile is Jinja’s signature activity. Trips run as half-day or full-day excursions and combine thunderous rapids with calm, forested stretches. Different grades are available, so ask your operator which fits your group.',
      color: 'blue',
    },
    {
      icon: '🚣',
      title: 'Kayaking and paddleboarding',
      text: 'The calmer channels and islands of the upper Nile can be explored by kayak or paddleboard, with close views of kingfishers, cormorants and other birdlife.',
      color: 'green',
    },
    {
      icon: '📍',
      title: 'Source of the Nile',
      text: 'In 1862 the British explorer John Hanning Speke reached this spot and declared it the source of the Nile. A monument marks the place on the west bank, and sunset on the river is a highlight.',
      color: 'amber',
    },
    {
      icon: '🪂',
      title: 'Other adventures',
      text: 'Options include bungee jumping, jet boat trips, quad biking, horse riding and mountain biking.',
      color: 'purple',
    },
  ],
  photos: [
    {
      src: 'https://images.unsplash.com/photo-1578805264874-050a89b27796?q=80&w=800&auto=format&fit=crop',
      alt: 'Sunset over the Nile at the source of the Nile',
      caption: 'The source of the Nile',
    },
  ],
  bestTime:
    'The rafting season runs all year, so Jinja can be visited at any time. Two to three nights is a good minimum: a day for rafting, a day for kayaking, and time for the source of the Nile and the town.',
  gettingThere:
    'Jinja lies about 80 km east of Kampala on the Kampala–Jinja highway. The journey takes around 2 to 3 hours, depending on traffic through the capital. A private transfer or a rafting operator pick-up are the easiest ways to arrive.',
  tips: [
    'Jinja works well as a first or last stop on a Uganda trip, close to Kampala and Entebbe.',
    'Drink bottled or sealed drinks and wash fruit before eating it.',
    'Check age limits and safety standards with your rafting operator before you book.',
  ],
  links: [
    { label: 'Uganda Tourism Board', href: 'https://www.visituganda.com' },
    { label: 'Uganda e-Visa (Immigration)', href: 'https://visas.immigration.go.ug' },
  ],
}

export default function JinjaPage() {
  return <DestinationGuide d={data} />
}
