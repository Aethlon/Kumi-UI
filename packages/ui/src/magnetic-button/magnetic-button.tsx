import * as React from "react"

import { Button } from "../button/button"

function MagneticButton({
  label,
  onClick,
  variant = "default",
  strength = 0.35,
}: {
  label: string
  onClick?: () => void
  variant?: React.ComponentProps<typeof Button>["variant"]
  strength?: number
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })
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

  function onMove(event: React.MouseEvent) {
    if (gated) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setOffset({
      x: (event.clientX - (rect.left + rect.width / 2)) * strength,
      y: (event.clientY - (rect.top + rect.height / 2)) * strength,
    })
  }

  return (
    <span
      ref={ref}
      data-slot="magnetic-button"
      data-magnetic={gated ? "off" : "on"}
      className="inline-block"
      onMouseMove={onMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <Button
        variant={variant}
        onClick={onClick}
        onFocus={() => setOffset({ x: 0, y: 0 })}
        style={{
          transform: gated ? "none" : `translate(${offset.x}px, ${offset.y}px)`,
          transition: "transform 200ms var(--ease-snappy)",
        }}
      >
        {label}
      </Button>
    </span>
  )
}

export { MagneticButton }
