import * as React from "react"

import { CommandComposer } from "@kumi/ui/command-composer"

const DRAFTS = [
  "Draft paragraph /summarize ",
  "Draft paragraph /summarize /shorten ",
  "Draft paragraph /summarize /shorten /formal ",
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function CommandComposerExample() {
  const [text, setText] = React.useState(DRAFTS[0] as string)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setText((current) => DRAFTS[(DRAFTS.indexOf(current) + 1) % DRAFTS.length] as string)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full max-w-xl flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <CommandComposer
        label="Run a command"
        value={text}
        onValueChange={(next) => {
          setStopped(true)
          setText(next)
        }}
      />
      <CommandComposer label="Disabled" defaultValue="Locked draft" disabled />
    </div>
  )
}

export default CommandComposerExample
