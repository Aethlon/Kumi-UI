import * as React from "react"

import { CodeArtifact } from "@kumi/ui/code-artifact"

const SNIPPETS = [
  {
    filename: "relay-status.ts",
    version: "V3",
    code: 'export const relay = await kumi.relays.get("relay-07")\nreturn relay.status',
  },
  {
    filename: "relay-status.ts",
    version: "V4",
    code: 'export const relay = await kumi.relays.get("relay-07")\nreturn relay.health',
  },
  {
    filename: "relay-export.ts",
    version: "V1",
    code: 'export const snapshot = await kumi.relays.export("relay-07")\nreturn snapshot.url',
  },
] as const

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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function CodeArtifactDemo() {
  const [index, setIndex] = React.useState(0)
  const snippet = SNIPPETS[index % SNIPPETS.length]
  const loop = useLivingLoop(() =>
    setIndex((current) => (current + 1) % SNIPPETS.length),
  )

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 flex-col gap-2">
      <CodeArtifact
        filename={snippet.filename}
        language="ts"
        version={snippet.version}
        code={snippet.code}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {snippet.filename.toUpperCase()} · {snippet.version} · COPY TO TAKE OVER
      </p>
    </div>
  )
}
