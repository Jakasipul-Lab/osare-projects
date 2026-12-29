'use client'
import { usePathname } from 'next/navigation'
import SiteHeader from './SiteHeader'
import SiteFooter, { QuickLaunch } from './SiteFooter'

export default function SiteChrome({ children }) {
  const pathname = usePathname()
  // The homepage has its own header and footer, so it only gets the quick launch buttons.
  if (pathname === '/') {
    return (
      <>
        {children}
        <QuickLaunch />
      </>
    )
  }
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  )
}
