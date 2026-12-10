import * as React from "react"

import { cn } from "@kumi/utils"

/*
 * TiltCard — exploratory pointer-tilt surface. Production-safe: tilt is
 * gated off entirely for reduced-motion and coarse-pointer users, the
 * wrapper is role="presentation" (the tilt implies no interaction), and
 * the surface settles back with --ease-smooth on leave. Children own
 * their own surface styling (bg, radius, shadow).
 *
 * Motion: tracking follows the pointer on a 120ms --ease-snappy tween (no
 * spring physics); the release settles over 260ms --ease-smooth. The glare
 * is a neutral specular sheen (foreground mix), not a brand signal.
 */
function TiltCard({
  children,
  maxTilt = 6,
  className,
}: {
  children: React.ReactNode
  maxTilt?: number
  className?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [transform, setTransform] = React.useState("rotateX(0deg) rotateY(0deg)")
  const [glare, setGlare] = React.useState({ x: 50, y: 50, opacity: 0 })
  const [settling, setSettling] = React.useState(false)
  const [gated, setGated] = React.useState(
    () =>
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia("(pointer: coarse)").matches),
  )

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const coarse = window.matchMedia("(pointer: coarse)")
    const update = () => setGated(reduced.matches || coarse.matches)
    update()
    reduced.addEventListener("change", update)
    coarse.addEventListener("change", update)
    return () => {
      reduced.removeEventListener("change", update)
      coarse.removeEventListener("change", update)
    }
  }, [])

  const capped = Math.min(12, Math.max(0, maxTilt))

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (gated) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
    setSettling(false)
    setTransform(
      `rotateX(${((0.5 - py) * 2 * capped).toFixed(2)}deg) rotateY(${((px - 0.5) * 2 * capped).toFixed(2)}deg)`,
    )
    setGlare({ x: px * 100, y: py * 100, opacity: 1 })
  }

  function onPointerLeave() {
    setSettling(true)
    setTransform("rotateX(0deg) rotateY(0deg)")
    setGlare((current) => ({ ...current, opacity: 0 }))
  }

  return (
    <div data-slot="tilt-card-perspective" className="[perspective:900px]">
      <div
        ref={ref}
        role="presentation"
        data-slot="tilt-card"
        data-gated={gated ? "true" : "false"}
        data-settling={settling ? "true" : "false"}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className={cn("relative will-change-transform", className)}
        style={{
          transform: gated ? "none" : transform,
          // Tracking is 1:1 with the pointer (honest dragging); only the
          // release is animated, with --ease-smooth.
          transition: settling ? "transform 260ms var(--ease-smooth)" : "none",
        }}
      >
        <div
          aria-hidden="true"
          data-slot="tilt-card-glare"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          style={{
            opacity: gated ? 0 : glare.opacity,
            background: `radial-gradient(240px circle at ${glare.x}% ${glare.y}%, color-mix(in oklab, var(--foreground) 8%, transparent), transparent 70%)`,
          }}
        />
        {children}
      </div>
    </div>
  )
}

export { TiltCard }
