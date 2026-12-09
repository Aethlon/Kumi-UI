import * as React from "react"
import {
  ArrowClockwise,
  CopySimple,
  ThumbsDown,
  ThumbsUp,
} from "@phosphor-icons/react"

import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { IconButton } from "../icon-button/icon-button"
import { Separator } from "../separator/separator"

type MessageFeedback = "good" | "bad" | null

function MessageActions({
  text,
  onCopy,
  onRegenerate,
  onFeedback,
  revealOnHover = true,
  className,
}: {
  text?: string
  onCopy?: () => void
  onRegenerate?: () => void
  onFeedback?: (feedback: MessageFeedback) => void
  /** Fade the row in when the parent `Message` is hovered or focused. */
  revealOnHover?: boolean
  className?: string
}) {
  const [copied, setCopied] = React.useState(false)
  const [feedback, setFeedback] = React.useState<MessageFeedback>(null)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    if (text) {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        /* clipboard unavailable */
      }
    }
    onCopy?.()
    setCopied(true)
  }

  function toggleFeedback(next: Exclude<MessageFeedback, null>) {
    const value = feedback === next ? null : next
    setFeedback(value)
    onFeedback?.(value)
  }

  return (
    <div
      data-slot="message-actions"
      role="toolbar"
      aria-label="Message actions"
      className={cn(
        "flex items-center gap-0.5 transition-[opacity,translate] duration-200 ease-[var(--ease-smooth)]",
        revealOnHover &&
          "md:translate-y-0.5 md:opacity-0 md:group-focus-within/message:translate-y-0 md:group-focus-within/message:opacity-100 md:group-hover/message:translate-y-0 md:group-hover/message:opacity-100",
        className
      )}
    >
      <IconButton
        label={copied ? "Copied" : "Copy"}
        onClick={copy}
        icon={
          copied ? (
            <CheckIcon className="s02-check-pop size-3.5 text-brand" />
          ) : (
            <CopySimple size={15} weight="light" />
          )
        }
        className="size-10 text-muted-foreground sm:size-8"
      />
      {onRegenerate ? (
        <IconButton
          label="Regenerate"
          onClick={onRegenerate}
          icon={<ArrowClockwise size={15} weight="light" />}
          className="size-10 text-muted-foreground sm:size-8"
        />
      ) : null}
      <Separator
        orientation="vertical"
        className="mx-0.5 h-4 self-center bg-border/40"
      />
      <IconButton
        label="Helpful"
        pressed={feedback === "good"}
        onClick={() => toggleFeedback("good")}
        icon={
          <ThumbsUp
            size={15}
            weight={feedback === "good" ? "regular" : "light"}
            className={cn(feedback === "good" && "s02-check-pop")}
          />
        }
        className={cn(
          "size-10 text-muted-foreground sm:size-8",
          feedback === "good" && "bg-brand/10 text-brand hover:text-brand"
        )}
      />
      <IconButton
        label="Not helpful"
        pressed={feedback === "bad"}
        onClick={() => toggleFeedback("bad")}
        icon={
          <ThumbsDown
            size={15}
            weight={feedback === "bad" ? "regular" : "light"}
            className={cn(feedback === "bad" && "s02-check-pop")}
          />
        }
        className={cn(
          "size-10 text-muted-foreground sm:size-8",
          feedback === "bad" && "bg-muted text-foreground"
        )}
      />
    </div>
  )
}

export { MessageActions }
export type { MessageFeedback }
