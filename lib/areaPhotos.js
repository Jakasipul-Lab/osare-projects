// Area photos for hotel packages that come with a flyer instead of a photo.
// Hotels, resorts, spas and lodges get a building or pool photo (HOTELS below).
// Everything else (safari packages) gets a wildlife or coast photo for its area.
// The photos are free Unsplash photos and are labelled as general photos, never as the exact property.
// Each area has a pool of photos. A hotel always gets the same photo (chosen from its title),
// and neighbouring hotels get different ones.
// To add a photo: put one more [photo id, label] line into a pool. To change a photo: replace its id.
// The id is the part of an Unsplash address after "photo-" and before the "?".

const url = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=1600&auto=format&fit=crop`

const SAV = 'the East African savannah'
const COAST_LABEL = 'the Indian Ocean coast'

// More East African wildlife photos, used to give the safari areas more variety.
const EA_EXTRA = [
  ['1703934169695-9c91c8bc69c3', SAV],
  ['1664793484534-497c51a08efb', SAV],
  ['1677281786445-41e8ae2d694e', SAV],
  ['1665069674630-bdbf943f7a6a', SAV],
  ['1665081661649-8656335a6cbb', SAV],
  ['1695304908397-d1163c4e70f7', SAV],
  ['1736867851542-d50b93b641c2', SAV],
]

const COAST = [
  ['1685380518106-308ed23847a4', 'Nyali Beach, Kenya'],
  ['1688905185748-d0672e4a4270', COAST_LABEL],
  ['1760970962933-59e374b70cdc', COAST_LABEL],
  ['1646668072507-b2215b873c70', COAST_LABEL],
  ['1544298903-35eee5a95b4d', COAST_LABEL],
  ['1761205930684-d8de865e6886', COAST_LABEL],
  ['1732003314149-d64e24695ee5', COAST_LABEL],
  ['1656829500356-3b6f7c3b4c65', COAST_LABEL],
  ['1602174423520-daa2d87175a0', COAST_LABEL],
  ['1620993464273-0f640df30b0b', COAST_LABEL],
  ['1749918486355-28a878befb57', 'the African coast'],
  ['1601323008793-9fc19d2e101f', 'the African coast'],
  ['1634489331423-997cdcb30952', 'the African coast'],
  ['1634489334782-0de14cf0363e', 'the African coast'],
]

const SAVANNAH = [
  ['1679546397515-b914d6601234', 'Kenya'],
  ['1745885909535-58c453688cb4', 'Kenya'],
  ['1599921777960-ac7c40d1bc60', 'Kenya'],
  ['1535940360221-641a69c43bac', 'Kenya'],
  ['1519439532776-1824a3e4a98c', 'Kenya'],
  ['1664270734194-256bbb732959', SAV],
  ['1763675848759-9cdf601bfbc4', SAV],
  ['1757777598981-2a589811168d', SAV],
  ...EA_EXTRA,
]

const AMBOSELI = [
  ['1592670130129-4388cdb9d76e', 'Amboseli'],
  ['1679546397515-b914d6601234', 'Kenya'],
  ['1745885909535-58c453688cb4', 'Kenya'],
  ['1599921777960-ac7c40d1bc60', 'Kenya'],
  ['1664270734194-256bbb732959', SAV],
  ['1757777598981-2a589811168d', SAV],
  ...EA_EXTRA,
]

const MARA = [
  ['1535940360221-641a69c43bac', 'Maasai Mara'],
  ['1599921777960-ac7c40d1bc60', 'Maasai Mara'],
  ['1745526180300-443ef46e6a73', 'Maasai Mara'],
  ['1745885909535-58c453688cb4', 'Kenya'],
  ['1763675848759-9cdf601bfbc4', 'the Serengeti'],
  ...EA_EXTRA,
]

const NAKURU = [
  ['1519439532776-1824a3e4a98c', 'Lake Nakuru'],
  ['1679546397515-b914d6601234', 'Kenya'],
  ['1599921777960-ac7c40d1bc60', 'Kenya'],
  ...EA_EXTRA,
]

const NAIROBI = [
  ['1683435299487-12296f884718', 'Nairobi National Park'],
  ['1634662101368-fa8021773862', 'Nairobi National Park'],
]

// Hotel, resort and pool photos (free Unsplash photos). Used for every hotel-type listing.
const HOTELS = [
  ['1758117638619-42ab7021183b', 'a resort in Mombasa, Kenya'],
  ['1706561611610-2ebe309993f2', 'a beach resort'],
  ['1768548752146-a3d21814fd80', 'a beach resort'],
  ['1757839939502-afa95e78dd60', 'a hotel by the sea'],
  ['1669980986101-a93853c9c5d9', 'a hotel with a pool'],
  ['1712524122793-1c6c63d8b4c8', 'a hotel with a pool'],
  ['1661057761275-6b24d4efc9c3', 'a resort by the coast'],
  ['1686471158569-96636b9fea17', 'a resort pool'],
  ['1678913355695-2f6c08243ce5', 'a hotel with a pool'],
]

// Words in a hotel's own name that show it is a hotel, resort, spa or lodge.
const HOTEL_WORDS = /hotel|resort|\bspa\b|villa|lodge|suites?\b|apartments?|beach house|\binn\b|palms|residence|retreat|boutique|guest ?house/i

// "match" is checked against the listing's location and title, top to bottom. The first match wins.
const AREAS = [
  { match: /amboseli/i, pool: AMBOSELI },
  { match: /maasai mara|masai mara|\bmara\b|narok/i, pool: MARA },
  { match: /nakuru/i, pool: NAKURU },
  { match: /samburu|buffalo springs|isiolo|tsavo|voi\b|taita|mount kenya|nanyuki|naro moru|aberdare|laikipia|naivasha|hell'?s gate|rift valley/i, pool: SAVANNAH },
  {
    match: /lamu|diani|mombasa|kwale|watamu|malindi|kilifi|bamburi|nyali|shanzu|mtwapa|galu|tiwi|coast|beach/i,
    pool: COAST,
  },
  { match: /nairobi/i, pool: NAIROBI },
]

// A well-mixed number from a text, so the same hotel always gets the same photo
// and similar hotel names still get different photos.
function hash(text) {
  let h = 2166136261
  for (const c of String(text || '')) {
    h ^= c.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  h ^= h >>> 15
  h = Math.imul(h, 2246822507)
  h ^= h >>> 13
  h = Math.imul(h, 3266489909)
  h ^= h >>> 16
  return h >>> 0
}

// Returns { img, label } for a listing, from its location and title.
export function areaPhotoFor(location, title) {
  // The hotel's own name is the part after " - " ("Diani Festive Package - Kaskazi Beach Resort").
  const key = String(title || location || '').split(' - ').pop()
  // Hotels, resorts, spas and lodges get a building or pool photo.
  if (HOTEL_WORDS.test(key)) {
    const [id, label] = HOTELS[hash(key) % HOTELS.length]
    return { img: url(id), label }
  }
  const area = AREAS.find((a) => a.match.test(`${location || ''} ${title || ''}`))
  const pool = area ? area.pool : SAVANNAH
  const [id, label] = pool[hash(key) % pool.length]
  return { img: url(id), label }
}
