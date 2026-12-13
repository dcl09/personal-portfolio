import type { Metadata } from 'next'
import ProjectNavigationLink from '@/components/ProjectNavigationLink'
import TechStack from '@/components/TechStack'
import { robotair } from '@/lib/content'
import { siteUrl } from '@/lib/site-url'

export const metadata: Metadata = {
  title: 'Robotair internship',
  description: robotair.summary,
  alternates: { canonical: siteUrl(`${robotair.link.href}/`) },
}

const work = [
  {
    title: 'API load testing',
    description:
      'I built the first version of the simulator to generate load with virtual agents that interacted with the platform through its API. The tests helped identify and fix infrastructure bottlenecks.',
  },
  {
    title: 'Testing with containerized agents',
    description:
      'In the second version, I ran full agents in Docker containers. The tool used Docker Compose configurations to run tests against local or remote deployments.',
  },
  {
    title: 'Performance analysis',
    description:
      'I collected agent performance metrics with Prometheus and analysed them in Grafana to investigate where the platform slowed down as the number of agents grew.',
  },
  {
    title: 'Fault injection',
    description:
      'I built a Python and FastAPI proxy that applies JSON rules to simulate failures on both sides of an API call. It can introduce delays or errors as requests travel from the web app to the API, and alter responses on their way back. These tests exposed crashes and errors in the web app.',
  },
]

export default function RobotairPage() {
  return (
    <article className="e-case e-internship" id="home">
      <ProjectNavigationLink
        direction="back"
        href="/#experience"
        label="Back to experience"
      />
      <h1>Robotair</h1>
      <div className="e-internship-meta">
        <p>INESC TEC</p>
        <p>{robotair.role}</p>
        <p>{robotair.dates}</p>
      </div>
      <TechStack
        stack={['Python', 'FastAPI', 'Docker', 'Prometheus', 'Grafana']}
      />
      <p className="e-internship-lead">{robotair.summary}</p>
      <div className="e-internship-work">
        {work.map(({ title, description }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
          </section>
        ))}
      </div>
    </article>
  )
}
