'use client'

import { Children, useEffect, useRef, useState } from 'react'
import Link from 'next/link'

// Two sliders for the whole site.
//
// 1) HeroSlider: big banner photos that change by themselves. Text and buttons go inside and stay still.
//    <HeroSlider slides={[{ src, alt, caption, href }]}> ...headline... </HeroSlider>
//
// 2) SwipeStrip: a row that people slide with a finger, or with the arrows on a computer.
//    <SwipeStrip label="Rwanda photos"> <Card /> <Card /> </SwipeStrip>

const SECONDS_PER_PHOTO = 5

export function HeroSlider({ slides, children, className = 'min-h-[85vh]' }) {
  const [current, setCurrent] = useState(0)
  const [loadRest, setLoadRest] = useState(false)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const total = slides.length

  // Only the first photo loads with the page. The others follow shortly after, so phones stay fast.
  useEffect(() => {
    const t = setTimeout(() => setLoadRest(true), 1500)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true)
    return () => clearTimeout(t)
  }, [])

  // The timer starts again after every change, so a photo picked by hand also stays the full time.
  useEffect(() => {
    if (paused || !loadRest || total < 2) return
    const t = setTimeout(() => setCurrent((c) => (c + 1) % total), SECONDS_PER_PHOTO * 1000)
    return () => clearTimeout(t)
  }, [current, paused, loadRest, total])

  const show = (i) => {
    setLoadRest(true)
    setCurrent((i + total) % total)
  }

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const moved = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(moved) < 50) return
    setPaused(true)
    show(current + (moved < 0 ? 1 : -1))
  }

  const active = slides[current]

  return (
    <section
      className={`relative isolate flex flex-col justify-end overflow-hidden bg-green-950 text-white ${className}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((s, i) =>
        i === 0 || loadRest ? (
          <img
            key={s.src}
            src={s.src}
            alt={i === current ? s.alt : ''}
            aria-hidden={i !== current}
            fetchPriority={i === 0 ? 'high' : 'low'}
            className={`absolute inset-0 -z-10 h-full w-full object-cover saturate-[1.2] transition-opacity duration-1000 ${
              i === current ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : null
      )}
      {/* Colour layer: safari green behind the text only, so the photo keeps its own colours. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#064e3b]/95 via-[#064e3b]/65 to-transparent sm:via-[#064e3b]/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#064e3b]/60 via-[#064e3b]/10 to-transparent" />

      <div className="[text-shadow:0_2px_10px_rgba(2,44,34,0.85)] [&_a]:[text-shadow:none]">{children}</div>

      {total > 1 ? (
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 pb-6">
          <div className="flex items-center">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show photo ${i + 1} of ${total}`}
                aria-current={i === current}
                onClick={() => {
                  setPaused(true)
                  show(i)
                }}
                className="flex h-8 items-center px-1"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    i === current ? 'w-8 bg-amber-400' : 'w-2 bg-white/60 hover:bg-white'
                  }`}
                />
              </button>
            ))}
            <button
              type="button"
              aria-label={paused ? 'Start the photo slider' : 'Stop the photo slider'}
              onClick={() => setPaused((p) => !p)}
              className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-xs hover:bg-black/60"
            >
              {paused ? '▶' : '❚❚'}
            </button>
          </div>

          {active.caption && active.href ? (
            <Link href={active.href} className="text-sm font-semibold text-white hover:text-amber-300">
              📍 {active.caption} →
            </Link>
          ) : active.caption ? (
            <p className="text-sm font-semibold">📍 {active.caption}</p>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

export function SwipeStrip({ children, label }) {
  const row = useRef(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)
  const items = Children.toArray(children)

  const update = () => {
    const el = row.current
    if (!el) return
    setCanLeft(el.scrollLeft > 8)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [items.length])

  const slide = (direction) => {
    const el = row.current
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  const arrow =
    'absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-2xl leading-none text-green-950 shadow-lg hover:bg-amber-100 md:flex'

  return (
    <div className="relative" role="group" aria-label={label}>
      {canLeft ? (
        <button type="button" aria-label="Slide left" onClick={() => slide(-1)} className={`${arrow} -left-4`}>
          ‹
        </button>
      ) : null}

      <div
        ref={row}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, i) => (
          <div key={child.key || i} className="flex w-[78%] flex-none snap-start sm:w-[45%] lg:w-[31%]">
            {child}
          </div>
        ))}
      </div>

      {canRight ? (
        <button type="button" aria-label="Slide right" onClick={() => slide(1)} className={`${arrow} -right-4`}>
          ›
        </button>
      ) : null}
    </div>
  )
}
