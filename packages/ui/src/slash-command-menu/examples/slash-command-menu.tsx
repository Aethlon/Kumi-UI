import * as React from "react"

import { SlashCommandMenu } from "@kumi/ui/slash-command-menu"

const SETS = [
  [
    { id: "deploy", label: "Deploy relay", description: "Ship current build", shortcut: "⌘D" },
    { id: "test", label: "Run tests", description: "Full suite" },
    { id: "compact", label: "Compact context", description: "Summarize older turns" },
  ],
  [
    { id: "deploy", label: "Deploy relay", description: "Ship current build", shortcut: "⌘D" },
    { id: "compact", label: "Compact context", description: "Summarize older turns" },
  ],
  [
    { id: "test", label: "Run tests", description: "Full suite" },
    { id: "deploy", label: "Deploy relay", description: "Ship current build", shortcut: "⌘D" },
  ],
]

/* Living preview: refreshes the command list on a calm cadence so filtering,
   highlight and stagger are visible. It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
   prefers-reduced-motion. */
export default function SlashCommandMenuDemo() {
  const [setIndex, setSetIndex] = React.useState(0)
  const [picked, setPicked] = React.useState<string[]>([])
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => {
      setSetIndex((index) => (index + 1) % SETS.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion])

  return (
    <div
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"}
      className="flex w-full max-w-sm flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <SlashCommandMenu
        key={setIndex}
        commands={SETS[setIndex]}
        onSelect={(command) => setPicked((current) => [command.id, ...current].slice(0, 3))}
      />
      <p className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {picked.length ? `picked · ${picked.join(" · ")}` : "type to filter · ↑↓ to move · enter to run"}
      </p>
    </div>
  )
}
