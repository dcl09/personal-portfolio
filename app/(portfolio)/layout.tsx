import type { ReactNode } from 'react'
import Portfolio from '@/components/Portfolio'

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return <Portfolio>{children}</Portfolio>
}
