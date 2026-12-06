import type { ReactNode } from 'react'

export default function PortfolioLabel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span className={className ? `e-label ${className}` : 'e-label'}>
      {children}
    </span>
  )
}
