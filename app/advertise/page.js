import { permanentRedirect } from 'next/navigation'

// This page has a new name. Old links to /advertise go to the new page by themselves.
export default function AdvertisePage() {
  permanentRedirect('/travel-offers')
}
