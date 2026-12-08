import * as React from "react"
import { ArrowClockwise, Copy } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { CheckIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

function MessageActions({
  text,
  onCopy,
  onRegenerate,
  className,
}: {
  text?: string
  onCopy?: () => void
  onRegenerate?: () => void
  className?: string
}) {
  const [copied, setCopied] = React.useState(false)
  const [feedback, setFeedback] = React.useState<"good" | "bad" | null>(null)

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

  return (
    <div
      data-slot="message-actions"
      className={cn("flex items-center gap-1", className)}
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy response"}
        className="gap-1.5 text-muted-foreground"
      >
        {copied ? (
          <CheckIcon className="text-brand" />
        ) : (
          <Copy size={16} weight="light" />
        )}
        {copied ? "Copied" : "Copy"}
      </Button>
      {onRegenerate ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={onRegenerate}
          className="gap-1.5 text-muted-foreground"
        >
          <ArrowClockwise size={16} weight="light" />
          Retry
        </Button>
      ) : null}
      <span className="mx-1 h-4 w-px bg-border" aria-hidden />
      <Button
        variant="ghost"
        size="sm"
        aria-pressed={feedback === "good"}
        onClick={() => setFeedback((f) => (f === "good" ? null : "good"))}
        className={cn(
          "text-muted-foreground",
          feedback === "good" && "bg-brand/10 text-brand hover:text-brand",
        )}
      >
        Helpful
      </Button>
      <Button
        variant="ghost"
        size="sm"
        aria-pressed={feedback === "bad"}
        onClick={() => setFeedback((f) => (f === "bad" ? null : "bad"))}
        className={cn(
          "text-muted-foreground",
          feedback === "bad" && "bg-muted text-foreground",
        )}
      >
        Not helpful
      </Button>
    </div>
  )
}

export { MessageActions }
