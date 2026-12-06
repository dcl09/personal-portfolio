'use client'

import { ReactNode, useEffect, useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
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
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start center', 'end center'],
  })
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })
  const dotTop = useTransform(progress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    if (reduced || !('IntersectionObserver' in window)) return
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
  }, [reduced])
  return (
    <div ref={container} className="experience-story">
      <div className="experience-story-track" aria-hidden="true">
        <motion.div
          className="experience-story-progress"
          style={{ scaleY: reduced ? 1 : progress, originY: 0 }}
        />
        {!reduced && (
          <motion.div
            className="experience-story-dot"
            style={{ top: dotTop }}
          />
        )}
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
