'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type MouseEvent, useEffect, useState } from 'react'
import { withBasePath } from '@/lib/base-path'
import type { Theme } from '@/lib/portfolio'
import Icon from './PortfolioIcon'

const destinations = {
  home: { label: 'Home', href: '/' },
  projects: { label: 'Projects', href: '/#projects' },
  experience: { label: 'Experience', href: '/#experience' },
  contact: { label: 'Contact', href: '/#contact' },
} as const

type Destination = keyof typeof destinations
const mainLinks: Destination[] = ['home', 'projects', 'experience']
const allLinks: Destination[] = [...mainLinks, 'contact']

function useNavigationPosition() {
  const pathname = usePathname()
  const [position, setPosition] = useState<{
    scrolled: boolean
    section: Destination
  }>({
    scrolled: false,
    section: 'home',
  })

  useEffect(() => {
    const onHome = pathname === '/'
    const sections = onHome
      ? allLinks.flatMap((id) => {
          const element = document.getElementById(id)
          return element ? [{ id, element }] : []
        })
      : []
    let frame = 0

    function update() {
      frame = 0
      const viewport = window.innerHeight
      const scrolled = window.scrollY > 100
      const readingLine = Math.min(
        viewport * 0.3,
        window.innerWidth <= 760 ? 165 : 145,
      )
      const remaining =
        document.documentElement.scrollHeight - viewport - window.scrollY
      const visible = sections.map(({ id, element }) => ({
        id,
        top: element.getBoundingClientRect().top,
      }))
      const section =
        onHome && scrolled && remaining <= 2
          ? 'contact'
          : (visible.findLast(
              ({ id, top }) => id !== 'home' && top <= readingLine,
            )?.id ?? 'home')
      setPosition((previous) =>
        previous.scrolled === scrolled && previous.section === section
          ? previous
          : { scrolled, section },
      )
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
    }
  }, [pathname])

  const current = pathname?.startsWith('/projects')
    ? 'projects'
    : pathname?.startsWith('/experience')
      ? 'experience'
      : position.section
  return { scrolled: position.scrolled, current }
}

function scrollToCurrentDestination(
  event: MouseEvent<HTMLAnchorElement>,
  id: Destination,
) {
  if (
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey ||
    window.location.pathname + window.location.hash !==
      withBasePath(destinations[id].href)
  )
    return

  const section = document.getElementById(id)
  if (id !== 'home' && !section) return

  event.preventDefault()
  if (id === 'home') window.scrollTo({ top: 0 })
  else section?.scrollIntoView()
}

function ThemeButton({
  theme,
  onClick,
}: {
  theme: Theme
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className="e-theme"
      onClick={onClick}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      <Icon name="sun" />
      <span className="e-moon" aria-hidden="true" />
    </button>
  )
}

function DestinationLink({
  id,
  current,
  className,
}: {
  id: Destination
  current: Destination
  className?: string
}) {
  const { label, href } = destinations[id]
  const location = id !== 'home'
  return (
    <Link
      href={href}
      prefetch={false}
      className={className}
      data-destination={id}
      aria-label={label}
      aria-current={
        current === id ? (location ? 'location' : 'page') : undefined
      }
      onClick={(event) => scrollToCurrentDestination(event, id)}
    >
      <span className="e-nav-link-label">{label}</span>
    </Link>
  )
}

export default function PortfolioNavigation({
  theme,
  toggleTheme,
}: {
  theme: Theme
  toggleTheme: () => void
}) {
  const { scrolled, current } = useNavigationPosition()
  return (
    <header className="e-nav-shell" data-scrolled={scrolled}>
      <div className="e-nav-bar">
        <ThemeButton theme={theme} onClick={toggleTheme} />
        <nav className="e-nav-links" aria-label="Portfolio navigation">
          {mainLinks.map((id) => (
            <DestinationLink key={id} id={id} current={current} />
          ))}
        </nav>
        <DestinationLink
          id="contact"
          current={current}
          className="e-nav-contact"
        />
      </div>
    </header>
  )
}
