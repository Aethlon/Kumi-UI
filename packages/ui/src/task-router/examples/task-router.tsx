import * as React from "react"

import { TaskRouter, type TaskRoutingRule } from "@kumi/ui/task-router"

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

  function toggle(ruleId: string, enabled: boolean, rule: TaskRoutingRule) {
    setRules((current) =>
      current.map((item) => (item.id === ruleId ? { ...item, enabled } : item)),
    )
    setLastToggled(`${rule.name} · ${enabled ? "on" : "off"}`)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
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
