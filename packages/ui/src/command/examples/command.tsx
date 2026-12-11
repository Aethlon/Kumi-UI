import * as React from "react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@kumi/ui/command"

const VALUES = ["deploy-relay", "pause-telemetry", "purge-logs", "delete-relay"] as const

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

export default function CommandDemo() {
  const [selected, setSelected] = React.useState<string>(VALUES[0])
  const [last, setLast] = React.useState("none")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % VALUES.length
    setSelected(VALUES[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <Command
        value={selected}
        onValueChange={setSelected}
        className="w-full rounded-2xl bg-popover shadow-[var(--shadow-surface)]"
      >
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Actions">
            <CommandItem value={VALUES[0]} onSelect={() => setLast("deploy-relay")}>
              Deploy relay
            </CommandItem>
            <CommandItem value={VALUES[1]} onSelect={() => setLast("pause-telemetry")}>
              Pause telemetry
            </CommandItem>
            <CommandItem value={VALUES[2]} onSelect={() => setLast("purge-logs")}>
              Purge logs
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Danger">
            <CommandItem value={VALUES[3]} onSelect={() => setLast("delete-relay")}>
              Delete relay
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {selected.toUpperCase()} · LAST / {last.toUpperCase()}
      </p>
    </div>
  )
}
