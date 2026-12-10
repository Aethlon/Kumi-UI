import * as React from "react"

import { PromptField } from "@kumi/ui/prompt-field"

export default function PromptFieldDemo() {
  const [value, setValue] = React.useState("")
  const [runs, setRuns] = React.useState<string[]>([])
  const [streaming, setStreaming] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    []
  )

  function submit(text: string) {
    setRuns((current) => [...current.slice(-2), text])
    setValue("")
    setStreaming(true)
    timer.current = window.setTimeout(() => setStreaming(false), 2000)
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <PromptField
          value={value}
          onValueChange={setValue}
          onSubmit={submit}
          streaming={streaming}
          maxLength={4000}
        />
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {streaming
          ? "streaming · enter is paused"
          : runs.length === 0
            ? "idle · enter runs the prompt"
            : "last run: " + runs[runs.length - 1]}
      </p>
    </div>
  )
}
