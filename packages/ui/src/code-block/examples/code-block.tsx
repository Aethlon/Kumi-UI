import * as React from "react"

import { CodeBlock } from "@kumi/ui/code-block"
import { useDemoValues } from "@kumi/ui/playground"

type CodeBlockValues = { showLineNumbers: boolean; highlight: boolean }

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const HIGHLIGHT_STAGES: number[][] = [[2], [3], [4], []]

export default function CodeBlockDemo() {
  const v = useDemoValues<CodeBlockValues>("code-block")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % HIGHLIGHT_STAGES.length))

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <CodeBlock
        filename="settings.tsx"
        language="tsx"
        showLineNumbers={v.showLineNumbers}
        highlightLines={v.highlight ? (HIGHLIGHT_STAGES[stage] ?? [2]) : []}
        code={'import { Button } from "@kumi/ui/button"\n\nexport function Settings() {\n  return <Button>Save changes</Button>\n}'}
      />
    </div>
  )
}
