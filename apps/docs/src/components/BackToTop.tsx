import { useEffect, useState } from "react"

import { ChevronUpIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { prefersReducedMotion } from "./reducedMotion"

const VISIBLE_AFTER_PX = 800

/*
 * Returns to the top after 800px of scroll.
 * - 44px target, visible label for sighted users, aria-label for AT.
 * - Fade/slide is a plain CSS transition that is removed entirely under
 *   prefers-reduced-motion, and the scroll itself jumps instead of easing.
 * - `inert` keeps the hidden button out of the tab order.
 */
export function BackToTop({ className }: { className?: string }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0

    const measure = () => {
      frame = 0
      setVisible(window.scrollY > VISIBLE_AFTER_PX)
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
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        })
      }
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      inert={!visible}
      className={cn(
        "fixed right-4 bottom-4 z-30 inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full bg-secondary px-3.5 text-xs font-normal text-secondary-foreground shadow-[var(--shadow-modal)] outline-none transition-[opacity,transform] duration-[var(--duration-enter)] ease-[var(--ease-smooth)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:right-6 sm:bottom-6",
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        className,
      )}
    >
      <ChevronUpIcon aria-hidden className="size-4" />
      <span>Top</span>
    </button>
  )
}
