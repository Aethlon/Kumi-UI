import * as React from "react"

import {
  VerticalTabs,
  VerticalTabsContent,
  VerticalTabsList,
  VerticalTabsTrigger,
} from "@kumi/ui/vertical-tabs"

const SECTIONS = {
  overview: {
    title: "Overview",
    body: "Aggregate state across every relay in the workspace.",
    meta: "NODES / 12 — RELAYS / 4",
  },
  activity: {
    title: "Activity",
    body: "The latest operator and system events, newest first.",
    meta: "LAST EVENT / 08:41:32",
  },
  settings: {
    title: "Settings",
    body: "Workspace defaults, access policy and retention windows.",
    meta: "POLICY / STANDARD",
  },
} as const

type Section = keyof typeof SECTIONS
const ORDER: Section[] = ["overview", "activity", "settings"]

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

export function VerticalTabsExample() {
  const [value, setValue] = React.useState<Section>("overview")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % ORDER.length
    setValue(ORDER[stageRef.current]!)
  })

  return (
    <div {...loop} className="w-full max-w-lg min-w-0">
      <VerticalTabs value={value} onValueChange={(next) => setValue(next as Section)} className="w-full max-w-lg">
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-5">
          <VerticalTabsList aria-label="Section" className="shrink-0 sm:w-44">
            {ORDER.map((section) => (
              <VerticalTabsTrigger key={section} value={section}>
                {SECTIONS[section].title}
              </VerticalTabsTrigger>
            ))}
          </VerticalTabsList>
          <div className="min-w-0 flex-1">
            {ORDER.map((section) => (
              <VerticalTabsContent key={section} value={section}>
                <p className="text-sm font-normal text-muted-foreground">{SECTIONS[section].body}</p>
                <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{SECTIONS[section].meta}</p>
              </VerticalTabsContent>
            ))}
          </div>
        </div>
      </VerticalTabs>
    </div>
  )
}

export default VerticalTabsExample
