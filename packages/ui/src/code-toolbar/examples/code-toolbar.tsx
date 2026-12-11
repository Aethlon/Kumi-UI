import * as React from "react"

import { CodeToolbar } from "@kumi/ui/code-toolbar"
import { cn } from "@kumi/utils"

const CODE = "export const easeSnappy = [0.25, 1, 0.5, 1] // eased tween only, never a spring"

const LOOP_MS = 2600

const PHASES = [
  { wrap: false, expanded: false },
  { wrap: true, expanded: false },
  { wrap: true, expanded: true },
  { wrap: false, expanded: true },
] as const

function useReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

export default function CodeToolbarDemo() {
  const [wrap, setWrap] = React.useState(false)
  const [expanded, setExpanded] = React.useState(false)
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % PHASES.length
      const phase = PHASES[stepRef.current]
      if (phase) {
        setWrap(phase.wrap)
        setExpanded(phase.expanded)
      }
    }, LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  return (
    <div
      className="w-full max-w-2xl"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={() => setAuto(false)}
    >
      <div className="overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
        <CodeToolbar code={CODE} wrap={wrap} onWrapChange={setWrap} expanded={expanded} onExpandedChange={setExpanded} />
        <div
          data-open={expanded || undefined}
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            expanded ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <pre className={cn("overflow-x-auto overscroll-x-contain px-4 py-3 font-dotmatrix text-xs leading-relaxed text-foreground", wrap ? "whitespace-pre-wrap break-all" : "whitespace-pre")}>
              {CODE}
              {"\n"}
              {CODE}
            </pre>
          </div>
        </div>
        <p key={`${wrap}:${expanded}`} aria-live="polite" className="s02-overlay-in border-t border-border/35 px-4 py-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          wrap {wrap ? "on" : "off"} · {expanded ? "expanded" : "collapsed"}
        </p>
      </div>
    </div>
  )
}
