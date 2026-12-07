'use client'

import Link from 'next/link'
import TimelineBlock01 from '@/components/ui/timeline-01'
import { projects } from '@/lib/content'
import DraggablePolaroid from './DraggablePolaroid'
import { ProjectPreview } from './Portfolio'
import { ProjectCardLink, projectIndexUrl } from './ProjectBrowsing'
import PortfolioLabel from './PortfolioLabel'
import Icon from './PortfolioIcon'

function mountIntro(name: HTMLSpanElement | null) {
  if (!name) return
  const listeners = new AbortController()
  const options = { passive: true, signal: listeners.signal }
  const finish = () => {
    name.dataset.settled = 'true'
    listeners.abort()
  }
  if (
    !name.getAnimations().length ||
    window.scrollY ||
    location.hash ||
    document.activeElement !== document.body
  )
    finish()
  else {
    window.addEventListener('scroll', finish, options)
    window.addEventListener('wheel', finish, options)
    window.addEventListener('touchmove', finish, options)
    window.addEventListener('focusin', finish, options)
    window.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Tab') finish()
      },
      options,
    )
    name.addEventListener('animationend', finish, options)
  }
  return () => listeners.abort()
}

function Introduction() {
  return (
    <section className="e-hero" id="home" aria-labelledby="intro-title">
      <h1 id="intro-title">
        Hi!{' '}
        <span className="e-intro-name" ref={mountIntro}>
          I’m Daniel!
        </span>
      </h1>
      <DraggablePolaroid />
      <div className="e-intro-copy">
        <p className="e-intro-lead">
          I’m a final-year Informatics and Computing Engineering student at
          FEUP.
        </p>
        <p>
          I’m interested in full-stack development, with a focus on backend
          development and infrastructure.
        </p>
        <a className="e-primary" href="#experience">
          Explore my experience
          <Icon name="arrow" />
        </a>
      </div>
    </section>
  )
}

function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured).slice(0, 3)

  return (
    <section
      className="e-projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="e-projects-heading">
        <h2 id="projects-title">Selected work</h2>
        <Link className="e-project-text-link" href={projectIndexUrl}>
          All projects
        </Link>
      </div>
      <div className="e-project-grid">
        {featured.map((project, index) => (
          <article className="e-project" key={project.slug}>
            <ProjectCardLink
              className="e-project-link"
              slug={project.slug}
              origin="selected"
            >
              <ProjectPreview project={project} first={index === 0} featured />
              <div className="e-project-caption">
                <div className="e-project-card-title">
                  <h3>
                    <span>{project.name}</span>
                  </h3>
                  <PortfolioLabel>{project.category}</PortfolioLabel>
                  <Icon name="arrow" />
                </div>
                <p>{project.summary}</p>
              </div>
            </ProjectCardLink>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function PortfolioHome() {
  return (
    <>
      <Introduction />
      <FeaturedProjects />
      <TimelineBlock01 />
    </>
  )
}
