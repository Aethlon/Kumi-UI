import * as React from "react"

import { cn } from "@kumi/utils"

import type { TapRevealProps } from "./tap-reveal.types"
import { tapRevealVariants, type TapRevealVariantProps } from "./tap-reveal.variants"

/*
 * TapReveal — press or tap a surface and a second layer shows through a soft
 * circular mask that follows the pointer 1:1 and grows on press. The mask
 * centre and radius live in --tr-x / --tr-y / --tr-r, written straight to the
 * DOM node on move (no re-render per move). --tr-r is registered with
 * @property so the radius tweens: 180ms --ease-smooth on enter, 120ms
 * --ease-exit on exit, and no transition under prefers-reduced-motion.
 */
const TAP_REVEAL_CSS = `
@property --tr-r { syntax: "<length>"; inherits: false; initial-value: 0px; }
[data-slot="tap-reveal"] { --tr-x: 50%; --tr-y: 50%; --tr-r: 0px; }
[data-slot="tap-reveal-layer"] {
  --tr-r: inherit;
  --tr-x: inherit;
  --tr-y: inherit;
  -webkit-mask-image: radial-gradient(circle var(--tr-r) at var(--tr-x) var(--tr-y), black 55%, transparent 100%);
  mask-image: radial-gradient(circle var(--tr-r) at var(--tr-x) var(--tr-y), black 55%, transparent 100%);
  transition: --tr-r 120ms var(--ease-exit, ease-in);
}
[data-slot="tap-reveal"][data-revealed="true"] [data-slot="tap-reveal-layer"] {
  transition: --tr-r 180ms var(--ease-smooth, ease-out);
}
@media (prefers-reduced-motion: reduce) {
  [data-slot="tap-reveal-layer"] { transition: none; }
}
`

const MASK_IMAGE =
  "radial-gradient(circle var(--tr-r) at var(--tr-x) var(--tr-y), black 55%, transparent 100%)"

function TapReveal({
  children,
  reveal,
  radius = 88,
  mode = "hold",
  label,
  revealed: revealedProp,
  defaultRevealed = false,
  onRevealedChange,
  className,
  variant,
  size,
  style,
  tabIndex,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onPointerLeave,
  onKeyDown,
  "aria-label": ariaLabel,
  ...props
}: TapRevealProps & TapRevealVariantProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const layerRef = React.useRef<HTMLDivElement>(null)
  const [internalRevealed, setInternalRevealed] = React.useState(defaultRevealed)
  const revealed = revealedProp ?? internalRevealed
  const positionRef = React.useRef<{ x: number; y: number } | null>(null)
  const pressingRef = React.useRef(false)

  /* Sync the radius custom property whenever the reveal state (or the
     requested radius) changes. Position writes happen in the handlers below
     so pointermove never triggers a React render. */
  React.useEffect(() => {
    const value = revealed ? `${radius}px` : "0px"
    rootRef.current?.style.setProperty("--tr-r", value)
    layerRef.current?.style.setProperty("--tr-r", value)
  }, [revealed, radius])

  function setRevealed(next: boolean) {
    if (next === revealed) return
    if (revealedProp === undefined) setInternalRevealed(next)
    onRevealedChange?.(next)
  }

  function setPosition(x: number, y: number) {
    positionRef.current = { x, y }
    rootRef.current?.style.setProperty("--tr-x", `${x}px`)
    rootRef.current?.style.setProperty("--tr-y", `${y}px`)
    layerRef.current?.style.setProperty("--tr-x", `${x}px`)
    layerRef.current?.style.setProperty("--tr-y", `${y}px`)
  }

  function centerPosition() {
    const rect = rootRef.current?.getBoundingClientRect()
    return { x: rect ? rect.width / 2 : 0, y: rect ? rect.height / 2 : 0 }
  }

  function pointerPosition(event: React.PointerEvent<HTMLDivElement>) {
    const rect = rootRef.current?.getBoundingClientRect()
    return {
      x: event.clientX - (rect?.left ?? 0),
      y: event.clientY - (rect?.top ?? 0),
    }
  }

  function releasePointer(event: React.PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture?.(event.pointerId)
    }
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    const { x, y } = pointerPosition(event)
    setPosition(x, y)
    pressingRef.current = true
    event.currentTarget.setPointerCapture?.(event.pointerId)
    if (mode === "toggle") {
      setRevealed(!revealed)
    } else {
      setRevealed(true)
    }
    onPointerDown?.(event)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    /* 1:1 tracking while pressed; in toggle mode the lens also follows the
       pointer while it stays revealed. */
    if (pressingRef.current || (mode === "toggle" && revealed)) {
      const { x, y } = pointerPosition(event)
      setPosition(x, y)
    }
    onPointerMove?.(event)
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    pressingRef.current = false
    releasePointer(event)
    if (mode === "hold") setRevealed(false)
    onPointerUp?.(event)
  }

  function handlePointerCancel(event: React.PointerEvent<HTMLDivElement>) {
    pressingRef.current = false
    releasePointer(event)
    setRevealed(false)
    onPointerCancel?.(event)
  }

  function handlePointerLeave(event: React.PointerEvent<HTMLDivElement>) {
    pressingRef.current = false
    if (mode === "hold") setRevealed(false)
    onPointerLeave?.(event)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      const pos = positionRef.current ?? centerPosition()
      setPosition(pos.x, pos.y)
      setRevealed(!revealed)
    } else if (event.key === "Escape") {
      if (revealed) event.preventDefault()
      setRevealed(false)
    } else if (event.key.startsWith("Arrow")) {
      const rect = rootRef.current?.getBoundingClientRect()
      const base = positionRef.current ?? centerPosition()
      let x = base.x
      let y = base.y
      if (event.key === "ArrowLeft") x -= 16
      else if (event.key === "ArrowRight") x += 16
      else if (event.key === "ArrowUp") y -= 16
      else if (event.key === "ArrowDown") y += 16
      x = Math.max(0, x)
      y = Math.max(0, y)
      if (rect && rect.width > 0) x = Math.min(x, rect.width)
      if (rect && rect.height > 0) y = Math.min(y, rect.height)
      event.preventDefault()
      setPosition(x, y)
    }
    onKeyDown?.(event)
  }

  return (
    <div
      ref={rootRef}
      {...props}
      data-slot="tap-reveal"
      data-revealed={revealed ? "true" : "false"}
      role="button"
      tabIndex={tabIndex ?? 0}
      aria-pressed={mode === "toggle" ? revealed : undefined}
      aria-label={label ?? ariaLabel}
      className={cn(tapRevealVariants({ variant, size }), className)}
      style={style}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
    >
      <style>{TAP_REVEAL_CSS}</style>
      <div data-slot="tap-reveal-base" className="relative">
        {children}
      </div>
      {reveal ? (
        <div
          ref={layerRef}
          data-slot="tap-reveal-layer"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [padding:inherit]"
          style={{ WebkitMaskImage: MASK_IMAGE, maskImage: MASK_IMAGE }}
        >
          {reveal}
        </div>
      ) : null}
    </div>
  )
}

export { TapReveal }
