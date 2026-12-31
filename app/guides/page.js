import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: "East Africa Travel Guides — Visas, Safety, Costs, Wildlife & More | OSARE",
  description: "Free, practical travel guides for East Africa: visa requirements, health & safety, money & tipping, what to pack, and destination guides like Maasai Mara.",
  path: '/guides',
})

const GUIDES = [
  {
    href: '/guides/visa-entry-requirements',
    title: "Visa & Entry Requirements",
    blurb: "Which visa you need for Kenya, Tanzania and Uganda, and what to have ready at the border.",
    img: 'https://images.unsplash.com/photo-1454496406107-dc34337da8d6?q=80&w=800&auto=format&fit=crop',
  },
  {
    href: '/guides/health-safety',
    title: "Health & Safety",
    blurb: "Vaccinations, malaria prevention, and how to safely share the road with the Big Five.",
          img: 'https://images.unsplash.com/photo-1645817202565-ba62d937e744?q=80&w=800&auto=format&fit=crop',
  },
  {
    href: '/guides/money-costs-tipping',
    title: "Money, Costs & Tipping",
    blurb: "What currency to carry, typical costs, and how tipping really works on the ground.",
    img: 'https://images.unsplash.com/photo-1747774999070-ef45a60c9d00?q=80&w=800&auto=format&fit=crop',
  },
  {
    href: '/guides/packing-best-time',
    title: "What to Pack & Best Time to Visit",
    blurb: "A real packing list and a month-by-month guide to when East Africa is at its best.",
    img: 'https://images.unsplash.com/photo-1757777598981-2a589811168d?q=80&w=800&auto=format&fit=crop',
  },
  {
  href: '/guides/maasai-mara',
  title: "Maasai Mara Travel Guide",
  blurb: "When to go, how to get there, what to expect, and where to stay in Kenya's iconic Maasai Mara.",
  img: 'https://images.unsplash.com/photo-1745526180300-443ef46e6a73?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/kenya',
  title: "Kenya Travel Guide",
  blurb: "Safari destinations, transport, beaches and everything you need to plan a Kenya trip.",
    img: 'https://images.unsplash.com/photo-1679546397515-b914d6601234?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/kenya/nairobi',
  title: "Nairobi Travel Guide",
  blurb: "Things to do, wildlife, safari day trips, food and transport in Kenya's capital.",
  img: 'https://images.unsplash.com/photo-1741991110666-88115e724741?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania',
  title: "Tanzania Travel Guide",
  blurb: "Safari, wildlife, Zanzibar, Kilimanjaro and travel information for Tanzania.",
  img: 'https://images.unsplash.com/photo-1519659528534-7fd733a832a0?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania/dar-es-salaam',
  title: "Dar es Salaam Travel Guide",
  blurb: "Beaches, culture, food and transport in Tanzania's largest city.",
  img: 'https://images.unsplash.com/photo-1568625502763-2a5ec6a94c47?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/uganda',
  title: "Uganda Travel Guide",
  blurb: "Safari, wildlife, gorilla trekking and practical travel information for Uganda.",
  img: 'https://images.unsplash.com/photo-1551357141-f73a8402ceb3?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/uganda/kampala',
  title: "Kampala Travel Guide",
  blurb: "Culture, food, markets, nightlife and transport in Uganda's capital city.",
  img: 'https://images.unsplash.com/photo-1675756261486-09bd1e0f6c8a?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/rwanda',
  title: "Rwanda Travel Guide",
  blurb: "Gorilla trekking, safari and wildlife — practical travel information for Rwanda.",
  img: 'https://images.unsplash.com/photo-1605559911928-e03606ea0dc0?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/botswana',
  title: "Botswana Travel Guide",
  blurb: "Okavango Delta safaris, wildlife, and practical travel information for Botswana.",
  img: 'https://images.unsplash.com/photo-1653900217156-77a588505248?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/namibia',
  title: "Namibia Travel Guide",
  blurb: "Etosha waterholes, the dunes of Sossusvlei, the Skeleton Coast, Fish River Canyon and practical travel information for Namibia.",
  img: 'https://images.unsplash.com/photo-1514471244491-6fb96fcdf04f?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/south-africa',
  title: "South Africa Travel Guide",
  blurb: "Kruger safaris, Cape Town and Table Mountain, the Garden Route, the Drakensberg and practical travel information for South Africa.",
  img: 'https://images.unsplash.com/photo-1740409894797-01a1c6ceeb2a?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/madagascar',
  title: "Madagascar Travel Guide",
  blurb: "Lemurs, the Avenue of the Baobabs, Tsingy de Bemaraha, Nosy Be and practical travel information for Madagascar.",
  img: 'https://images.unsplash.com/photo-1570742544137-3a469196c32b?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/angola',
  title: "Angola Travel Guide",
  blurb: "Kalandula Falls, Kissama National Park, Miradouro da Lua, Tundavala Gap, Iona National Park and practical travel information for Angola.",
  img: 'https://images.unsplash.com/photo-1518521901256-c90d4db6f85c?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/ethiopia',
  title: "Ethiopia Travel Guide",
  blurb: "Lalibela, the Simien Mountains, the Danakil Depression, Aksum, Lake Tana and practical travel information for Ethiopia.",
  img: 'https://images.unsplash.com/photo-1580320209809-a0c51e645872?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/botswana/chobe-national-park',
  title: "Chobe National Park Guide",
  blurb: "Elephant herds and river safaris on the Chobe River.",
  img: 'https://images.unsplash.com/photo-1759215290828-1386d7997e3e?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/botswana/okavango-delta',
  title: "Okavango Delta Guide",
  blurb: "A UNESCO inland delta explored by mokoro canoe.",
  img: 'https://images.unsplash.com/photo-1759252973843-957dc1b5e0e5?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/botswana/moremi-game-reserve',
  title: "Moremi Game Reserve Guide",
  blurb: "Wild dogs, big cats and lagoons on the delta’s edge.",
  img: 'https://images.unsplash.com/photo-1590214780567-b48c7c927b7c?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/botswana/makgadikgadi-nxai-pans',
  title: "Makgadikgadi & Nxai Pans Guide",
  blurb: "Salt flats, baobabs, meerkats and zebra migrations.",
  img: 'https://images.unsplash.com/photo-1503854144276-e720c3e0ac2c?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/botswana/central-kalahari-game-reserve',
  title: "Central Kalahari Guide",
  blurb: "Deception Valley and Africa’s vast desert wilderness.",
  img: 'https://images.unsplash.com/photo-1593507105697-ec89b79ca16e?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zimbabwe',
  title: "Zimbabwe Travel Guide",
  blurb: "Victoria Falls, safari, wildlife and travel information for Zimbabwe.",
  img: 'https://images.unsplash.com/photo-1523027425231-692d4c697160?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zimbabwe/victoria-falls',
  title: "Victoria Falls Guide",
  blurb: "The largest curtain of falling water on Earth, on the Zambezi.",
  img: 'https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zimbabwe/hwange-national-park',
  title: "Hwange National Park Guide",
  blurb: "Zimbabwe’s largest park, with some of Africa’s biggest elephant herds.",
  img: 'https://images.unsplash.com/photo-1488158302608-a31885ac02ff?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zimbabwe/mana-pools-national-park',
  title: "Mana Pools Guide",
  blurb: "Walking safaris and canoeing on the Zambezi.",
  img: 'https://images.unsplash.com/photo-1792133604406-35c60b4e14da?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zimbabwe/matobo-hills',
  title: "Matobo Hills Guide",
  blurb: "Granite domes, ancient rock art and rhino tracking.",
  img: 'https://images.unsplash.com/photo-1629407553769-38d2be5879f6?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zimbabwe/great-zimbabwe-ruins',
  title: "Great Zimbabwe Guide",
  blurb: "The medieval stone city that gave the country its name.",
  img: 'https://images.unsplash.com/photo-1759164882609-58b00ec3b09a?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zambia',
  title: "Zambia Travel Guide",
  blurb: "Victoria Falls, South Luangwa walking safaris, the Lower Zambezi and travel information for Zambia.",
  img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_30-34_PAN.jpg/960px-Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_30-34_PAN.jpg',
},
{
  href: '/guides/zambia/livingstone-victoria-falls',
  title: "Livingstone & Victoria Falls Guide",
  blurb: "Devil’s Pool, the Knife-Edge Bridge and the Zambezi.",
  img: 'https://images.unsplash.com/photo-1666732566977-8805c13a6ce2?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zambia/south-luangwa-national-park',
  title: "South Luangwa Guide",
  blurb: "The home of the walking safari and the Valley of the Leopard.",
  img: 'https://images.unsplash.com/photo-1552894957-99c6776fbbbc?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zambia/lower-zambezi-national-park',
  title: "Lower Zambezi Guide",
  blurb: "Canoe safaris on the Zambezi, opposite Mana Pools.",
  img: 'https://images.unsplash.com/photo-1746656880775-c5ff5d549b90?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zambia/kafue-national-park',
  title: "Kafue National Park Guide",
  blurb: "Zambia’s largest park and the Busanga Plains.",
  img: 'https://images.unsplash.com/photo-1600158362217-37e9db30b17a?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/zambia/kasanka-bat-migration',
  title: "Kasanka Bat Migration Guide",
  blurb: "Millions of fruit bats, October to December.",
  img: 'https://images.unsplash.com/photo-1759143861174-74eb31f4ecab?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/malawi',
  title: "Malawi Travel Guide",
  blurb: "Lake Malawi, Liwonde river safaris, Mount Mulanje and practical travel information for Malawi.",
  img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Otter_Point%2C_Cape_Maclear_%28Malawi%29.jpg/960px-Otter_Point%2C_Cape_Maclear_%28Malawi%29.jpg',
},
{
  href: '/guides/mozambique',
  title: "Mozambique Travel Guide",
  blurb: "Beaches, safari, wildlife and practical travel information for Mozambique.",
  img: 'https://images.unsplash.com/photo-1595761033910-f8993636082d?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/mozambique/bazaruto-archipelago',
  title: "Bazaruto Archipelago Guide",
  blurb: "Five islands, coral reefs and dhow cruises off Vilankulo.",
  img: 'https://images.unsplash.com/photo-1551523577-51f7c17957cc?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/mozambique/gorongosa-national-park',
  title: "Gorongosa National Park Guide",
  blurb: "One of Africa’s great wildlife recovery stories.",
  img: 'https://images.unsplash.com/photo-1488158302608-a31885ac02ff?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/mozambique/ilha-de-mocambique',
  title: "Ilha de Moçambique Guide",
  blurb: "A UNESCO island of forts, churches and old streets.",
  img: 'https://images.unsplash.com/photo-1757421392145-11edc7759684?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/mozambique/tofo-inhambane',
  title: "Tofo & Inhambane Guide",
  blurb: "Whale sharks, manta rays and long beaches.",
  img: 'https://images.unsplash.com/photo-1639309527384-02fec9eff92a?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/mozambique/quirimbas-archipelago',
  title: "Quirimbas Archipelago Guide",
  blurb: "Remote northern islands and the old town of Ibo.",
  img: 'https://images.unsplash.com/photo-1706788477561-aebc58c132a4?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/burundi',
  title: "Burundi Travel Guide",
  blurb: "Wildlife, Lake Tanganyika, and culture — practical travel information for Burundi.",
  img: 'https://images.unsplash.com/photo-1672787076496-ccb18a869605?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/kenya/amboseli',
  title: "Amboseli Travel Guide",
  blurb: "Elephant herds, views of Mount Kilimanjaro, and how to plan a visit to Amboseli National Park.",
  img: 'https://images.unsplash.com/photo-1592670130129-4388cdb9d76e?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/kenya/coast',
  title: "Kenyan Coast Travel Guide",
  blurb: "Mombasa, Diani, Watamu and Lamu - beaches, culture and practical coastal travel information.",
  img: 'https://images.unsplash.com/photo-1665449417444-fe7fec4b7425?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/kenya/lake-nakuru',
  title: "Lake Nakuru Travel Guide",
  blurb: "Flamingos, the rhino sanctuary, and how to pair Lake Nakuru with a Maasai Mara trip.",
  img: 'https://images.unsplash.com/photo-1706391162070-60a37dee114d?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania/serengeti',
  title: "Serengeti Travel Guide",
  blurb: "The Great Migration, when to go, and where to stay for a Serengeti safari.",
  img: 'https://images.unsplash.com/photo-1763675848759-9cdf601bfbc4?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania/zanzibar',
  title: "Zanzibar Travel Guide",
  blurb: "Stone Town, beaches, spice tours and how to get there from Dar es Salaam.",
  img: 'https://images.unsplash.com/photo-1678042956696-e072ff82cff5?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/congo-drc',
  title: "Congo (DRC) Travel Guide",
  blurb: "Virunga volcanoes, gorillas, bonobos and the Congo River: visas and planning for the DR Congo.",
  img: 'https://images.unsplash.com/photo-1519900328905-8dfa1aa9a294?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/congo-drc/virunga',
  title: "Virunga National Park Guide",
  blurb: "Nyiragongo lava lake, mountain gorillas and how to plan a Virunga trip from Goma.",
  img: 'https://images.unsplash.com/photo-1579547056746-16b54ded5745?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/congo-drc/kahuzi-biega',
  title: "Kahuzi-Biega Guide",
  blurb: "Grauer’s gorilla trekking near Bukavu, the largest gorillas in the world.",
  img: 'https://images.unsplash.com/photo-1576526164505-9a2540866186?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/congo-drc/kinshasa',
  title: "Kinshasa & Lola ya Bonobo Guide",
  blurb: "Visit the bonobo sanctuary near Kinshasa and see the capital.",
  img: 'https://images.unsplash.com/photo-1796321566193-fd3ffd8f235e?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/rwanda/volcanoes',
  title: "Volcanoes National Park, Rwanda",
  blurb: "Gorilla trekking in Rwanda: permits, how to get there and what to expect.",
  img: 'https://images.unsplash.com/photo-1792767521325-c31b323d29f6?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/rwanda/nyungwe',
  title: "Nyungwe Forest Guide",
  blurb: "Chimpanzee trekking, colobus monkeys and the canopy walk in Rwanda.",
  img: 'https://images.unsplash.com/photo-1514548383638-cef9251a73ec?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/rwanda/akagera',
  title: "Akagera National Park Guide",
  blurb: "Rwanda’s Big Five safari park, with a boat trip on Lake Ihema.",
  img: 'https://images.unsplash.com/photo-1664793484534-497c51a08efb?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/rwanda/kigali',
  title: "Kigali Travel Guide",
  blurb: "The memorial, markets, art, coffee and where to stay in Rwanda’s capital.",
  img: 'https://images.unsplash.com/photo-1689013398932-b576a11e07a1?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/uganda/bwindi',
  title: "Bwindi Gorilla Trekking Guide",
  blurb: "Gorilla trekking sectors, best time and access in Bwindi, Uganda.",
  img: 'https://images.unsplash.com/photo-1672932238132-3cf53963c73c?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/uganda/queen-elizabeth',
  title: "Queen Elizabeth National Park Guide",
  blurb: "Tree-climbing lions, Kazinga Channel boat trips and savannah safaris in Uganda.",
  img: 'https://images.unsplash.com/photo-1661882144744-d1c9c6bc0e22?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/uganda/murchison-falls',
  title: "Murchison Falls Guide",
  blurb: "The Nile’s great waterfall, game drives and boat trips in Uganda.",
  img: 'https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/uganda/kibale',
  title: "Kibale Forest Guide",
  blurb: "Chimpanzee trekking in Uganda’s primate capital.",
  img: 'https://images.unsplash.com/photo-1742328114761-18b9304e0c95?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/uganda/jinja',
  title: "Jinja Travel Guide",
  blurb: "White-water rafting and the source of the Nile in Uganda.",
  img: 'https://images.unsplash.com/photo-1578805264874-050a89b27796?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania/mahale',
  title: "Mahale Mountains Guide",
  blurb: "Chimpanzees on the shore of Lake Tanganyika, Tanzania.",
  img: 'https://images.unsplash.com/photo-1464388474525-cd889bc76db4?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania/gombe',
  title: "Gombe Stream Guide",
  blurb: "Jane Goodall’s chimpanzee park near Kigoma, Tanzania.",
  img: 'https://images.unsplash.com/photo-1614046058536-2f0ded689015?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania/ruaha',
  title: "Ruaha National Park Guide",
  blurb: "Big predators and few other vehicles in southern Tanzania.",
  img: 'https://images.unsplash.com/photo-1736867851542-d50b93b641c2?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania/nyerere',
  title: "Nyerere National Park Guide",
  blurb: "Boat, walking and game-drive safaris in southern Tanzania.",
  img: 'https://images.unsplash.com/photo-1737553108420-0005ff0d8323?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania/katavi',
  title: "Katavi National Park Guide",
  blurb: "Remote wilderness with huge hippo pools in western Tanzania.",
  img: 'https://images.unsplash.com/photo-1516466094808-e1b2ab1694bc?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/tanzania/lake-natron',
  title: "Lake Natron Guide",
  blurb: "Flamingos beneath an active volcano in northern Tanzania.",
  img: 'https://images.unsplash.com/photo-1519659528534-7fd733a832a0?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/burundi/bujumbura',
  title: "Bujumbura & Lake Tanganyika",
  blurb: "Beaches, lake fish and the Living Museum in Burundi’s lakeside capital.",
  img: 'https://images.unsplash.com/photo-1614046058536-2f0ded689015?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/burundi/kibira',
  title: "Kibira National Park Guide",
  blurb: "Montane rainforest, colobus monkeys and chimpanzees in northern Burundi.",
  img: 'https://images.unsplash.com/photo-1672575659699-33e02d8a51a5?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/burundi/rusizi',
  title: "Rusizi National Park Guide",
  blurb: "Hippos, crocodiles and waterbirds 15 km from Bujumbura.",
  img: 'https://images.unsplash.com/photo-1680200023508-5289ae3de157?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/burundi/gitega',
  title: "Gitega & Source of the Nile",
  blurb: "Royal drummers of Gishora and the Nile pyramid at Rutovu.",
  img: 'https://images.unsplash.com/photo-1672575659057-a2061f9a576b?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/sudan',
  title: "Sudan Travel Guide",
  blurb: "Nubian pyramids, the Nile and the Red Sea in a country with more pyramids than Egypt.",
  img: 'https://images.unsplash.com/photo-1685677821127-169deb7fb349?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/sudan/meroe-pyramids',
  title: "Meroë Pyramids Guide",
  blurb: "More than 200 Kushite pyramids in the desert, with few other visitors.",
  img: 'https://images.unsplash.com/photo-1572797014531-848668d68478?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/sudan/jebel-barkal-karima',
  title: "Jebel Barkal & Karima",
  blurb: "A sacred mountain, royal pyramids and temples beside the Nile.",
  img: 'https://images.unsplash.com/photo-1764685761992-a6bfb9f241ef?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/sudan/khartoum-nile-confluence',
  title: "Khartoum & the Nile",
  blurb: "Where the Blue and White Nile meet, plus museums and markets.",
  img: 'https://images.unsplash.com/photo-1620487792776-a257eb0c5f2c?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/sudan/red-sea-diving-port-sudan',
  title: "Red Sea & Port Sudan",
  blurb: "Sanganeb Atoll, coral reefs and the old port of Suakin.",
  img: 'https://images.unsplash.com/photo-1581011277401-9f2953225051?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/south-sudan',
  title: "South Sudan Travel Guide",
  blurb: "The Great Nile Migration, the Nile rapids at Nimule and the Imatong Mountains.",
  img: 'https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/south-sudan/boma-badingilo-great-nile-migration',
  title: "Boma & Badingilo Guide",
  blurb: "Six million antelope on the largest land mammal migration on Earth.",
  img: 'https://images.unsplash.com/photo-1671215737072-ebe57fec7b7a?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/south-sudan/nimule-national-park-fula-rapids',
  title: "Nimule & Fula Rapids Guide",
  blurb: "The White Nile rushing through granite rapids on the Uganda border.",
  img: 'https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/south-sudan/imatong-mountains-mount-kinyeti',
  title: "Imatong Mountains Guide",
  blurb: "Cloud forest and Mount Kinyeti, the highest peak in South Sudan.",
  img: 'https://images.unsplash.com/photo-1663498798455-8ce6d44d4505?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/south-sudan/juba-jebel-kujur',
  title: "Juba & Jebel Kujur Guide",
  blurb: "The capital on the White Nile and a dawn walk above the city.",
  img: 'https://images.unsplash.com/photo-1536328105599-b20961f76903?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/somalia',
  title: "Somalia Travel Guide",
  blurb: "Lido Beach, Berbera, Zeila, the Laas Geel rock art and practical travel information for Somalia.",
  img: 'https://images.unsplash.com/photo-1634489331423-997cdcb30952?q=80&w=800&auto=format&fit=crop',
},
{
  href: '/guides/central-african-republic',
  title: "Central African Republic Travel Guide",
  blurb: "Dzanga Bai forest elephants, western lowland gorillas, Boali Falls and practical travel information.",
  img: 'https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=800',
},
{
  href: '/guides/cameroon',
  title: "Cameroon Travel Guide",
  blurb: "Mount Cameroon, Lobé Falls, Limbe and Kribi beaches, Waza wildlife and practical travel information for Cameroon.",
  img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Les_chutes_de_la_lob%C3%A9_kribi_cameroon1.jpg?width=800',
},
{
  href: '/guides/gabon',
  title: "Gabon Travel Guide",
  blurb: "Loango's beach elephants and surfing hippos, Lopé mandrills, Pongara turtles and practical travel information for Gabon.",
  img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gabon_Loango_National_Park_View_of_Lodge_from_water.jpeg?width=800',
},
{
  href: '/guides/congo-brazzaville',
  title: "Congo-Brazzaville Travel Guide",
  blurb: "Odzala-Kokoua gorillas, Brazzaville, Pointe-Noire's beaches and practical travel information for the Republic of the Congo.",
  img: 'https://commons.wikimedia.org/wiki/Special:FilePath/African_elephant,_Dzanga_Sangha,_Central_African_Republic_(18322370163).jpg?width=800',
},
{
  href: '/guides/equatorial-guinea',
  title: "Equatorial Guinea Travel Guide",
  blurb: "Bioko island, Pico Basilé, Malabo, Monte Alén rainforest and practical travel information for Equatorial Guinea.",
  img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Limbe_view_with_Bioko.jpg?width=800',
},
]

export default function GuidesIndex() {
  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '60px 20px', fontFamily: 'sans-serif', color: '#1e293b' }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <span style={{ display: 'inline-block', background: '#fff7ed', color: '#f97316', fontWeight: 700, fontSize: 13, padding: '6px 16px', borderRadius: 999 }}>
          FREE FOR TOURISTS
        </span>
        <h1 style={{ fontSize: 38, fontWeight: 900, marginTop: 16, lineHeight: 1.2 }}>
          East Africa Travel Guides
        </h1>
        <p style={{ color: '#64748b', fontSize: 18, marginTop: 12, maxWidth: 620, marginLeft: 'auto', marginRight: 'auto' }}>
          Practical, ground-level information for anyone planning a trip to East and Central Africa, from Kenya and Tanzania to Uganda, Congo and beyond &mdash;
          written to actually be useful before and during your trip, not just before you book.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
        {GUIDES.map((g) => (
          <Link
            key={g.href}
            href={g.href}
            style={{ display: 'block', borderRadius: 16, overflow: 'hidden', border: '1px solid #e2e8f0', textDecoration: 'none', color: 'inherit' }}
          >
            <img src={g.img} alt={g.title} style={{ width: '100%', height: 170, objectFit: 'cover', display: 'block' }} />
            <div style={{ padding: 18 }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: '#1e3a8a' }}>{g.title}</h3>
              <p style={{ marginTop: 8, fontSize: 14, color: '#64748b', lineHeight: 1.6 }}>{g.blurb}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
