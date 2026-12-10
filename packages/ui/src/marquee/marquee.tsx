import * as React from "react"

import { cn } from "@kumi/utils"

/* Marquee - the CSS ticker from the token system, made configurable:
   the track carries an even number of identical item rows so the -50%
   keyframe shift is always seamless (the second half is the first half);
   duration and direction ride inline styles over the shared utility, and
   hover/focus pause the loop. Reduced motion is handled by the tokens,
   which stop the animation outright. */

type MarqueeDirection = "left" | "right"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(prefersReducedMotion)
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

interface MarqueeProps {
  items: React.ReactNode[]
  className?: string
  /** Seconds for one full loop. Default: 30. */
  speed?: number
  /** Travel direction. Default: "left". */
  direction?: MarqueeDirection
  /** Copies of the item row; rounded up to an even number. Default: 4. */
  repeat?: number
  /** Fade both edges. Default: true. */
  fade?: boolean
  /** Accessible name. When set, every visual copy is hidden from assistive tech. */
  label?: string
}

function Marquee({
  items,
  className,
  speed = 30,
  direction = "left",
  repeat = 4,
  fade = true,
  label,
}: MarqueeProps) {
  const reduceMotion = usePrefersReducedMotion()
  const copies = Math.max(2, Math.ceil(repeat / 2) * 2)
  const rows = Array.from({ length: copies }, () => items)
  return (
    <div
      data-slot="marquee"
      data-motion={reduceMotion ? "reduced" : "animated"}
      data-direction={direction}
      data-fade={fade ? "true" : "false"}
      data-copies={copies}
      aria-label={label || undefined}
      className={cn(
        "group w-full overflow-hidden",
        fade &&
          "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className,
      )}
    >
      <div
        data-marquee-track
        className="s02-marquee flex w-max items-center gap-10 pr-10 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
        style={{
          animationDuration: `${Math.max(1, speed)}s`,
          animationDirection: direction === "right" ? "reverse" : "normal",
        }}
      >
        {rows.map((row, copyIndex) =>
          row.map((item, itemIndex) => (
            <span
              key={`${copyIndex}-${itemIndex}`}
              className="shrink-0"
              aria-hidden={label || copyIndex > 0 ? true : undefined}
            >
              {item}
            </span>
          )),
        )}
      </div>
    </div>
  )
}

export { Marquee }
export type { MarqueeDirection, MarqueeProps }
