import * as React from "react"

import {
  UnderlineTabs,
  UnderlineTabsContent,
  UnderlineTabsList,
  UnderlineTabsTrigger,
} from "@kumi/ui/underline-tabs"

const VIEWS = {
  overview: {
    body: "Aggregate state across every relay in the workspace.",
    meta: "NODES / 12 — RELAYS / 4",
  },
  runs: {
    body: "Recent workflow runs with their terminal states.",
    meta: "RUNS / 48 — FAILED / 1",
  },
  logs: {
    body: "Operator and system events, newest first.",
    meta: "LAST EVENT / 08:41:32",
  },
} as const

type View = keyof typeof VIEWS
const ORDER: View[] = ["overview", "runs", "logs"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
    onKeyDownCapture: () => setHandedOver(true),
  }
}

export function UnderlineTabsExample() {
  const [value, setValue] = React.useState<View>("overview")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % ORDER.length
    setValue(ORDER[stageRef.current]!)
  })

  return (
    <div {...loop} className="w-full max-w-md min-w-0">
      <UnderlineTabs value={value} onValueChange={(next) => setValue(next as View)} className="max-w-md">
        <UnderlineTabsList aria-label="Dashboard">
          <UnderlineTabsTrigger value="overview">Overview</UnderlineTabsTrigger>
          <UnderlineTabsTrigger value="runs">Runs</UnderlineTabsTrigger>
          <UnderlineTabsTrigger value="logs">Logs</UnderlineTabsTrigger>
        </UnderlineTabsList>
        {(Object.entries(VIEWS) as Array<[View, (typeof VIEWS)[View]]>).map(([view, copy]) => (
          <UnderlineTabsContent key={view} value={view} className="mt-5">
            <p className="text-sm font-normal text-muted-foreground">{copy.body}</p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{copy.meta}</p>
          </UnderlineTabsContent>
        ))}
      </UnderlineTabs>
    </div>
  )
}

export default UnderlineTabsExample
