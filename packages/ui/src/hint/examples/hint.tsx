import * as React from "react"

import { Info } from "@phosphor-icons/react"

import { Hint } from "@kumi/ui/hint"

const STAGES = [
  { plain: false, withIcon: true },
  { plain: true, withIcon: false },
] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function HintExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % STAGES.length))
  const { plain, withIcon } = STAGES[stage]

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="hint-demo-workspace" className="text-sm font-normal text-foreground">
          Workspace name
        </label>
        <input
          id="hint-demo-workspace"
          type="text"
          defaultValue="observatory"
          aria-describedby="hint-demo-note"
          className="h-11 w-full rounded-lg border border-border/35 bg-background px-2.5 text-sm font-normal text-foreground outline-none transition-[border-color,box-shadow] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] placeholder:text-muted-foreground focus-visible:border-border focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:h-9"
        />
        <Hint
          id="hint-demo-note"
          variant={plain ? "plain" : "default"}
          icon={withIcon ? <Info size={14} weight="light" aria-hidden /> : undefined}
        >
          Shown in citations and run headers. Keep it short - long names truncate
          in dense rows.
        </Hint>
      </div>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Icon {withIcon ? "on" : "off"} - tone {plain ? "plain" : "muted"}
      </p>
    </div>
  )
}
