// One list of the countries that have an OSARE guide.
// The destinations page and the "Explore" box on every guide read from here,
// so a new country is added in one place only.
// To add a country: add one line below and add it to a region in REGIONS.

const IMG = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`

export const COUNTRIES = {
  Kenya: { slug: 'kenya', blurb: 'Maasai Mara, Amboseli, the coast and Mount Kenya.', img: IMG('1679546397515-b914d6601234') },
  Tanzania: { slug: 'tanzania', blurb: 'Serengeti, Ngorongoro, Kilimanjaro and Zanzibar.', img: IMG('1763675848759-9cdf601bfbc4') },
  Uganda: { slug: 'uganda', blurb: 'Gorilla trekking in Bwindi, Murchison Falls and the Nile at Jinja.', img: IMG('1672932238132-3cf53963c73c') },
  Rwanda: { slug: 'rwanda', blurb: 'Mountain gorillas, Nyungwe Forest, Akagera and Kigali.', img: IMG('1792767521325-c31b323d29f6') },
  Burundi: { slug: 'burundi', blurb: 'Lake Tanganyika beaches, Kibira Forest and Bujumbura.', img: IMG('1672787076496-ccb18a869605') },
  Ethiopia: { slug: 'ethiopia', blurb: 'Lalibela, the Simien Mountains and the Danakil Depression.', img: IMG('1580320209809-a0c51e645872') },
  Sudan: { slug: 'sudan', blurb: 'The pyramids of Meroë, Jebel Barkal and Red Sea diving.', img: IMG('1685677821127-169deb7fb349') },
  'South Sudan': { slug: 'south-sudan', blurb: 'The Boma–Badingilo migration, Nimule and the Imatong Mountains.', img: IMG('1671215737072-ebe57fec7b7a') },
  'Congo (DRC)': { slug: 'congo-drc', blurb: 'Virunga gorillas, Kahuzi-Biega and Kinshasa.', img: IMG('1519900328905-8dfa1aa9a294') },
  Botswana: { slug: 'botswana', blurb: 'The Okavango Delta, Chobe and the Makgadikgadi pans.', img: IMG('1759215290828-1386d7997e3e') },
  Zambia: { slug: 'zambia', blurb: 'Victoria Falls at Livingstone, South Luangwa and Lower Zambezi.', img: IMG('1666732566977-8805c13a6ce2') },
  Zimbabwe: { slug: 'zimbabwe', blurb: 'Victoria Falls, Hwange and Mana Pools.', img: IMG('1759164882609-58b00ec3b09a') },
  Malawi: { slug: 'malawi', blurb: 'Lake Malawi, Liwonde and Mount Mulanje.', img: IMG('1775123465209-68d1af71060d') },
  Mozambique: { slug: 'mozambique', blurb: 'The Bazaruto islands, Gorongosa and Ilha de Moçambique.', img: IMG('1544298903-35eee5a95b4d') },
  Namibia: { slug: 'namibia', blurb: 'Etosha, Sossusvlei and the Skeleton Coast.', img: IMG('1514471244491-6fb96fcdf04f') },
  'South Africa': { slug: 'south-africa', blurb: 'Kruger, Cape Town and the Garden Route.', img: IMG('1740409894797-01a1c6ceeb2a') },
  Madagascar: { slug: 'madagascar', blurb: 'The Avenue of the Baobabs, Tsingy and Nosy Be.', img: IMG('1570742544137-3a469196c32b') },
  Angola: { slug: 'angola', blurb: 'Kalandula Falls, Kissama and Tundavala.', img: IMG('1543161949-1f9193812ce8') },
}

export const REGIONS = [
  {
    name: 'East Africa',
    countries: ['Kenya', 'Tanzania', 'Uganda', 'Rwanda', 'Burundi', 'Ethiopia', 'Sudan', 'South Sudan', 'Congo (DRC)'],
  },
  {
    name: 'Southern Africa',
    countries: ['Botswana', 'Zambia', 'Zimbabwe', 'Malawi', 'Mozambique', 'Namibia', 'South Africa', 'Madagascar', 'Angola'],
  },
]

// Returns the guide address and details for a country name, or null if unknown.
export function countryInfo(name) {
  const c = COUNTRIES[name]
  return c ? { name, ...c, href: `/guides/${c.slug}` } : null
}
