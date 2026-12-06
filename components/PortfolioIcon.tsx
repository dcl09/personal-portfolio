import type { ReactNode } from 'react'

export default function Icon({
  name,
  className = '',
}: {
  name: 'arrow' | 'sun' | 'github' | 'linkedin' | 'email' | 'download'
  className?: string
}) {
  const paths: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14M12 5l7 7-7 7" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 10v7m5 0v-7m0 3c0-4 5-4 5 0v4" />
        <path d="M7 7h.01" />
      </>
    ),
    github: (
      <>
        <path d="M9 20c-5 1-5-3-7-3m15 5v-4c0-1-.3-2-1-2 4-.5 6-2 6-6 0-2-.7-3-2-4 0-1 0-2-.5-3-2 0-3 1-4 1a14 14 0 0 0-7 0C7.5 3.5 6 3 4.5 3 4 4 4 5 4 6c-1 1-2 2-2 4 0 4 2 5.5 6 6-.7.5-1 1-1 2v4" />
      </>
    ),
  }
  return (
    <svg
      className={`e-icon ${className}`}
      data-arrow={name === 'arrow' ? 'right' : undefined}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
