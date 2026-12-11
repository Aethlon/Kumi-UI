import * as React from "react"

import { ConsolePanel, type ConsolePanelLine } from "@kumi/ui/console-panel"

const INITIAL: ConsolePanelLine[] = [
  { type: "command", text: "npm run dev" },
  { type: "output", text: "ready in 412ms — http://localhost:3000" },
]

const LOOP_MS = 2600

const COMMANDS = ["status", "help", "deploy", "nope"] as const

const OUTPUTS: Record<string, string> = {
  help: "commands: help, status, clear",
  status: "dev server running on :3000",
  deploy: "preview deployed — build 412ms",
}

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

export default function ConsolePanelExample() {
  const [lines, setLines] = React.useState<ConsolePanelLine[]>(INITIAL)
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const stepRef = React.useRef(0)

  const append = React.useCallback((input: string) => {
    if (input === "clear") {
      setLines([])
      return
    }
    const known = input in OUTPUTS
    const next: ConsolePanelLine[] = known
      ? [
          { type: "command", text: input },
          { type: "output", text: OUTPUTS[input] ?? "" },
        ]
      : [
          { type: "command", text: input },
          { type: "error", text: "unknown command: " + input },
        ]
    setLines((prev) => (prev.length >= 8 ? [...INITIAL, ...next] : [...prev, ...next]))
  }, [])

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => {
      const command = COMMANDS[stepRef.current % COMMANDS.length]
      stepRef.current += 1
      if (command) append(command)
    }, LOOP_MS)
    return () => window.clearInterval(id)
  }, [append, auto, paused, reduced])

  return (
    <div
      className="w-full max-w-xl"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onSubmitCapture={() => setAuto(false)}
      onClickCapture={(event) => {
        if ((event.target as HTMLElement).closest('button[aria-label="Clear console"]')) setAuto(false)
      }}
    >
      <ConsolePanel lines={lines} promptContext="kumi" onSubmit={append} onClear={() => setLines([])} />
    </div>
  )
}
