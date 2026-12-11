import * as React from "react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@kumi/ui/command"
import { CommandTrigger } from "@kumi/ui/command-trigger"

const PLACEHOLDERS = ["Search commands…", "Deploy relay…", "Open run dashboard…"]

/* Living preview: a calm autoplay that rotates the trigger's placeholder (the
   visible state of the closed trigger). It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
   prefers-reduced-motion. */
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
    onKeyDown: () => setHandedOver(true),
  }
}

export default function CommandTriggerDemo() {
  const [step, setStep] = React.useState(0)
  const loop = useLivingLoop(() => setStep((value) => (value + 1) % PLACEHOLDERS.length))

  return (
    <div {...loop} className="w-full max-w-sm">
      <CommandTrigger placeholder={PLACEHOLDERS[step]}>
        <Command>
          <CommandInput placeholder="Type a command or search…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Actions">
              <CommandItem>Deploy relay</CommandItem>
              <CommandItem>Pause telemetry</CommandItem>
              <CommandItem>Purge logs</CommandItem>
            </CommandGroup>
            <CommandGroup heading="Navigate">
              <CommandItem>Open run dashboard</CommandItem>
              <CommandItem>View token usage</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandTrigger>
      <p className="pt-3 text-sm font-normal text-muted-foreground">
        Click the field, or press the shortcut shown on it, to open the palette.
      </p>
    </div>
  )
}
