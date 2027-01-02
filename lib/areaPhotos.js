// Area photos for hotel packages that come with a flyer instead of a photo.
// Every photo below is already used on a live OSARE guide page.
// To use a better picture for a place, change its address here. Nothing else needs to change.
// "match" is checked against the listing's location and title, top to bottom. The first match wins.

const P = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=1600&auto=format&fit=crop`

const AREA_PHOTOS = [
  { match: /amboseli/i, label: 'Amboseli', img: P('1592670130129-4388cdb9d76e') },
  { match: /maasai mara|masai mara|\bmara\b|narok/i, label: 'Maasai Mara', img: P('1745526180300-443ef46e6a73') },
  { match: /nakuru/i, label: 'Lake Nakuru', img: P('1519439532776-1824a3e4a98c') },
  { match: /samburu|buffalo springs|isiolo/i, label: 'Samburu', img: P('1679546397515-b914d6601234') },
  { match: /tsavo|voi\b|taita/i, label: 'Tsavo', img: P('1679546397515-b914d6601234') },
  { match: /mount kenya|nanyuki|naro moru|aberdare|laikipia/i, label: 'central Kenya', img: P('1679546397515-b914d6601234') },
  { match: /naivasha|hell'?s gate|rift valley/i, label: 'the Rift Valley', img: P('1679546397515-b914d6601234') },
  { match: /lamu/i, label: 'the Indian Ocean coast', img: P('1760970962933-59e374b70cdc') },
  {
    match: /diani|mombasa|kwale|watamu|malindi|kilifi|bamburi|nyali|shanzu|mtwapa|galu|tiwi|coast|beach/i,
    label: 'the Indian Ocean coast',
    img: P('1688905185748-d0672e4a4270'),
  },
  { match: /nairobi/i, label: 'Nairobi', img: P('1683435299487-12296f884718') },
]

const DEFAULT_PHOTO = { label: 'Kenya', img: P('1679546397515-b914d6601234') }

// Returns { img, label } for a listing, from its location and title.
export function areaPhotoFor(location, title) {
  const text = `${location || ''} ${title || ''}`
  const hit = AREA_PHOTOS.find((a) => a.match.test(text))
  return hit ? { img: hit.img, label: hit.label } : DEFAULT_PHOTO
}
