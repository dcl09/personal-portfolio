import { useEffect, useRef } from 'react'

export default function FooterWordmark() {
  const word = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = word.current!
    const letters = Array.from(element.children) as HTMLElement[]
    const enabled = matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let frame = 0
    let pointerX = 0
    let pointerY = 0

    function update() {
      frame = 0
      const boxes = letters.map((letter) => letter.getBoundingClientRect())
      const radius = element.offsetHeight * 0.95
      boxes.forEach((box, i) => {
        const distance = Math.hypot(
          pointerX - box.left - box.width / 2,
          pointerY - box.top - box.height / 2,
        )
        const influence = Math.max(0, 1 - distance / radius)
        letters[i].style.setProperty(
          '--letter-weight',
          String(Math.round(700 + 100 * influence ** 2)),
        )
      })
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType === 'touch') return
      pointerX = event.clientX
      pointerY = event.clientY
      if (!frame) frame = requestAnimationFrame(update)
    }

    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      letters.forEach((letter) =>
        letter.style.removeProperty('--letter-weight'),
      )
    }

    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', reset)
    element.addEventListener('pointercancel', reset)
    enabled.addEventListener('change', reset)
    return () => {
      reset()
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
      element.removeEventListener('pointercancel', reset)
      enabled.removeEventListener('change', reset)
    }
  }, [])

  return (
    <div className="e-footer-wordmark" aria-hidden="true">
      <span ref={word}>
        {Array.from('Daniel', (letter) => (
          <span className="e-footer-letter" data-letter={letter} key={letter}>
            {letter}
          </span>
        ))}
      </span>
    </div>
  )
}
