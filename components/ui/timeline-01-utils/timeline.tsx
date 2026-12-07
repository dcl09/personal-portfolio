'use client'

import { ReactNode, useEffect, useRef } from 'react'
import './timeline.css'

interface TimelineItemProps {
  title: string
  description: ReactNode
  date: string
  content: ReactNode
  alignSummaryWithTitle?: boolean
}

export default function Timeline({ items }: { items: TimelineItemProps[] }) {
  const container = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = container.current!
    const track = root.querySelector<HTMLElement>('.experience-story-track')!
    const headings = [...root.querySelectorAll('h3')]
    const markers = [
      ...track.querySelectorAll<HTMLElement>('.experience-story-stop'),
    ]
    let stops: number[] = []
    let trackHeight = 1
    let active = -1
    let previousScroll = window.scrollY
    let frame = 0

    function select(index: number, travel: boolean) {
      active = index
      const offset = stops[index] ?? 0
      track.dataset.travel = String(travel)
      track.style.setProperty('--timeline-offset', `${offset}px`)
      track.style.setProperty(
        '--timeline-progress',
        String(offset / trackHeight),
      )
      markers.forEach((marker, stop) => {
        marker.dataset.active = String(stop === index)
      })
    }

    function readScroll(instant = false) {
      const readingLine =
        window.innerHeight * 0.52 - track.getBoundingClientRect().top
      const next =
        readingLine < 0
          ? -1
          : Math.max(
              0,
              stops.findLastIndex((stop) => stop <= readingLine),
            )
      const skipped = Math.abs(next - active) > 1
      const jumped =
        Math.abs(window.scrollY - previousScroll) > window.innerHeight * 0.55
      if (next !== active || instant)
        select(next, !instant && !skipped && !jumped)
      previousScroll = window.scrollY
    }

    function measure() {
      const bounds = track.getBoundingClientRect()
      trackHeight = bounds.height || 1
      stops = headings.map((heading, index) => {
        const box = heading.getBoundingClientRect()
        const offset = box.top + box.height / 2 - bounds.top
        markers[index].style.top = `${offset}px`
        return offset
      })
      track.dataset.ready = 'true'
      readScroll(true)
    }

    function scheduleRead() {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        readScroll()
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    for (const element of [
      root,
      ...headings,
      ...root.querySelectorAll('article'),
    ])
      observer.observe(element)
    window.addEventListener('scroll', scheduleRead, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleRead)
      window.removeEventListener('resize', measure)
    }
  }, [items])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const root = container.current!
    const entries = root.querySelectorAll<HTMLElement>(
      '.experience-story-entry',
    )
    const observer = new IntersectionObserver((changes) => {
      for (const change of changes) {
        if (!change.isIntersecting) continue
        const entry = change.target.closest<HTMLElement>(
          '.experience-story-entry',
        )!
        observer.unobserve(change.target)
        // A jump into the reading area should land on settled text
        if (
          reduced.matches ||
          change.boundingClientRect.top < window.innerHeight - 24 ||
          entry.matches(':focus-within')
        )
          continue
        entry.dataset.reveal = 'true'
      }
    })

    function settle() {
      entries.forEach((entry) => {
        delete entry.dataset.reveal
        const group = entry.querySelector(
          '.experience-story-role, .experience-story-notes',
        )
        if (group && group.getBoundingClientRect().top < window.innerHeight)
          observer.unobserve(group)
      })
    }

    entries.forEach((entry) => {
      const group = entry.querySelector(
        '.experience-story-role, .experience-story-notes',
      )
      if (group) observer.observe(group)
    })
    root.addEventListener('focusin', settle)
    window.addEventListener('hashchange', settle)
    return () => {
      observer.disconnect()
      root.removeEventListener('focusin', settle)
      window.removeEventListener('hashchange', settle)
      entries.forEach((entry) => {
        delete entry.dataset.reveal
      })
    }
  }, [items])
  return (
    <div ref={container} className="experience-story">
      <div className="experience-story-track" aria-hidden="true">
        <div className="experience-story-progress" />
        <div className="experience-story-dot" />
        {items.map((item) => (
          <span className="experience-story-stop" key={item.title} />
        ))}
      </div>
      {items.map((item, index) => (
        <article
          className={`experience-story-entry${index % 2 ? ' experience-story-reverse' : ''}${item.alignSummaryWithTitle ? ' experience-story-title-aligned' : ''}`}
          key={item.title}
        >
          <div className="experience-story-copy">
            <p className="experience-story-date">{item.date}</p>
            <h3>{item.title}</h3>
            {item.description}
          </div>
          <div className="experience-story-content">{item.content}</div>
        </article>
      ))}
    </div>
  )
}
