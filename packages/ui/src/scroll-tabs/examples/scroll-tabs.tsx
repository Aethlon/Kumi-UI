import * as React from "react"

import {
  ScrollTabs,
  ScrollTabsContent,
  ScrollTabsList,
  ScrollTabsTrigger,
} from "@kumi/ui/scroll-tabs"

const SECTIONS = [
  { value: "overview", label: "Overview", body: "Aggregate state across every relay.", meta: "NODES / 12" },
  { value: "runs", label: "Runs", body: "Recent workflow runs and terminal states.", meta: "RUNS / 48" },
  { value: "logs", label: "Logs", body: "Operator and system events, newest first.", meta: "LAST / 08:41" },
  { value: "alerts", label: "Alerts", body: "Active alerts needing acknowledgement.", meta: "ACTIVE / 2" },
  { value: "deployments", label: "Deployments", body: "Release history per environment.", meta: "BUILDS / 214" },
  { value: "integrations", label: "Integrations", body: "Connected providers and webhook routes.", meta: "CONNECTED / 5" },
  { value: "billing", label: "Billing", body: "Plan usage and invoice history.", meta: "PLAN / TEAM" },
  { value: "settings", label: "Settings", body: "Workspace defaults and access policy.", meta: "POLICY / STD" },
] as const

/* Living preview: calm 2.6s autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, static under
   prefers-reduced-motion, timers cleaned up on unmount. */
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
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function ScrollTabsExample() {
  const [value, setValue] = React.useState<string>("overview")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % SECTIONS.length
    setValue(SECTIONS[stageRef.current].value)
  })

  return (
    <div {...loop}>
      <ScrollTabs
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") setValue(next)
        }}
        className="w-full max-w-xs"
      >
        <ScrollTabsList aria-label="Console section">
          {SECTIONS.map((section) => (
            <ScrollTabsTrigger key={section.value} value={section.value}>
              {section.label}
            </ScrollTabsTrigger>
          ))}
        </ScrollTabsList>
        {SECTIONS.map((section) => (
          <ScrollTabsContent key={section.value} value={section.value} className="mt-5">
            <p className="text-sm font-normal text-muted-foreground">{section.body}</p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{section.meta}</p>
          </ScrollTabsContent>
        ))}
      </ScrollTabs>
    </div>
  )
}

export default ScrollTabsExample
