import { ArrowUp } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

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
  return (
    <Button
      size="icon"
      aria-label={streaming ? "Stop generating" : "Send message"}
      disabled={disabled && !streaming}
      onClick={streaming ? onStop : onSend}
      className={cn("shrink-0", className)}
    >
      {streaming ? (
        <span aria-hidden className="size-2.5 rounded-[2px] bg-current" />
      ) : (
        <ArrowUp size={16} weight="light" />
      )}
    </Button>
  )
}

export { SendButton }
