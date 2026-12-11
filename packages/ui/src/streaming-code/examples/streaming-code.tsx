import * as React from "react"

import { Button } from "@kumi/ui/button"
import { StreamingCode } from "@kumi/ui/streaming-code"

const SNIPPETS = {
  typescript: {
    language: "typescript",
    code: "function greet(name: string) {\n  return `Hello, ${name}`\n}\n\ngreet(\"Kumi\")",
  },
  python: {
    language: "python",
    code: "def greet(name):\n    return f\"Hello, {name}\"\n\nprint(greet(\"Kumi\"))",
  },
} as const

type SnippetKey = keyof typeof SNIPPETS

const KEYS = Object.keys(SNIPPETS) as SnippetKey[]

/* Living preview: re-stream the snippet on a calm beat. It pauses on hover or
   focus, hands over permanently on the first interaction, and stays static
   under prefers-reduced-motion (the buttons still drive it by hand). */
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function StreamingCodeExample() {
  const [key, setKey] = React.useState<SnippetKey>("typescript")
  const snippet = SNIPPETS[key]
  const loop = useLivingLoop(() => {
    setKey((current) => KEYS[(KEYS.indexOf(current) + 1) % KEYS.length] ?? "typescript")
  })

  return (
    <div {...loop} data-snippet={key} className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <StreamingCode code={snippet.code} language={snippet.language} />
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Snippet language">
        {KEYS.map((entry) => (
          <Button
            key={entry}
            size="sm"
            variant={key === entry ? "secondary" : "ghost"}
            aria-pressed={key === entry}
            onClick={() => setKey(entry)}
          >
            {entry === "typescript" ? "TypeScript" : "Python"}
          </Button>
        ))}
      </div>
    </div>
  )
}

export default StreamingCodeExample
