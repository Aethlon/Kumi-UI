import * as React from "react"

import { cn } from "@kumi/utils"

/*
 * Shared pointer-spotlight helpers for docs surfaces.
 *
 * Pattern mirrors the library Card (src/components/ui/card.tsx): a parent
 * tracks the cursor in --mx/--my CSS vars and renders a translucent brand
 * radial wash at that point on group-hover. No wrappers — call sites attach
 * the handlers + `group`/`relative` classes to the surface itself.
 *
 * All helpers are no-ops under prefers-reduced-motion or a coarse primary
 * pointer (same gating as the library MagneticButton).
 */

const MAX_MAGNETIC_OFFSET = 4

function useSpotlightEnabled() {
  const [enabled, setEnabled] = React.useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  React.useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setEnabled(fine.matches && !reduced.matches)
    update()
    fine.addEventListener("change", update)
    reduced.addEventListener("change", update)
    return () => {
      fine.removeEventListener("change", update)
      reduced.removeEventListener("change", update)
    }
  }, [])

  return enabled
}

/*
 * Returns handlers that stamp --mx/--my (px from the element's top-left)
 * onto the hovered element. Pair with SpotlightOverlay inside a
 * `group relative` surface.
 */
export function useSpotlight() {
  const enabled = useSpotlightEnabled()

  const onMouseMove = React.useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (!enabled) return
      const rect = event.currentTarget.getBoundingClientRect()
      event.currentTarget.style.setProperty(
        "--mx",
        `${event.clientX - rect.left}px`,
      )
      event.currentTarget.style.setProperty(
        "--my",
        `${event.clientY - rect.top}px`,
      )
    },
    [enabled],
  )

  return { onMouseMove }
}

/*
 * The wash itself: absolute, inset-0, radius inherited from the parent,
 * fades in on group-hover. Renders nothing when spotlight motion is gated
 * off, so touch / reduced-motion surfaces stay perfectly still.
 */
export function SpotlightOverlay({ className }: { className?: string }) {
  const enabled = useSpotlightEnabled()
  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:opacity-100",
        className,
      )}
      style={{
        background:
          "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--brand) 8%, transparent), transparent 70%)",
      }}
    />
  )
}

/*
 * Magnetic pull for a wrapper element: drifts up to 4px toward the cursor
 * with a 1.02 scale while hovered. Attach ref + handlers to a plain span
 * around the target (e.g. a Button) and give the span
 * `transition-transform duration-200 ease-[var(--ease-spring)]`.
 */
export function useMagnetic() {
  const enabled = useSpotlightEnabled()
  const ref = React.useRef<HTMLSpanElement>(null)

  const onMouseMove = React.useCallback(
    (event: React.MouseEvent<HTMLSpanElement>) => {
      if (!enabled) return
      const rect = event.currentTarget.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const dx =
        (((event.clientX - rect.left) / rect.width - 0.5) * 2 *
          MAX_MAGNETIC_OFFSET)
      const dy =
        (((event.clientY - rect.top) / rect.height - 0.5) * 2 *
          MAX_MAGNETIC_OFFSET)
      event.currentTarget.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(1.02)`
    },
    [enabled],
  )

  const onMouseLeave = React.useCallback(
    (event: React.MouseEvent<HTMLSpanElement>) => {
      event.currentTarget.style.transform = ""
    },
    [],
  )

  return { ref, onMouseMove, onMouseLeave }
}

/*
 * Small brand dot that trails the pointer inside its parent surface with
 * rAF lerp (0.18 catch-up per frame). Fades in on enter, out on leave.
 * Render it as a direct child of the stage element; listeners attach to
 * that parent. Disabled under reduced motion / coarse pointer.
 */
export function SpotlightCursorDot({ className }: { className?: string }) {
  const enabled = useSpotlightEnabled()
  const dotRef = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const dot = dotRef.current
    const stage = dot?.parentElement
    if (!dot || !stage || !enabled) return

    const target = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    let raf = 0
    let inside = false
    let seeded = false

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18
      pos.y += (target.y - pos.y) * 0.18
      dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
      const settled =
        Math.abs(target.x - pos.x) < 0.5 && Math.abs(target.y - pos.y) < 0.5
      if (inside || !settled) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const move = (event: MouseEvent) => {
      const rect = stage.getBoundingClientRect()
      target.x = event.clientX - rect.left
      target.y = event.clientY - rect.top
      if (!seeded) {
        pos.x = target.x
        pos.y = target.y
        seeded = true
      }
      start()
    }

    const enter = (event: MouseEvent) => {
      inside = true
      move(event)
      dot.style.opacity = "1"
    }

    const leave = () => {
      inside = false
      dot.style.opacity = "0"
      start()
    }

    stage.addEventListener("mouseenter", enter)
    stage.addEventListener("mousemove", move)
    stage.addEventListener("mouseleave", leave)
    return () => {
      stage.removeEventListener("mouseenter", enter)
      stage.removeEventListener("mousemove", move)
      stage.removeEventListener("mouseleave", leave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [enabled])

  return (
    <span
      ref={dotRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-0 left-0 z-20 size-2 rounded-full bg-brand opacity-0 transition-opacity duration-200 ease-[var(--ease-snappy)]",
        className,
      )}
      style={{ transform: "translate3d(-100px, -100px, 0)" }}
    />
  )
}
