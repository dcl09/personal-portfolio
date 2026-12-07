'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

export const projectIndexUrl = '/projects'

const origins = {
  selected: {
    pathname: '/',
    href: '/#projects',
    label: 'Back to selected work',
  },
  catalogue: {
    pathname: projectIndexUrl,
    href: projectIndexUrl,
    label: 'Back to projects',
  },
} as const

type Origin = keyof typeof origins
type Visit = {
  origin: Origin
  cardId: string
  scrollY: number
  steps: number
}
type ProjectEntry = { pathname: string; visit: Visit | undefined }

const ProjectBrowsing = createContext<{
  visit: Visit | undefined
  enter: (pathname: string, origin: Origin, cardId: string) => void
  continueVisit: (pathname: string) => void
  returnToOrigin: () => void
} | null>(null)

export function ProjectBrowsingProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, '') || '/'
  const [entry, setEntry] = useState<ProjectEntry>()
  const pending = useRef<ProjectEntry>(null)
  const returning = useRef<Visit>(null)
  const visit = entry?.pathname === pathname ? entry.visit : undefined

  useEffect(() => {
    function clearPendingNavigation() {
      pending.current = null
    }

    window.addEventListener('popstate', clearPendingNavigation)
    return () => window.removeEventListener('popstate', clearPendingNavigation)
  }, [])

  useLayoutEffect(() => {
    const navigation = pending.current
    pending.current = null

    if (navigation?.pathname === pathname) {
      // Attach the return point to this history entry so browser Back and Forward retain it
      history.replaceState(
        { ...history.state, portfolioProjectVisit: navigation.visit },
        '',
      )
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect -- Read the committed browser history entry before painting its return link
    setEntry({
      pathname,
      visit: pathname.startsWith(`${projectIndexUrl}/`)
        ? history.state?.portfolioProjectVisit
        : undefined,
    })

    const destination = returning.current
    returning.current = null
    if (!destination || origins[destination.origin].pathname !== pathname)
      return

    const frame = requestAnimationFrame(() => {
      document
        .getElementById(destination.cardId)
        ?.focus({ preventScroll: true })
      window.scrollTo({ top: destination.scrollY, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname])

  return (
    <ProjectBrowsing.Provider
      value={{
        visit,
        enter(pathname, origin, cardId) {
          pending.current = {
            pathname,
            visit: { origin, cardId, scrollY: window.scrollY, steps: 1 },
          }
        },
        continueVisit(pathname) {
          if (visit) {
            pending.current = {
              pathname,
              visit: { ...visit, steps: visit.steps + 1 },
            }
          }
        },
        returnToOrigin() {
          if (!visit) return
          returning.current = visit
          history.go(-visit.steps)
        },
      }}
    >
      {children}
    </ProjectBrowsing.Provider>
  )
}

export function useProjectBrowsing() {
  const browsing = useContext(ProjectBrowsing)
  const origin = browsing?.visit?.origin
  return { browsing, returnLink: origins[origin ?? 'catalogue'] }
}

export function ProjectCardLink({
  slug,
  origin,
  className,
  children,
}: {
  slug: string
  origin: Origin
  className: string
  children: ReactNode
}) {
  const browsing = useContext(ProjectBrowsing)
  const href = `${projectIndexUrl}/${slug}`
  const id = `project-${slug}`
  return (
    <Link
      id={id}
      href={href}
      className={className}
      onNavigate={() => browsing?.enter(href, origin, id)}
    >
      {children}
    </Link>
  )
}
