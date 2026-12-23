// Keeps every Oyugis Dating page out of Google, so dating stays separate
// from the safari and transport pages that bring visitors to OSARE.
export const metadata = {
  robots: { index: false, follow: false },
}

export default function OyugisDatingLayout({ children }) {
  return children
}
