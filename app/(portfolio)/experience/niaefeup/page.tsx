import type { Metadata } from 'next'
import ProjectNavigationLink from '@/components/ProjectNavigationLink'
import TechStack from '@/components/TechStack'
import { niaefeup } from '@/lib/content'
import { siteUrl } from '@/lib/site-url'

export const metadata: Metadata = {
  title: 'NIAEFEUP projects',
  description: niaefeup.summary,
  alternates: { canonical: siteUrl(`${niaefeup.link.href}/`) },
}

export default function NiaefeupPage() {
  return (
    <article className="e-case e-internship e-niaefeup" id="home">
      <ProjectNavigationLink
        direction="back"
        href="/#experience"
        label="Back to experience"
      />
      <h1>{niaefeup.title}</h1>
      <p className="e-internship-lead">{niaefeup.summary}</p>
      <div className="e-niaefeup-projects">
        <section>
          <h2>uni</h2>
          <TechStack stack={['Flutter', 'Dart']} />
          <p>
            uni is a cross-platform mobile application created by{' '}
            <a href="https://niaefeup.pt/">NIAEFEUP</a> to help students at the
            University of Porto discover and manage academic information in one
            place. The app aggregates data from the college platform and other
            services to provide timely information such as schedules, exams,
            grades and useful campus resources.
          </p>
          <a
            className="e-action"
            href="https://github.com/NIAEFEUP/uni"
            aria-label="View uni on GitHub"
          >
            View on GitHub{' '}
            <span data-arrow="diagonal" aria-hidden="true">
              ↗
            </span>
          </a>
        </section>
        <section>
          <h2>Niployments</h2>
          <TechStack stack={['Kubernetes', 'Ansible']} />
          <p>
            Infrastructure-as-code for NIAEFEUP’s Kubernetes cluster. Configures
            bare-metal nodes, manages networking and deploys services.
          </p>
          <a
            className="e-action"
            href="https://github.com/NIAEFEUP/niployments"
            aria-label="View Niployments on GitHub"
          >
            View on GitHub{' '}
            <span data-arrow="diagonal" aria-hidden="true">
              ↗
            </span>
          </a>
        </section>
      </div>
    </article>
  )
}
