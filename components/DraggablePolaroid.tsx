'use client'

import { withBasePath } from '@/lib/base-path'
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'motion/react'
import { type KeyboardEvent, useEffect, useId, useRef, useState } from 'react'

type Limits = { min: number; max: number }
const stopped = { min: 0, max: 0 }

const keyboardDirections = new Map([
  ['ArrowLeft', [-1, 0]],
  ['ArrowRight', [1, 0]],
  ['ArrowUp', [0, -1]],
  ['ArrowDown', [0, 1]],
])

function clamp(value: number, { min, max }: Limits) {
  return Math.max(min, Math.min(max, value))
}

function restingLimits({ min, max }: Limits): Limits {
  // Leave room for a small elastic stretch inside the collision boundary
  return { min: min + Math.min(7, -min / 2), max: max - Math.min(7, max / 2) }
}

function track(value: number, limits: Limits, reduced: boolean) {
  const rest = clamp(value, restingLimits(limits))
  return reduced ? rest : clamp(rest + (value - rest) * 0.14, limits)
}

function settle(value: MotionValue<number>, limits: Limits, velocity: number) {
  animate(value, 0, {
    type: 'inertia',
    ...restingLimits(limits),
    velocity: clamp(velocity, { min: -320, max: 320 }),
    power: 0.13,
    timeConstant: 145,
    bounceStiffness: 420,
    bounceDamping: 28,
    restDelta: 0.3,
    restSpeed: 3,
  })
}

export default function DraggablePolaroid() {
  const slot = useRef<HTMLDivElement>(null)
  const limits = useRef({ x: stopped, y: stopped })
  const origin = useRef({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [discovered, setDiscovered] = useState(false)
  const helpId = useId()
  const [reducedMotion, setReducedMotion] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const visibleX = useTransform(x, (value) => clamp(value, limits.current.x))
  const visibleY = useTransform(y, (value) => clamp(value, limits.current.y))
  const speed = useVelocity(visibleX)
  const angle = useTransform(speed, [-420, 0, 420], [-4, 0, 4])
  const rotation = useSpring(angle, { stiffness: 440, damping: 32 })

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    function updatePreference() {
      setReducedMotion(preference.matches)
      if (preference.matches) {
        x.jump(clamp(x.get(), restingLimits(limits.current.x)))
        y.jump(clamp(y.get(), restingLimits(limits.current.y)))
      }
    }

    updatePreference()
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [x, y])

  useEffect(() => {
    const anchor = slot.current
    const hero = anchor?.closest('.e-hero')
    if (!anchor || !hero) return

    const portfolio = hero.closest('.e-portfolio')
    const navbar = portfolio?.querySelector('.e-nav-bar')
    const allProjects = portfolio?.querySelector(
      '#projects .e-projects-heading .e-project-text-link',
    )
    const obstacles = hero.querySelectorAll('h1, .e-intro-copy > *')
    function measure() {
      if (!anchor || !hero) return
      const card = anchor.getBoundingClientRect()
      if (!card.width) {
        x.jump(0)
        y.jump(0)
        return
      }
      const area = hero.getBoundingClientRect()
      // Include the extra space taken by the tilted, lifted print
      const clearance = Math.ceil(card.width * 0.065) + 2
      const upperEdge = navbar?.getBoundingClientRect().bottom ?? area.top
      const lowerEdge = allProjects?.getBoundingClientRect().top ?? area.bottom
      let left = area.left - card.left + clearance
      const right = area.right - card.right
      const top = upperEdge - card.top + clearance
      let bottom = lowerEdge - card.bottom - clearance

      for (const obstacle of obstacles) {
        const box = obstacle.getBoundingClientRect()
        if (
          box.right <= card.left &&
          box.bottom > card.top + top - clearance &&
          box.top < card.bottom + bottom + clearance
        ) {
          left = Math.max(left, box.right - card.left + clearance)
        } else if (
          box.top >= card.bottom &&
          box.left < card.right + right + clearance &&
          box.right > card.left + left - clearance
        ) {
          bottom = Math.min(bottom, box.top - card.bottom - clearance)
        }
      }

      limits.current = {
        x: { min: Math.min(0, left), max: Math.max(0, right) },
        y: { min: Math.min(0, top), max: Math.max(0, bottom) },
      }
      x.jump(clamp(x.get(), restingLimits(limits.current.x)))
      y.jump(clamp(y.get(), restingLimits(limits.current.y)))
    }

    measure()
    const observer = new ResizeObserver(measure)
    for (const element of [hero, anchor, ...obstacles])
      observer.observe(element)
    if (navbar) observer.observe(navbar)
    if (allProjects) observer.observe(allProjects)
    window.addEventListener('resize', measure)
    document.fonts.addEventListener('loadingdone', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      document.fonts.removeEventListener('loadingdone', measure)
    }
  }, [x, y])

  function moveWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || dragging) return
    const direction = keyboardDirections.get(event.key)
    if (event.key !== 'Home' && !direction) return

    event.preventDefault()
    if (!direction) {
      x.jump(0)
      y.jump(0)
      return
    }

    const [dx, dy] = direction
    const step = event.shiftKey ? 40 : 14
    setDiscovered(true)
    x.jump(clamp(visibleX.get() + dx * step, restingLimits(limits.current.x)))
    y.jump(clamp(visibleY.get() + dy * step, restingLimits(limits.current.y)))
  }

  return (
    <div className="e-portrait-slot" data-discovered={discovered} ref={slot}>
      <motion.div
        className="e-portrait-drag"
        role="group"
        tabIndex={0}
        aria-label="Move the Polaroid"
        aria-describedby={helpId}
        data-dragging={dragging}
        style={{ x: visibleX, y: visibleY }}
        onPointerDownCapture={(event) => {
          if (
            !event.isPrimary ||
            event.button !== 0 ||
            event.pointerType === 'touch'
          )
            return
          x.jump(visibleX.get())
          y.jump(visibleY.get())
          origin.current = { x: x.get(), y: y.get() }
        }}
        onPanStart={(event) => {
          if (event.pointerType === 'touch') return
          setDragging(true)
          setDiscovered(true)
        }}
        onPan={(event, { offset }) => {
          if ((event as PointerEvent).pointerType === 'touch') return
          x.set(
            track(origin.current.x + offset.x, limits.current.x, reducedMotion),
          )
          y.set(
            track(origin.current.y + offset.y, limits.current.y, reducedMotion),
          )
        }}
        onPanEnd={(event, { velocity }) => {
          if ((event as PointerEvent).pointerType === 'touch') return
          setDragging(false)
          if (reducedMotion || event.type === 'pointercancel') {
            x.jump(clamp(x.get(), restingLimits(limits.current.x)))
            y.jump(clamp(y.get(), restingLimits(limits.current.y)))
            return
          }
          settle(x, limits.current.x, velocity.x)
          settle(y, limits.current.y, velocity.y)
        }}
        onKeyDown={moveWithKeyboard}
      >
        <motion.figure
          className="e-hero-portrait"
          style={{ rotate: reducedMotion ? 0 : rotation }}
        >
          <div className="e-hero-portrait-photo">
            <img
              src={withBasePath('/images/daniel-profile-512.webp')}
              srcSet={[256, 512, 768]
                .map(
                  (width) =>
                    `${withBasePath(`/images/daniel-profile-${width}.webp`)} ${width}w`,
                )
                .join(', ')}
              sizes="(max-width: 480px) 118px, (max-width: 700px) 135px, (max-width: 960px) 220px, 250px"
              alt="Portrait of Daniel"
              width={2316}
              height={2493}
              fetchPriority="high"
              draggable={false}
            />
          </div>
        </motion.figure>
      </motion.div>
      <span className="e-portrait-hint" aria-hidden="true">
        <svg width="48" height="23" viewBox="0 0 48 23" fill="none">
          <path d="M46 19C31 23 13 19 5 5" strokeDasharray="2.5 3.5" />
          <path d="M4 13 4 4l9 2" />
        </svg>
        <span className="e-portrait-hint-label">Drag me</span>
      </span>
      <span className="e-portrait-keyboard-help" id={helpId}>
        Use the arrow keys to move the photo and Home to return it to its
        original position.
      </span>
    </div>
  )
}
