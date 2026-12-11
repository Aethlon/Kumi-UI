import * as React from "react"

import { TapReveal } from "@kumi/ui/tap-reveal"

/* A redacted memo: the base layer hides two facts behind redaction bars, the
   reveal layer shows the same layout with the real values highlighted in
   brand. The widths of the bars match the revealed values so the text under
   the lens lines up. */
function MemoLines({ redacted }: { redacted: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Memo · Project Falcon
      </p>
      <p className="text-sm font-normal text-foreground">
        The launch date moves to{" "}
        {redacted ? (
          <>
            <span
              aria-hidden="true"
              className="mx-1 inline-block h-3.5 w-20 rounded-sm bg-foreground/80 align-middle"
            />
            <span className="sr-only">March 14</span>
          </>
        ) : (
          <span className="mx-0.5 inline-block w-20 rounded-sm bg-brand/25 px-1 text-center">
            March 14
          </span>
        )}{" "}
        pending legal sign-off.
      </p>
      <p className="text-sm font-normal text-foreground">
        The budget stays at{" "}
        {redacted ? (
          <>
            <span
              aria-hidden="true"
              className="mx-1 inline-block h-3.5 w-14 rounded-sm bg-foreground/80 align-middle"
            />
            <span className="sr-only">$2.4M</span>
          </>
        ) : (
          <span className="mx-0.5 inline-block w-14 rounded-sm bg-brand/25 px-1 text-center">
            $2.4M
          </span>
        )}{" "}
        until Friday&apos;s review.
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        Press, tap or use the arrow keys to uncover the unredacted line.
      </p>
    </div>
  )
}

/* Lens positions for the living loop, as fractions of the surface. One full
   pass over the three stops takes ~2.6s. */
const POSITIONS = [
  { x: 0.24, y: 0.55 },
  { x: 0.52, y: 0.38 },
  { x: 0.8, y: 0.55 },
]

/* Living preview: a deterministic 2.6s loop walks the lens across three
   positions, pauses on hover/focus, hands over permanently on the first
   user interaction, and stays static under prefers-reduced-motion. */
export default function TapRevealDemo() {
  const [revealed, setRevealed] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const wrapRef = React.useRef<HTMLDivElement>(null)
  const stepRef = React.useRef(0)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  const moveTo = React.useCallback((index: number) => {
    const root = wrapRef.current?.querySelector<HTMLElement>('[data-slot="tap-reveal"]')
    if (!root) return
    const layer = root.querySelector<HTMLElement>('[data-slot="tap-reveal-layer"]')
    const rect = root.getBoundingClientRect()
    const pos = POSITIONS[index % POSITIONS.length] ?? { x: 0.5, y: 0.5 }
    const x = rect.width > 0 ? `${Math.round(pos.x * rect.width)}px` : `${Math.round(pos.x * 100)}%`
    const y =
      rect.height > 0 ? `${Math.round(pos.y * rect.height)}px` : `${Math.round(pos.y * 100)}%`
    root.style.setProperty("--tr-x", x)
    root.style.setProperty("--tr-y", y)
    layer?.style.setProperty("--tr-x", x)
    layer?.style.setProperty("--tr-y", y)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const showNext = () => {
      setRevealed(true)
      moveTo(stepRef.current)
      stepRef.current = (stepRef.current + 1) % POSITIONS.length
    }
    const timer = window.setInterval(showNext, 867)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, moveTo])

  return (
    <div
      ref={wrapRef}
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"}
      className="flex w-full min-w-0 flex-col items-center gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <TapReveal
        mode="toggle"
        revealed={revealed}
        onRevealedChange={setRevealed}
        radius={80}
        label="Redacted memo — activate to reveal the unredacted text"
        reveal={<MemoLines redacted={false} />}
      >
        <MemoLines redacted />
      </TapReveal>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {revealed ? "Unredacted under the lens" : "Redacted — press to reveal"}
      </p>
    </div>
  )
}
