'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import FooterWordmark from './FooterWordmark'
import PortfolioLabel from './PortfolioLabel'
import TechStack from './TechStack'
import Icon from './PortfolioIcon'
import PortfolioNavigation from './PortfolioNavigation'
import {
  ProjectBrowsingProvider,
  ProjectCardLink,
  projectIndexUrl,
} from './ProjectBrowsing'
import ProjectNavigationLink from './ProjectNavigationLink'
import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react'
import { withBasePath } from '@/lib/base-path'
import { Project, ProjectClip, Screenshot, projects } from '@/lib/content'
import { contact, defaultTheme, themeColors, type Theme } from '@/lib/portfolio'
import './portfolio.css'

const themeKey = 'daniel-portfolio-theme'

function useTheme() {
  const [theme, setTheme] = useState<Theme>(defaultTheme)

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(themeKey)
      if (savedTheme === 'light' || savedTheme === 'dark') {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- Load the browser-only preference after hydration
        setTheme(savedTheme)
      }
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

const browserGallerySizes =
  '(max-width: 700px) calc(100vw - 46px), (max-width: 1399px) 90vw, (max-width: 1480px) calc(100vw - 160px), 1320px'
const browserIndexSizes =
  '(max-width: 530px) calc(100vw - 46px), min(790px, 49vw)'
const browserFeaturedSizes =
  '(max-width: 530px) calc(100vw - 46px), (max-width: 760px) 45vw, 29vw'

function ScreenshotImage({
  screenshot,
  alt,
  sizes,
  loading = 'lazy',
  fetchPriority,
}: {
  screenshot: Screenshot
  alt: string
  sizes?: string
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high'
}) {
  const src = withBasePath(screenshot.src)
  const srcSet = screenshot.variantWidths
    ?.map((width) => `${src.replace(/\.webp$/, `-${width}.webp`)} ${width}w`)
    .concat(`${src} ${screenshot.width}w`)
    .join(', ')

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? (sizes ?? 'auto') : undefined}
      alt={alt}
      width={screenshot.width}
      height={screenshot.height}
      loading={loading}
      fetchPriority={fetchPriority}
    />
  )
}

function LoopingClip({
  clip,
  deferAutoplay,
}: {
  clip: ProjectClip
  deferAutoplay: boolean
}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const play = () => {
      if (!reducedMotion.matches) void video.play().catch(() => undefined)
    }
    const observer = deferAutoplay
      ? new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return
            observer?.disconnect()
            play()
          },
          { rootMargin: '320px' },
        )
      : undefined
    if (observer) observer.observe(video)
    else play()

    const pauseOnReducedMotion = () => {
      if (reducedMotion.matches) video.pause()
    }
    reducedMotion.addEventListener('change', pauseOnReducedMotion)
    return () => {
      observer?.disconnect()
      reducedMotion.removeEventListener('change', pauseOnReducedMotion)
    }
  }, [deferAutoplay])

  return (
    <video
      ref={videoRef}
      src={withBasePath(clip.src)}
      poster={withBasePath(clip.poster)}
      width={clip.width}
      height={clip.height}
      aria-label={clip.caption}
      muted
      loop
      playsInline
      controls
      preload="none"
    />
  )
}

function HoverClip({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const card = video?.closest('a')
    if (!video || !card) return

    const enabled = matchMedia(
      '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    const listeners = new AbortController()
    const options = { signal: listeners.signal }
    let timer: ReturnType<typeof setTimeout>
    let hovered = false

    const stop = () => {
      hovered = false
      clearTimeout(timer)
      delete video.dataset.playing
      video.pause()
    }

    const start = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !enabled.matches || document.hidden)
        return

      hovered = true
      timer = setTimeout(() => {
        // Defer assigning the source so the page requests no preview video on load
        if (!video.getAttribute('src')) video.src = src
        else if (video.readyState >= HTMLMediaElement.HAVE_METADATA)
          video.currentTime = 0
        void video.play().catch(() => undefined)
      }, 120)
    }

    const showPlaying = () => {
      if (hovered) video.dataset.playing = 'true'
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop()
    })
    observer.observe(video)
    card.addEventListener('pointerenter', start, options)
    card.addEventListener('pointerleave', stop, options)
    video.addEventListener('playing', showPlaying, options)
    document.addEventListener('visibilitychange', stop, options)
    enabled.addEventListener('change', stop, options)
    return () => {
      listeners.abort()
      observer.disconnect()
      stop()
    }
  }, [src])

  return (
    <video
      ref={videoRef}
      className="e-project-hover-clip"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  )
}

export function ProjectPreview({
  project,
  first,
  featured = false,
}: {
  project: Project
  first: boolean
  featured?: boolean
}) {
  const sizes =
    project.preview === 'browser'
      ? featured
        ? browserFeaturedSizes
        : browserIndexSizes
      : undefined

  return (
    <div className={`e-project-preview e-project-preview-${project.preview}`}>
      <div className="e-project-frame">
        <div className="e-project-preview-screen">
          <ScreenshotImage
            screenshot={project.cover ?? project.screenshots[0]}
            alt=""
            sizes={sizes}
            loading={first ? 'eager' : 'lazy'}
            fetchPriority={first && !featured ? 'high' : undefined}
          />
          {project.hoverClip && (
            <HoverClip src={withBasePath(project.hoverClip)} />
          )}
        </div>
      </div>
    </div>
  )
}

function MoreProjectsLink() {
  if (!contact.github) return null

  return (
    <a
      className="e-project-text-link e-project-external-link"
      href={contact.github}
    >
      More projects on GitHub
      <Icon name="arrow" />
    </a>
  )
}

export function ProjectIndex() {
  return (
    <section
      className="e-case e-project-index"
      id="home"
      aria-labelledby="projects-title"
    >
      <ProjectNavigationLink
        direction="back"
        href="/#projects"
        label="Back to selected work"
      />
      <h1 id="projects-title">All projects</h1>
      <div className="e-project-editorial">
        {projects.map((project, index) => (
          <article key={project.slug} className="e-project-list-item">
            <ProjectCardLink
              className="e-project-row"
              slug={project.slug}
              origin="catalogue"
            >
              <div className="e-project-row-copy">
                <div className="e-project-row-title">
                  <h2>{project.name}</h2>
                  <PortfolioLabel>{project.category}</PortfolioLabel>
                </div>
                <p>{project.summary}</p>
                <span className="e-project-text-link">
                  View project
                  <Icon name="arrow" />
                </span>
              </div>
              <ProjectPreview project={project} first={index === 0} />
            </ProjectCardLink>
          </article>
        ))}
      </div>
      <MoreProjectsLink />
    </section>
  )
}

function Contact({ onHome }: { onHome: boolean }) {
  if (!onHome) {
    return (
      <footer className="e-contact" data-footer="social">
        <div className="e-contact-links">
          {contact.github && (
            <a href={contact.github}>
              <Icon name="github" />
              GitHub
            </a>
          )}
          {contact.linkedin && (
            <a href={contact.linkedin}>
              <Icon name="linkedin" />
              LinkedIn
            </a>
          )}
        </div>
      </footer>
    )
  }

  return (
    <footer className="e-contact" data-footer="gradient" id="contact">
      <div className="e-footer-invitation">
        <h2>Let’s talk.</h2>
        <div className="e-footer-actions">
          {contact.linkedin && (
            <a className="e-footer-contact-button" href={contact.linkedin}>
              <Icon name="linkedin" />
              Contact me on LinkedIn
            </a>
          )}
          {contact.github && (
            <a className="e-footer-secondary" href={contact.github}>
              <Icon name="github" />
              GitHub
            </a>
          )}
          {contact.email && (
            <a className="e-footer-secondary" href={`mailto:${contact.email}`}>
              <Icon name="email" />
              Email
            </a>
          )}
          {contact.cv && (
            <a
              className="e-footer-secondary"
              href={contact.cv}
              download="Daniel-Lobo-CV.pdf"
            >
              <Icon name="download" />
              Download CV
            </a>
          )}
        </div>
      </div>
      <FooterWordmark />
    </footer>
  )
}

export function CaseStudy({ project }: { project: Project }) {
  const projectIndex = projects.findIndex((item) => item.slug === project.slug)
  const previous = projects[projectIndex - 1]
  const next = projects[projectIndex + 1]

  return (
    <article className="e-case" id="home">
      <ProjectNavigationLink
        direction="back"
        href={projectIndexUrl}
        label="Back to projects"
        projectReturn
      />
      <div className="e-case-title">
        <h1>{project.name}</h1>
        <PortfolioLabel className="e-case-category">
          {project.category}
        </PortfolioLabel>
      </div>
      <div className="e-case-meta">
        <TechStack stack={project.stack} />
        <div className="e-case-actions">
          {project.repository && (
            <a className="e-action e-action-primary" href={project.repository}>
              <Icon name="github" />
              View on GitHub
            </a>
          )}
          {project.demo && (
            <Link
              className={
                project.repository ? 'e-action' : 'e-action e-action-primary'
              }
              href={project.demo}
              prefetch={project.demo === '/' ? false : undefined}
            >
              {project.demo === '/' ? 'View homepage' : 'See demo'}
              <Icon name="arrow" />
            </Link>
          )}
        </div>
      </div>
      <div className="e-case-copy">
        {project.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className={`e-gallery e-gallery-${project.preview}`}>
        {project.screenshots.map((screenshot, index) => {
          const critical = index === 0 && project.preview !== 'phone'
          const sizes =
            project.preview === 'browser'
              ? browserGallerySizes
              : 'min(800px, 90vw)'
          const image = (
            <ScreenshotImage
              screenshot={screenshot}
              alt={screenshot.caption}
              sizes={sizes}
              loading={critical ? 'eager' : 'lazy'}
              fetchPriority={critical ? 'high' : undefined}
            />
          )

          return (
            <figure key={screenshot.src}>
              {screenshot.animatedSrc ? (
                <picture>
                  <source
                    srcSet={withBasePath(screenshot.animatedSrc)}
                    media="(prefers-reduced-motion: no-preference)"
                  />
                  {image}
                </picture>
              ) : (
                image
              )}
              <figcaption aria-hidden="true">{screenshot.caption}</figcaption>
            </figure>
          )
        })}
        {project.clips?.map((clip, index) => (
          <figure key={clip.src}>
            <LoopingClip
              clip={clip}
              deferAutoplay={index > 0 || clip.deferAutoplay === true}
            />
            <figcaption>{clip.caption}</figcaption>
          </figure>
        ))}
      </div>
      <nav className="e-project-pagination" aria-label="Project navigation">
        {previous && (
          <ProjectNavigationLink
            direction="previous"
            href={`${projectIndexUrl}/${previous.slug}`}
            label="Previous project"
            projectName={previous.name}
          />
        )}
        {next ? (
          <ProjectNavigationLink
            direction="next"
            href={`${projectIndexUrl}/${next.slug}`}
            label="Next project"
            projectName={next.name}
          />
        ) : (
          <MoreProjectsLink />
        )}
      </nav>
    </article>
  )
}

export default function Portfolio({ children }: { children: ReactNode }) {
  const onHome = usePathname() === '/'
  const { theme, toggleTheme } = useTheme()
  const style = {
    ...Object.fromEntries(
      Object.entries(themeColors[theme]).map(([key, value]) => [
        `--e-${key}`,
        value,
      ]),
    ),
    colorScheme: theme,
  } as CSSProperties

  return (
    <div className="e-portfolio" data-theme={theme} style={style}>
      <div className="e-atmosphere" aria-hidden="true" />
      <a className="e-skip" href="#main-content">
        Skip to content
      </a>
      <PortfolioNavigation theme={theme} toggleTheme={toggleTheme} />
      <ProjectBrowsingProvider>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
      </ProjectBrowsingProvider>
      <Contact onHome={onHome} />
    </div>
  )
}
