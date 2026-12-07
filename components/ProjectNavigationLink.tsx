'use client'

import Link from 'next/link'
import { useProjectBrowsing } from './ProjectBrowsing'

type NavigationProps = {
  href: string
  label: string
} & (
  | { direction: 'back'; projectReturn?: boolean }
  | { direction: 'previous'; projectName: string }
  | { direction: 'next'; projectName: string }
)

export default function ProjectNavigationLink(props: NavigationProps) {
  const { direction } = props
  const { browsing, returnLink } = useProjectBrowsing()
  const projectReturn = direction === 'back' && props.projectReturn
  const href = projectReturn ? returnLink.href : props.href
  const label = projectReturn ? returnLink.label : props.label
  const directionClass =
    direction === 'next' ? 'e-next-project' : `e-navigation-${direction}`

  return (
    <Link
      className={`e-navigation-link ${directionClass}`}
      href={href}
      prefetch={href.startsWith('/#') ? false : undefined}
      onNavigate={(event) => {
        if (projectReturn && browsing?.visit) {
          event.preventDefault()
          browsing.returnToOrigin()
        } else if (direction !== 'back') {
          browsing?.continueVisit(href)
        }
      }}
    >
      <span>{label}</span>
      {direction !== 'back' && <strong>{props.projectName}</strong>}
      <svg
        data-arrow={direction === 'next' ? 'right' : 'left'}
        className="e-icon"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          d={
            direction === 'next'
              ? 'M5 12h14m-7-7 7 7-7 7'
              : 'M19 12H5m7-7-7 7 7 7'
          }
        />
      </svg>
    </Link>
  )
}
