import { useEffect, useRef, useState } from "react"

import { SkipLink } from "@kumi/ui/skip-link"
import { Button } from "@kumi/ui/button"

/* Living preview: calm autoplay of the primary state. Pauses on hover/focus,
   hands over permanently on the first interaction, static under reduced
   motion. */
function useCalmLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? true
      : !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  useEffect(() => {
    if (paused || held || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, held, reduced, intervalMs])

  return {
    "data-autoplay": held ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onPointerDownCapture: () => setHeld(true),
    onKeyDownCapture: () => setHeld(true),
  } as const
}

type Variant = "default" | "quiet"

export default function SkipLinkExample() {
  const [variant, setVariant] = useState<Variant>("default")
  const [showTarget, setShowTarget] = useState(true)
  const loop = useCalmLoop(() => {
    setVariant((value) => (value === "default" ? "quiet" : "default"))
    setShowTarget((value) => !value)
  })

  return (
    <div {...loop} className="relative grid w-full max-w-xl gap-4 p-4">
      <SkipLink variant={variant} href="#demo-main" />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant={variant === "default" ? "default" : "outline"}
          size="sm"
          aria-pressed={variant === "default"}
          onClick={() => setVariant("default")}
        >
          Default
        </Button>
        <Button
          variant={variant === "quiet" ? "default" : "outline"}
          size="sm"
          aria-pressed={variant === "quiet"}
          onClick={() => setVariant("quiet")}
        >
          Quiet
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setShowTarget((value) => !value)}>
          {showTarget ? "Remove target" : "Restore target"}
        </Button>
      </div>
      <p className="text-sm font-normal text-muted-foreground">
        Press <span className="font-dotmatrix text-foreground">Tab</span> until the skip link
        appears, then press <span className="font-dotmatrix text-foreground">Enter</span>. Focus
        lands on the main region below.
      </p>
      <div
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Variant / {variant} - target / {showTarget ? "present" : "removed"}
      </div>
      {showTarget ? (
        <main
          id="demo-main"
          tabIndex={-1}
          data-slot="skip-link-demo-main"
          className="flex min-h-16 items-center rounded-lg border border-border/35 bg-muted/50 p-4 text-sm font-normal outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
        >
          Main content region (id=&quot;demo-main&quot;)
        </main>
      ) : (
        <p className="flex min-h-16 items-center rounded-lg border border-dashed border-border/35 p-4 font-dotmatrix text-xs text-muted-foreground">
          TARGET REMOVED
        </p>
      )}
    </div>
  )
}
