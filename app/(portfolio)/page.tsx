import type { Metadata } from 'next'
import PortfolioHome from '@/components/PortfolioHome'
import { siteUrl } from '@/lib/site-url'

export const metadata: Metadata = {
  alternates: { canonical: siteUrl('/') },
}

export default function PortfolioPage() {
  return <PortfolioHome />
}
