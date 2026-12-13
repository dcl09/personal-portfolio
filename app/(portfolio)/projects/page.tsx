import type { Metadata } from 'next'
import { ProjectIndex } from '@/components/Portfolio'
import { siteUrl } from '@/lib/site-url'

export const metadata: Metadata = {
  title: 'Projects',
  alternates: { canonical: siteUrl('/projects/') },
}

export default function ProjectsPage() {
  return <ProjectIndex />
}
