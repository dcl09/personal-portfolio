'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import TimelineBlock01 from '@/components/ui/timeline-01'
import DraggablePolaroid from './DraggablePolaroid'
import FooterWordmark from './FooterWordmark'
import PortfolioLabel from './PortfolioLabel'
import TechStack from './TechStack'
import Icon from './PortfolioIcon'
import PortfolioNavigation from './PortfolioNavigation'
import ProjectNavigationLink from './ProjectNavigationLink'
import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react'
import { withBasePath } from '@/lib/base-path'
import { Project, ProjectClip, Screenshot, projects } from '@/lib/content'
import { contact, defaultTheme, themeColors, type Theme } from '@/lib/portfolio'
import './portfolio.css'

const projectIndexUrl = '/projects'
const themeKey = 'daniel-portfolio-theme'

function useTheme() {
  const [theme, setTheme] = useState<Theme>(defaultTheme)

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(themeKey)
      if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme)
    } catch {
      // The toggle still works when browser storage is unavailable
    }
  }, [])

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)
    try {
      localStorage.setItem(themeKey, nextTheme)
    } catch {
      // Keep the active theme for this visit
    }
  }

  return { theme, toggleTheme }
}

function mountIntro(name: HTMLSpanElement | null) {
  if (!name) return
  const listeners = new AbortController()
  const options = { passive: true, signal: listeners.signal }
  const finish = () => {
    name.dataset.settled = 'true'
    listeners.abort()
  }
  if (!name.getAnimations().length || window.scrollY || location.hash || document.activeElement !== document.body) finish()
  else {
    window.addEventListener('scroll', finish, options)
    window.addEventListener('wheel', finish, options)
    window.addEventListener('touchmove', finish, options)
    window.addEventListener('focusin', finish, options)
    window.addEventListener('keydown', event => { if (event.key === 'Tab') finish() }, options)
    name.addEventListener('animationend', finish, options)
  }
  return () => listeners.abort()
}

function Introduction() {
  return <section className="e-hero" id="home" aria-labelledby="intro-title">
    <h1 id="intro-title">Hi! <span className="e-intro-name" ref={mountIntro}>I’m Daniel!</span></h1>
    <DraggablePolaroid/>
    <div className="e-intro-copy">
      <p className="e-intro-lead">I’m a final-year Informatics and Computing Engineering student at FEUP.</p>
      <p>I’m interested in full-stack development, with a focus on backend development and infrastructure.</p>
      <a className="e-primary" href="#experience">Explore my experience<Icon name="arrow"/></a>
    </div>
  </section>
}

function ScreenshotImage({ screenshot, alt }: { screenshot: Screenshot; alt: string }) {
  return <Image src={withBasePath(screenshot.src)} alt={alt} width={screenshot.width} height={screenshot.height} unoptimized/>
}

function LoopingClip({ clip }: { clip: ProjectClip }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    if (!reducedMotion.matches) void video.play().catch(() => undefined)
    const pauseOnReducedMotion = () => {
      if (reducedMotion.matches) video.pause()
    }
    reducedMotion.addEventListener('change', pauseOnReducedMotion)
    return () => reducedMotion.removeEventListener('change', pauseOnReducedMotion)
  }, [])

  return <video ref={videoRef} src={withBasePath(clip.src)} poster={withBasePath(clip.poster)} width={clip.width} height={clip.height}
    aria-label={clip.caption} muted loop playsInline controls preload="none"/>
}

function ProjectPreview({ project }: { project: Project }) {
  return <div className={`e-project-preview e-project-preview-${project.preview}`}>
    <div className="e-project-frame">
      <ScreenshotImage screenshot={project.cover ?? project.screenshots[0]} alt=""/>
    </div>
  </div>
}

function MoreProjectsLink() {
  if (!contact.github) return null

  return <a className="e-project-text-link e-project-external-link" href={contact.github}>
    More projects on GitHub<Icon name="arrow"/>
  </a>
}

export function ProjectIndex() {
  return <section className="e-case e-project-index" id="home" aria-labelledby="projects-title">
    <ProjectNavigationLink direction="back" href="/#projects" label="Back to home"/>
    <h1 id="projects-title">Projects</h1>
    <div className="e-project-editorial">
      {projects.map(project => (
        <article key={project.slug} className="e-project-row">
          <div className="e-project-row-copy">
            <div className="e-project-row-title">
              <h2>{project.name}</h2>
              <PortfolioLabel>{project.category}</PortfolioLabel>
            </div>
            <p>{project.summary}</p>
            <Link className="e-project-text-link" href={`${projectIndexUrl}/${project.slug}`} aria-label={`View ${project.name} project`}>
              View project<Icon name="arrow"/>
            </Link>
          </div>
          <ProjectPreview project={project}/>
        </article>
      ))}
    </div>
    <MoreProjectsLink/>
  </section>
}

function FeaturedProjects() {
  const featured = projects.filter(project => project.featured).slice(0, 3)

  return <section className="e-projects" id="projects" aria-labelledby="projects-title">
    <div className="e-projects-heading">
      <h2 id="projects-title">Selected work</h2>
      <Link className="e-project-text-link" href={projectIndexUrl}>All projects</Link>
    </div>
    <div className="e-project-grid">
      {featured.map(project => (
        <article className="e-project" key={project.slug}>
          <Link className="e-project-link" href={`${projectIndexUrl}/${project.slug}`}>
            <ProjectPreview project={project}/>
            <div className="e-project-caption">
              <div className="e-project-card-title">
                <h3><span>{project.name}</span></h3>
                <PortfolioLabel>{project.category}</PortfolioLabel>
                <Icon name="arrow"/>
              </div>
              <p>{project.summary}</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  </section>
}

function Contact({ onHome }: { onHome: boolean }) {
  if (!onHome) {
    return <footer className="e-contact" data-footer="social">
      <div className="e-contact-links">
        {contact.github && <a href={contact.github}><Icon name="github"/>GitHub</a>}
        {contact.linkedin && <a href={contact.linkedin}><Icon name="linkedin"/>LinkedIn</a>}
      </div>
    </footer>
  }

  return <footer className="e-contact" data-footer="gradient" id="contact">
    <div className="e-footer-invitation">
      <h2>Let’s talk.</h2>
      <div className="e-footer-actions">
        {contact.linkedin && <a className="e-footer-contact-button" href={contact.linkedin}>
          <Icon name="linkedin"/>Contact me on LinkedIn
        </a>}
        {contact.github && <a className="e-footer-secondary" href={contact.github}><Icon name="github"/>GitHub</a>}
        {contact.email && <a className="e-footer-secondary" href={`mailto:${contact.email}`}><Icon name="email"/>Email</a>}
        {contact.cv && <a className="e-footer-secondary" href={contact.cv}>
          <Icon name="download"/>View CV
        </a>}
      </div>
    </div>
    <FooterWordmark/>
  </footer>
}

export function CaseStudy({ project }: { project: Project }) {
  const projectIndex = projects.findIndex(item => item.slug === project.slug)
  const previous = projects[projectIndex - 1]
  const next = projects[projectIndex + 1]

  return <article className="e-case" id="home">
    <ProjectNavigationLink direction="back" href={projectIndexUrl} label="Back to projects"/>
    <div className="e-case-title">
      <h1>{project.name}</h1>
      <PortfolioLabel className="e-case-category">{project.category}</PortfolioLabel>
    </div>
    <div className="e-case-meta">
      <TechStack stack={project.stack}/>
      <div className="e-case-actions">
        {project.repository && <a className="e-action e-action-primary" href={project.repository}><Icon name="github"/>View on GitHub</a>}
        {project.demo && <Link className={project.repository ? 'e-action' : 'e-action e-action-primary'} href={project.demo}>See demo<Icon name="arrow"/></Link>}
      </div>
    </div>
    <div className="e-case-copy">
      {project.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </div>
    <div className={`e-gallery e-gallery-${project.preview}`}>
      {project.screenshots.map(screenshot => <figure key={screenshot.src}>
        {screenshot.animatedSrc ? <picture>
          <source srcSet={withBasePath(screenshot.animatedSrc)} media="(prefers-reduced-motion: no-preference)"/>
          <ScreenshotImage screenshot={screenshot} alt={screenshot.caption}/>
        </picture> : <ScreenshotImage screenshot={screenshot} alt={screenshot.caption}/>}
        <figcaption aria-hidden="true">{screenshot.caption}</figcaption>
      </figure>)}
      {project.clips?.map(clip => <figure key={clip.src}>
        <LoopingClip clip={clip}/>
        <figcaption>{clip.caption}</figcaption>
      </figure>)}
    </div>
    <nav className="e-project-pagination" aria-label="Project navigation">
      {previous && <ProjectNavigationLink direction="previous" href={`${projectIndexUrl}/${previous.slug}`} label="Previous project" projectName={previous.name}/>}
      {next
        ? <ProjectNavigationLink direction="next" href={`${projectIndexUrl}/${next.slug}`} label="Next project" projectName={next.name}/>
        : <MoreProjectsLink/>}
    </nav>
  </article>
}

export function PortfolioHome() {
  return <><Introduction/><FeaturedProjects/><TimelineBlock01/></>
}

export default function Portfolio({ children }: { children: ReactNode }) {
  const onHome = usePathname() === '/'
  const { theme, toggleTheme } = useTheme()
  const style = {
    ...Object.fromEntries(Object.entries(themeColors[theme]).map(([key, value]) => [`--e-${key}`, value])),
    colorScheme: theme,
  } as CSSProperties

  return <div className="e-portfolio" data-theme={theme} style={style}>
    <div className="e-atmosphere" aria-hidden="true"/>
    <a className="e-skip" href="#main-content">Skip to content</a>
    <PortfolioNavigation theme={theme} toggleTheme={toggleTheme}/>
    <main id="main-content" tabIndex={-1}>
      {children}
    </main>
    <Contact onHome={onHome}/>
  </div>
}
