'use client'
import { useEffect } from 'react'

// Loads Microsoft Clarity (anonymous usage analytics) only after the visitor has accepted cookies.
export default function ClarityTracker() {
  useEffect(() => {
    try {
      if (localStorage.getItem('osare_cookie_consent') !== 'accepted') return
    } catch (e) {
      return
    }
    if (window.clarity) return
    ;(function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) }
      t = l.createElement(r)
      t.async = 1
      t.src = 'https://www.clarity.ms/tag/' + i
      y = l.getElementsByTagName(r)[0]
      y.parentNode.insertBefore(t, y)
    })(window, document, 'clarity', 'script', '102s3p0jonp')
  }, [])

  return null
}
