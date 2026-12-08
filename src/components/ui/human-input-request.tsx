import * as React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

function HumanInputRequest({
  prompt,
  placeholder = "Type your answer…",
  onSubmit,
  onSkip,
  className,
}: {
  prompt: string
  placeholder?: string
  onSubmit?: (value: string) => void
  onSkip?: () => void
  className?: string
}) {
  const [value, setValue] = React.useState("")
  const [sent, setSent] = React.useState<string | null>(null)

  function submit() {
    const text = value.trim()
    if (!text) return
    setSent(text)
    onSubmit?.(text)
  }

  if (sent !== null) {
    return (
      <div
        data-slot="human-input-request"
        data-state="sent"
        className={cn("flex w-full max-w-md items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5", className)}
      >
        <CheckIcon className="size-4 shrink-0 text-brand" />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
          Sent · <span className="text-foreground">{sent}</span>
        </p>
        <Button variant="ghost" size="sm" onClick={() => setSent(null)}>
          Undo
        </Button>
      </div>
    )
  }

  return (
    <div
      data-slot="human-input-request"
      className={cn("flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <p className="text-sm font-normal text-foreground">{prompt}</p>
      <div className="flex gap-2">
        <Input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") submit()
          }}
          placeholder={placeholder}
          aria-label="Your answer"
          className="min-w-0 flex-1"
        />
        {onSkip ? (
          <Button variant="ghost" onClick={onSkip}>
            Skip
          </Button>
        ) : null}
        <Button onClick={submit} disabled={value.trim().length === 0}>
          Send
        </Button>
      </div>
    </div>
  )
}

export { HumanInputRequest }
