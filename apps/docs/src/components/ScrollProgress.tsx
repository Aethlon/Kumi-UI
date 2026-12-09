import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

/*
 * A 1px reading-position hairline pinned to the top of the viewport.
 * Decorative (aria-hidden): the document outline and the "On this page"
 * navigation already carry the same information for assistive tech.
 * Updates on a rAF (no layout thrash) and never animates, so it is
 * automatically safe under prefers-reduced-motion.
 */
export function ScrollProgress({ className }: { className?: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const measure = () => {
      frame = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const next = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      setProgress(next)
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-30 h-px overflow-hidden",
        className,
      )}
    >
      <div
        className="h-full origin-left bg-foreground/40"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
