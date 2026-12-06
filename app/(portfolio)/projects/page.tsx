import type { Metadata } from 'next'
import { ProjectIndex } from '@/components/Portfolio'

export const metadata: Metadata = {
  title: 'Projects',
}

export default function ProjectsPage() {
  return <ProjectIndex />
}
