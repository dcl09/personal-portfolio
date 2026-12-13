import { notFound } from 'next/navigation'
import { CaseStudy } from '@/components/Portfolio'
import { projects } from '@/lib/content'
import { siteUrl } from '@/lib/site-url'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject(params: PageProps<'/projects/[slug]'>['params']) {
  const { slug } = await params
  const project = projects.find((project) => project.slug === slug)

  if (!project) notFound()

  return project
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>) {
  const project = await getProject(params)
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: siteUrl(`/projects/${project.slug}/`) },
  }
}

export default async function ProjectPage({
  params,
}: PageProps<'/projects/[slug]'>) {
  const project = await getProject(params)
  return <CaseStudy project={project} />
}
