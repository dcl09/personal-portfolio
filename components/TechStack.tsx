'use client'

import { useState, type ReactNode } from 'react'
import type { Technology } from '@/lib/content'

// The Gradle, Ansible and Python silhouettes are Devicons glyph outlines.
const technologyMarks: Record<Technology, ReactNode> = {
  PHP: (
    <>
      <ellipse cx="19" cy="12" rx="18" ry="10" fill="currentColor" />
      <path
        d="M6.5 17l2-9h3.4c4.3 0 3.3 6-.7 6H7.2M15.5 15l2-9m-.7 4h2.7c1.5 0 2 .8 1.7 2.2l-.6 2.8m2 2 2-9H28c4.3 0 3.3 6-.7 6h-3.9"
        fill="none"
        stroke="var(--e-bg)"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  JavaScript: (
    <>
      <rect x="8" y="1" width="22" height="22" rx="2" fill="currentColor" />
      <path
        d="M18.2 10.5v5.7c0 1.8-1.1 2.7-2.5 2.7-.8 0-1.5-.3-1.9-1m12-6.6c-1-1.4-3.6-1.1-3.6.7 0 2.3 4 1.6 4 4.2 0 2.4-3.2 3.4-4.7 1.5"
        fill="none"
        stroke="var(--e-bg)"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </>
  ),
  'Next.js': (
    <>
      <circle cx="19" cy="12" r="10" />
      <path d="M15 16V8l9 10m-2-10v5" />
    </>
  ),
  TypeScript: (
    <>
      <rect x="8" y="1" width="22" height="22" rx="2" />
      <path d="M12 10h6m-3 0v7m11-6.5c-1.8-1.4-4-.5-4 1 0 2 4 1.2 4 3.4 0 1.9-2.6 2.8-4.6 1.1" />
    </>
  ),
  SQLite: (
    <>
      <path
        d="M19 4h-7a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11l.8-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 22c2-2 3-5 4-9 1.5-6 5.2-10.6 10-12-1.2 2-1.1 3.7-2.7 6.5L23.4 9l2 .1c-1.5 2.9-3.2 4.8-6.1 6.4-1.2 3.3-2.4 5.1-4.3 6.5Z"
        fill="currentColor"
      />
    </>
  ),
  'React Native': (
    <>
      <ellipse cx="19" cy="12" rx="11" ry="4.3" />
      <ellipse cx="19" cy="12" rx="11" ry="4.3" transform="rotate(60 19 12)" />
      <ellipse cx="19" cy="12" rx="11" ry="4.3" transform="rotate(-60 19 12)" />
      <circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  Expo: <path d="m8 20 9.6-15.2a1.7 1.7 0 0 1 2.8 0L30 20m-17 0 6-8.4 6 8.4" />,
  Firebase: <path d="m9 18 3-15 6 9 4-8 5 14-8 5-10-5Zm0 0 9-6m1 11 8-5" />,
  Java: (
    <path d="M10 11h14v3a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5v-3Zm14 0h2a2.5 2.5 0 0 1 0 5h-2M8 22h23M16 8q-4-2 0-4m5 4q-4-2 0-5" />
  ),
  Lanterna: (
    <>
      <rect x="7" y="4" width="24" height="16" rx="2" />
      <path d="m12 9 3 3-3 3m7 0h6" />
    </>
  ),
  Gradle: (
    <path
      fill="currentColor"
      stroke="none"
      d="M25.92 4.11Q26.08 4.05 26.38 4.05Q27.81 4.05 28.81 5.08Q29.35 5.68 29.68 6.49Q30.00 7.30 29.97 8.46Q29.95 9.62 28.97 11.08Q28.00 12.54 26.03 14.00Q23.92 15.57 23.86 19.62Q23.86 19.95 23.54 19.95L22.05 19.95Q21.78 19.95 21.73 19.62Q21.62 18.81 21.00 18.27Q20.38 17.73 19.54 17.73Q18.68 17.73 18.05 18.27Q17.43 18.81 17.32 19.62Q17.27 19.95 17.00 19.95L15.51 19.95Q15.24 19.95 15.19 19.62Q15.08 18.81 14.43 18.27Q13.78 17.73 12.97 17.68Q12.16 17.73 11.51 18.27Q10.86 18.81 10.76 19.62Q10.70 19.95 10.43 19.95L8.92 19.95Q8.65 19.95 8.59 19.68Q8.00 16.49 8.92 13.95Q9.84 11.41 11.89 9.95L13.22 12.22Q13.76 13.14 14.78 13.14L14.78 13.14Q15.27 13.14 15.65 12.92L16.27 12.54L16.30 12.54Q17.43 11.84 18.38 11.03Q18.49 10.92 18.49 10.76Q18.49 10.59 18.35 10.49Q18.27 10.43 18.14 10.43Q17.97 10.43 17.89 10.49Q16.81 11.41 15.92 12.00L15.30 12.32L15.32 12.32L15.30 12.32Q15.03 12.49 14.76 12.49Q14.11 12.49 13.78 11.95L12.38 9.46Q12.22 9.14 12.22 8.92Q12.22 8.22 12.86 7.89Q14.54 7.14 16.11 6.89Q17.68 6.65 18.92 6.86Q20.11 7.08 21.19 7.51Q22.27 7.95 23.19 8.43Q24.05 8.92 24.81 9.19Q25.57 9.51 26.24 9.46Q26.92 9.41 27.46 8.86Q28.05 8.27 28.05 7.51Q28.05 6.70 27.46 6.11Q26.86 5.51 26.08 5.51L26.05 5.51Q25.43 5.51 24.89 5.95Q24.84 6.00 24.70 6.00Q24.54 6.00 24.46 5.89L24.05 5.46Q23.95 5.35 23.95 5.24Q23.95 5.08 24.05 4.97Q24.89 4.27 25.92 4.11ZM22.68 10.11Q22.16 10.22 22.16 10.76L23.22 11.30Q23.49 11.08 23.49 10.76Q23.51 10.54 23.30 10.32Q23.08 10.11 22.81 10.11L22.76 10.11Q22.70 10.11 22.68 10.11Z"
    />
  ),
  Flutter: (
    <path
      d="M9 12 19 2h9L13.5 16.5 9 12Zm7 6 5-5h7l-5 5 5 5h-7l-5-5Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  Dart: <path d="M7 10 16 2h9l6 7v12H18L7 10Zm0 0h12l12 11M16 2l3 8 6-8" />,
  Kubernetes: (
    <>
      <path d="m19 2 9 4 2.5 9.5-6 6.5h-11l-6-6.5L10 6l9-4Z" />
      <circle cx="19" cy="12" r="5.4" />
      <path d="M19 4.5v15m-7.5-7.5h15m-13-5.5 11 11m0-11-11 11" />
    </>
  ),
  Ansible: (
    <path
      fill="currentColor"
      stroke="none"
      d="M19.00 1.03Q23.54 1.00 26.77 4.23Q30.00 7.46 29.97 12.00Q30.00 16.54 26.77 19.77Q23.54 23.00 19.00 23.00Q14.46 23.00 11.23 19.77Q8.00 16.54 8.00 12.00Q8.00 7.46 11.23 4.23Q14.46 1.00 19.00 1.03ZM23.48 17.47Q23.82 17.47 24.05 17.24Q24.27 17.02 24.27 16.68Q24.27 16.48 24.22 16.37L19.85 5.85Q19.68 5.39 19.17 5.39Q18.63 5.39 18.46 5.85L13.67 17.39L15.31 17.39L17.21 12.62L22.88 17.22Q23.22 17.47 23.48 17.47ZM19.17 7.75L22.01 14.75L17.72 11.38L19.17 7.75Z"
    />
  ),
  Python: (
    <path
      fill="currentColor"
      stroke="none"
      d="M16.24 11.48Q14.94 11.48 13.97 12.44Q13.01 13.40 12.98 14.65L12.98 16.97L11.23 16.97Q9.10 16.97 8.48 14.36Q8.11 12.78 8.11 11.70Q8.11 10.63 8.48 9.13Q8.79 7.88 9.67 7.20Q10.55 6.52 11.71 6.52L18.84 6.52L18.84 5.81L13.69 5.81L13.69 3.89Q13.69 2.67 14.20 2.08Q14.71 1.48 16.27 1.20Q17.29 1.00 18.70 1.00Q20.18 1.00 21.39 1.20Q22.47 1.40 23.20 2.13Q23.94 2.87 23.97 3.89L23.97 8.81Q23.94 9.89 23.20 10.68Q22.47 11.48 21.39 11.48L16.24 11.48ZM15.22 4.26Q15.50 4.54 15.90 4.54Q16.30 4.54 16.58 4.26Q16.86 3.97 16.89 3.58Q16.86 3.15 16.58 2.87Q16.30 2.59 15.90 2.59Q15.50 2.59 15.22 2.87Q14.94 3.15 14.94 3.58Q14.94 3.97 15.22 4.26ZM29.15 9.13Q29.89 12.13 29.15 14.36Q28.75 15.72 28.19 16.35Q27.62 16.97 26.57 16.97L18.84 16.97L18.84 17.68L23.97 17.68L23.97 19.63Q23.97 21.53 21.39 22.26Q18.82 23.00 16.27 22.26Q13.69 21.50 13.69 19.63L13.69 14.70Q13.69 13.63 14.43 12.84Q15.16 12.04 16.24 12.01L21.39 12.01Q22.69 12.01 23.69 11.08Q24.68 10.15 24.68 8.81L24.68 6.52L26.57 6.52Q28.50 6.52 29.15 9.13ZM21.73 18.98Q21.34 19.01 21.05 19.29Q20.77 19.57 20.74 19.97Q20.77 20.37 21.05 20.65Q21.34 20.93 21.73 20.96Q22.13 20.93 22.41 20.65Q22.69 20.37 22.69 19.97Q22.69 19.57 22.41 19.29Q22.13 19.01 21.73 18.98Z"
    />
  ),
  FastAPI: (
    <>
      <circle cx="19" cy="12" r="10" />
      <path
        d="m21 4-7 9h5l-2 7 7-10h-5l2-6Z"
        fill="currentColor"
        stroke="none"
      />
    </>
  ),
  Docker: (
    <>
      <path d="M5 13h23c2 0 3-1 4-3 2 3 0 5-2 6-2 4-6 6-12 6H12c-4 0-7-4-7-9Zm3 0V9h4v4m0 0V9h4v4m0 0V9h4v4m0 0V9h4v4m-8-4V5h4v4m0 0V5h4v4m-4-4V1h4v4" />
    </>
  ),
  Prometheus: (
    <>
      <path d="M12 16c0-3 3-4 2-8 3 1 4 3 5 5 1-3 3-5 3-9 4 3 6 7 4 12H12Zm-2 3h18m-14 3h10" />
    </>
  ),
  Grafana: (
    <path d="M14 20c-5-3-6-10-1-14 5-5 13-3 15 3 2 5-2 10-7 9-4-1-5-5-2-7 2-2 5 0 4 2M11 8 7 5m9-2-1-2m10 3 3-2m0 8 4 1" />
  ),
}

function StackMark({ technology }: { technology: Technology }) {
  const [dismissed, setDismissed] = useState(false)

  return (
    <li>
      <span
        className="e-tech-mark"
        role="img"
        aria-label={technology}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setDismissed(true)
        }}
        onFocus={() => setDismissed(false)}
        onClick={(event) => {
          setDismissed(false)
          event.currentTarget.focus()
        }}
        onBlur={() => setDismissed(false)}
        onPointerLeave={() => setDismissed(false)}
      >
        <svg
          viewBox="0 0 38 24"
          width="38"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {technologyMarks[technology]}
        </svg>
        {!dismissed && (
          <span className="e-tech-tooltip" aria-hidden="true">
            {technology}
          </span>
        )}
      </span>
    </li>
  )
}

export default function TechStack({ stack }: { stack: readonly Technology[] }) {
  return (
    <ul className="e-tech-stack" role="list" aria-label="Technology stack">
      {stack.map((technology) => (
        <StackMark key={technology} technology={technology} />
      ))}
    </ul>
  )
}
