import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@kumi/utils"

interface StageFit {
  scale: number
  /** Reserved height in px: the fitted (scaled) content height. */
  height: number
}

/**
 * FitStage lays a demo out at its natural width and scales it down until it
 * fits the stage, so a wide node tree, graph or org chart never needs
 * horizontal scrolling inside a card.
 *
 * - Natural width = `max(max-content, 100%)`: demos that fill their card keep
 *   doing so; demos wider than the card lay out at their natural width first
 *   and are then scaled to fit. Scale never exceeds 1 (no upscaling).
 * - `transform-origin: top center` with the fitted height reserved on the
 *   stage keeps every card stable: no horizontal scrollbars, no layout jump
 *   when the measurement settles.
 * - Transforms do not affect hit testing, so every demo stays interactive at
 *   any scale (Base UI menus, tree toggles, drag targets).
 * - Measurement is one ResizeObserver per stage, watching the stage and the
 *   content, coalesced into a single rAF read, and disconnected on unmount.
 *   Without ResizeObserver (tests/SSR) the demo renders at natural size.
 */
export function FitStage({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const stageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState<StageFit | null>(null)

  useLayoutEffect(() => {
    const stage = stageRef.current
    const content = contentRef.current
    if (!stage || !content) return

    let frame = 0
    const measure = () => {
      const available = stage.clientWidth
      /* offsetWidth/offsetHeight read the untransformed layout box, so a
         fitted element still reports its natural size. */
      const naturalWidth = content.offsetWidth
      const naturalHeight = content.offsetHeight
      if (!available || !naturalWidth) return
      const scale = Math.min(1, available / naturalWidth)
      const height = Math.ceil(naturalHeight * scale)
      setFit((previous) =>
        previous &&
        Math.abs(previous.scale - scale) < 0.002 &&
        Math.abs(previous.height - height) <= 1
          ? previous
          : { scale, height },
      )
    }
    /* Bursts of resize entries collapse into one read per frame. */
    const schedule = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        frame = 0
        measure()
      })
    }

    if (typeof ResizeObserver === "undefined") {
      measure()
      return
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(stage)
    observer.observe(content)
    measure()
    return () => {
      observer.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={stageRef}
      data-slot="fit-stage"
      className={cn("relative w-full overflow-hidden", className)}
      style={fit ? { height: `${fit.height}px` } : undefined}
    >
      <div
        ref={contentRef}
        className="flex w-max min-w-full justify-center"
        style={
          fit
            ? {
                position: "absolute",
                top: 0,
                left: "50%",
                transform: `translateX(-50%) scale(${fit.scale})`,
                transformOrigin: "top center",
              }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  )
}
