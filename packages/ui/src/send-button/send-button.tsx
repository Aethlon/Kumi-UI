import { ArrowUpIcon as ArrowUp } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"

function SendButton({
  state = "send",
  onSend,
  onStop,
  disabled,
  className,
}: {
  state?: "send" | "stop"
  onSend?: () => void
  onStop?: () => void
  disabled?: boolean
  className?: string
}) {
  const streaming = state === "stop"
  const isDisabled = Boolean(disabled) && !streaming

  return (
    <Button
      size="icon"
      data-slot="send-button"
      data-state={state}
      aria-label={streaming ? "Stop generating" : "Send message"}
      aria-disabled={isDisabled || undefined}
      disabled={isDisabled}
      onClick={streaming ? onStop : onSend}
      className={cn(
        "relative size-10 shrink-0 overflow-hidden rounded-full transition-[transform,background-color,color,opacity] duration-200 ease-[var(--ease-snappy)] hover:scale-100 active:scale-[0.98] motion-reduce:transition-none max-sm:min-h-11 max-sm:min-w-11 sm:size-9",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          streaming
            ? "translate-y-2 scale-75 opacity-0"
            : "translate-y-0 scale-100 opacity-100"
        )}
      >
        <ArrowUp size={16} weight="light" />
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          streaming
            ? "translate-y-0 scale-100 opacity-100"
            : "-translate-y-2 scale-75 opacity-0"
        )}
      >
        <span className="size-2.5 rounded-[2px] bg-current" />
      </span>
    </Button>
  )
}

export { SendButton }
