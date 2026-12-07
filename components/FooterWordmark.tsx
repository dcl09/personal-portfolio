import { useEffect, useRef } from 'react'

export default function FooterWordmark() {
  const word = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = word.current!
    const enabled = matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let frame = 0
    let pointerX = 0
    let pointerY = 0

    function update() {
      frame = 0
      const box = element.getBoundingClientRect()
      const horizontal = (pointerX - box.left) / box.width - 0.5
      const vertical = (pointerY - box.top) / box.height - 0.5
      element.style.setProperty('--wordmark-x', `${8 + horizontal * 34}px`)
      element.style.setProperty('--wordmark-y', `${10 + vertical * 14}px`)
      element.dataset.print = 'true'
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
      delete element.dataset.print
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
      <span className="e-footer-print" ref={word}>
        {Array.from('Daniel', (letter) => (
          <span className="e-footer-letter" data-letter={letter} key={letter}>
            {letter}
          </span>
        ))}
      </span>
    </div>
  )
}
