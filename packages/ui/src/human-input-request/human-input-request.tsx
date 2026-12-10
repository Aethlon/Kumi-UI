import * as React from "react"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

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
        role="status"
        aria-live="polite"
        className={cn(
          "s02-pop-in flex w-full max-w-md items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5 motion-reduce:animate-none",
          className,
        )}
      >
        <CheckIcon className="s02-check-pop size-4 shrink-0 text-rx-emerald motion-reduce:animate-none" />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
          Sent · <span className="text-foreground">{sent}</span>
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSent(null)}
          className="min-h-11 sm:min-h-7"
        >
          Undo
        </Button>
      </div>
    )
  }

  return (
    <div
      data-slot="human-input-request"
      className={cn(
        "s02-reveal flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] motion-reduce:animate-none",
        className,
      )}
    >
      <p className="text-sm font-normal text-foreground">{prompt}</p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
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
        <div className="flex items-center gap-2 sm:shrink-0">
          {onSkip ? (
            <Button variant="ghost" onClick={onSkip} className="min-h-11 flex-1 sm:min-h-9 sm:flex-initial">
              Skip
            </Button>
          ) : null}
          <Button
            onClick={submit}
            disabled={value.trim().length === 0}
            className="min-h-11 flex-1 transition-opacity duration-150 ease-[var(--ease-snappy)] disabled:opacity-50 motion-reduce:transition-none sm:min-h-9 sm:flex-initial"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  )
}

export { HumanInputRequest }
