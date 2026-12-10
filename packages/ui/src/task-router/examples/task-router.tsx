import * as React from "react"

import { TaskRouter, type TaskRoutingRule } from "@kumi/ui/task-router"

/* Living demo: one calm state change every 2.6s, paused on hover/focus and
   handed over for good once the user interacts. Off under reduced motion. */
function useLivingDemo(tick: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  React.useEffect(() => {
    if (reduced || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), delay)
    return () => window.clearInterval(timer)
  }, [delay, handedOver, paused, reduced])
  return {
    status: handedOver ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "on",
    handOver: () => setHandedOver(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

const INITIAL_RULES: TaskRoutingRule[] = [
  {
    id: "docs",
    name: "Docs to Archivist",
    condition: "path ends with .mdx",
    destination: "Archivist",
    matched: "128 today",
  },
  {
    id: "tests",
    name: "Failures to Reviewer",
    condition: "task type is test-fix",
    destination: "Reviewer",
    matched: "17 today",
  },
  {
    id: "deploy",
    name: "Deploys to Builder",
    condition: "label is deploy",
    destination: "Builder",
    matched: "3 today",
    enabled: false,
  },
]

export default function TaskRouterExample() {
  const [rules, setRules] = React.useState(INITIAL_RULES)
  const [lastToggled, setLastToggled] = React.useState("")

  const living = useLivingDemo(() =>
    setRules((current) =>
      current.map((rule) =>
        rule.id === "deploy" ? { ...rule, enabled: !(rule.enabled ?? true) } : rule,
      ),
    ),
  )

  const toggle = (ruleId: string, enabled: boolean, rule: TaskRoutingRule) => {
    living.handOver()
    setRules((current) =>
      current.map((item) => (item.id === ruleId ? { ...item, enabled } : item)),
    )
    setLastToggled(`${rule.name} · ${enabled ? "on" : "off"}`)
  }

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <TaskRouter rules={rules} onToggleRule={toggle} />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {lastToggled || "First match wins"}
      </p>
    </div>
  )
}
