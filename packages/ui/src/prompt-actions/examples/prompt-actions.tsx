import * as React from "react"

import { PromptActions } from "@kumi/ui/prompt-actions"
import { PromptField } from "@kumi/ui/prompt-field"

export default function PromptActionsDemo() {
  const [value, setValue] = React.useState("")
  const [log, setLog] = React.useState<string[]>([])
  const [streaming, setStreaming] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    []
  )

  function submit() {
    const text = value.trim()
    if (!text) return
    setLog((current) => [...current.slice(-2), "ran: " + text])
    setValue("")
    setStreaming(true)
    timer.current = window.setTimeout(() => setStreaming(false), 2200)
  }

  function stop() {
    if (timer.current) window.clearTimeout(timer.current)
    setStreaming(false)
    setLog((current) => [...current.slice(-2), "stopped"])
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <PromptField
          value={value}
          onValueChange={setValue}
          onSubmit={submit}
          streaming={streaming}
        />
        <PromptActions
          canSend={value.trim().length > 0}
          streaming={streaming}
          onSubmit={submit}
          onStop={stop}
          onAttach={() => setLog((current) => [...current.slice(-2), "attach tapped"])}
          className="px-1 pt-1"
        >
          <span className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
            {streaming ? "agent running" : "agent mode"}
          </span>
        </PromptActions>
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {log.length === 0 ? "send runs · stop interrupts" : log[log.length - 1]}
      </p>
    </div>
  )
}
