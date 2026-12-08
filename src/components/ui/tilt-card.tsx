import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * TiltCard — exploratory pointer-tilt surface. Production-safe: tilt is
 * gated off entirely for reduced-motion and coarse-pointer users, the
 * wrapper is role="presentation" (the tilt implies no interaction), and
 * the surface settles back with --ease-smooth on leave. Children own
 * their own surface styling (bg, radius, shadow).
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

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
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

  function onLeave() {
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
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cn("relative will-change-transform", className)}
        style={{
          transform: gated ? "none" : transform,
          transition: settling
            ? "transform 250ms var(--ease-smooth)"
            : "transform 150ms var(--ease-spring)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-200 ease-[var(--ease-snappy)]"
          style={{
            opacity: gated ? 0 : glare.opacity,
            background: `radial-gradient(240px circle at ${glare.x}% ${glare.y}%, color-mix(in oklab, var(--brand) 9%, transparent), transparent 70%)`,
          }}
        />
        {children}
      </div>
    </div>
  )
}

export { TiltCard }
