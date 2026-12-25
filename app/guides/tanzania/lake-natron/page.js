import { buildMetadata } from '@/lib/seo'
import DestinationGuide from '../../uganda/DestinationGuide'

export const dynamic = 'force-dynamic'

export const metadata = buildMetadata({
  title: 'Lake Natron Guide: Flamingos, Ol Doinyo Lengai & Engare Sero Waterfalls | OSARE',
  description:
    'Plan a trip to Lake Natron in northern Tanzania: flamingos, the Ol Doinyo Lengai volcano, Engare Sero waterfalls, Maasai culture, best time to visit and how to get there from Arusha.',
  path: '/guides/tanzania/lake-natron',
})

const data = {
  country: 'Tanzania',
  guideHref: '/guides/tanzania',
  guideName: 'Tanzania Travel Guide',
  ctaNote: 'For general planning information, see our Tanzania guide.',
  kicker: 'Tanzania Destination Guide',
  links: [{ label: 'Tanzania Tourist Board', href: 'https://www.tanzaniatourism.com' }],
  name: 'Lake Natron',
  intro:
    'Lake Natron is a salty, blood-red lake in the Rift Valley of northern Tanzania, near the Kenyan border. Flamingos, a sacred volcano and a quiet Maasai landscape make it one of the most unusual places in East Africa.',
  facts: [
    { icon: '📍', title: 'Location', value: 'Northern Tanzania, Rift Valley, near the Kenya border' },
    { icon: '🦩', title: 'Famous for', value: 'Flamingos and the Ol Doinyo Lengai volcano' },
    { icon: '🌋', title: 'Landscape', value: 'Soda lake, volcanic cones and desert plains' },
    { icon: '🚙', title: 'Access', value: 'Long 4x4 drive from Arusha' },
  ],
  overview: [
    'Lake Natron sits at the bottom of the Great Rift Valley, a shallow lake so rich in salt and soda that few animals can live in it. In the dry season the water turns shades of pink and red from the microscopic organisms that thrive there.',
    'The lake is best known as a breeding ground for lesser flamingos, which gather here in very large numbers when conditions are right. Their nesting islands are protected and visitors do not go out onto the mudflats, but you can see the birds from the shore.',
    'Above the lake rises Ol Doinyo Lengai, “Mountain of God” in the Maasai language, a rare active volcano with an unusual type of lava. The area is also home to Maasai communities, and a visit here is a good chance to meet them and learn how they live.',
  ],
  highlightsIntro: 'Why travellers add Lake Natron to a northern Tanzania trip.',
  highlights: [
    { icon: '🦩', title: 'Flamingos', text: 'Lesser flamingos gather along the shore of the lake, especially in the dry months, in a landscape that looks like another planet.', color: 'blue' },
    { icon: '🌋', title: 'Ol Doinyo Lengai', text: 'A sacred active volcano above the lake. Experienced hikers climb it at night with a guide, while others simply enjoy the views.', color: 'red' },
    { icon: '💧', title: 'Engare Sero waterfalls', text: 'A short guided walk through a gorge to a series of pools and waterfalls, a welcome contrast to the heat of the lake.', color: 'green' },
  ],
  activitiesIntro:
    'A few days of walking, wildlife and culture in a very quiet corner of Tanzania.',
  activities: [
    { icon: '🦩', title: 'Flamingo viewing', text: 'Walk or drive along the shore with a guide to see flamingos and other waterbirds. Early morning and late afternoon give the best light and cooler temperatures.', color: 'blue' },
    { icon: '💧', title: 'Engare Sero gorge and waterfalls', text: 'A guided walk, partly in water, to a waterfall and swimming pools. Wear shoes that can get wet.', color: 'green' },
    { icon: '🌋', title: 'Ol Doinyo Lengai climb', text: 'A hard, steep climb on loose volcanic ash, usually done at night so you reach the crater at sunrise. Only for fit hikers, and only with an experienced guide.', color: 'red' },
    { icon: '🏘️', title: 'Maasai village visit', text: 'Visit a Maasai community near the lake with a local guide to learn about traditions, daily life and livestock.', color: 'amber' },
  ],
  wildlifeTitle: 'Wildlife Around Lake Natron',
  wildlifeIntro: 'The lake is for birds and scenery rather than big game.',
  wildlife: [
    'Lesser flamingo', 'Greater flamingo', 'Pelicans', 'Avocets', 'Stilts', 'Zebra', 'Giraffe', 'Gazelles',
  ],
  photoKeywords: ['natron'],
  itinerary: {
    title: 'A Sample 3 Day Lake Natron Trip',
    intro: 'Most visitors drive from Arusha. Your operator will plan the route and the stops.',
    days: [
      { title: 'Day 1: Drive to Lake Natron', text: 'A long drive from Arusha, often through the Rift Valley or around the Ngorongoro highlands, arriving at camp in the late afternoon.' },
      { title: 'Day 2: Waterfalls and flamingos', text: 'Walk through the Engare Sero gorge in the morning, rest at camp in the heat, then visit the lake shore for flamingos in the late afternoon.' },
      { title: 'Day 3: Maasai visit and return', text: 'A short visit to a nearby Maasai village, then the drive back to Arusha or on to the Serengeti or Ngorongoro.' },
    ],
  },
  bestTime:
    'The dry season from about June to October is the most comfortable and easiest time for roads and walking. Flamingo numbers change from year to year depending on the water level, so ask your operator what to expect. It is very hot in the middle of the day at any time of year.',
  gettingThere:
    'Lake Natron is a long drive from Arusha, usually five to seven hours or more depending on the route, much of it on rough roads that need a 4x4. Many visitors combine it with the Serengeti or Ngorongoro on a one way trip.',
  stay:
    'There are a few simple lodges and campsites near the lake, many with views of Ol Doinyo Lengai. Services are basic, so expect simple rooms and shared facilities.',
  costs:
    'The lake area has an entry fee charged per person, plus costs for guides, the waterfall walk and any volcano climb. Prices change, so ask your operator for a current quote.',
  tips: [
    'It gets extremely hot, so bring a hat, sunscreen and plenty of water.',
    'Do not attempt the Ol Doinyo Lengai climb without an experienced guide.',
    'Wear shoes that can get wet for the Engare Sero waterfall walk.',
    'Roads can be rough, especially after rain, so choose an operator with a good 4x4.',
    'Fees change. Ask your operator for current prices.',
  ],
  faqs: [
    { q: 'Where is Lake Natron?', a: 'In northern Tanzania, in the Rift Valley near the Kenya border, north of Ngorongoro and the Serengeti.' },
    { q: 'When is the best time to visit Lake Natron?', a: 'The dry season from about June to October is the most comfortable. Flamingo numbers vary from year to year, so ask your operator.' },
    { q: 'Is the water at Lake Natron dangerous?', a: 'The water is very salty and alkaline and can irritate skin and eyes, so do not swim in the lake. The Engare Sero waterfall pools are a safe place to cool off.' },
    { q: 'Can I climb Ol Doinyo Lengai?', a: 'Yes, but it is a difficult night climb on loose ash. It is only for fit hikers with an experienced guide.' },
    { q: 'How do I get to Lake Natron?', a: 'By 4x4 from Arusha, which usually takes five to seven hours or more. Many visitors combine it with the Serengeti or Ngorongoro.' },
  ],
  related: [
    { label: 'Ngorongoro Crater', href: '/guides/tanzania/ngorongoro' },
    { label: 'Serengeti', href: '/guides/tanzania/serengeti' },
    { label: 'Arusha', href: '/guides/tanzania/arusha' },
    { label: 'Tanzania Travel Guide', href: '/guides/tanzania' },
  ],
}

export default function Page() {
  return <DestinationGuide d={data} />
}
