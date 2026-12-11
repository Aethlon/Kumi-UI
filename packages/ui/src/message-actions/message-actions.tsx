import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  CopySimpleIcon as CopySimple,
  ThumbsDownIcon as ThumbsDown,
  ThumbsUpIcon as ThumbsUp,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { IconButton } from "../icon-button/icon-button"
import { Separator } from "../separator/separator"

type MessageFeedback = "good" | "bad" | null

/* Success check that draws itself (stroke-dashoffset, 250ms) instead of
   popping. Under reduced motion the global transition collapse makes the
   final drawn state instant — the end state is identical. */
function DrawnCheck({ className }: { className?: string }) {
  const [drawn, setDrawn] = React.useState(false)

  React.useEffect(() => {
    if (typeof requestAnimationFrame === "function") {
      const frame = requestAnimationFrame(() => setDrawn(true))
      return () => cancelAnimationFrame(frame)
    }
    setDrawn(true)
  }, [])

  return (
    <svg
      data-slot="message-actions-check"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M3 8.5 L6.5 12 L13 4"
        pathLength={1}
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={1}
        strokeDashoffset={drawn ? 0 : 1}
        style={{ transition: "stroke-dashoffset 250ms var(--ease-snappy)" }}
      />
    </svg>
  )
}

/* Press/release polish shared by every action button in the row:
   scale(0.98) + tint over 120ms, back over the snappy token. The ghost
   Button variant pins active:scale-100, so this className wins via cn. */
const ACTION_PRESS =
  "size-11 transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] sm:size-8"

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
  const [copyError, setCopyError] = React.useState(false)
  const [feedback, setFeedback] = React.useState<MessageFeedback>(null)
  const copyHostRef = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  React.useEffect(() => {
    if (!copyError) return
    const timer = window.setTimeout(() => setCopyError(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copyError])

  /* One error shake (<=200ms, never looping) via WAAPI; a no-op where the
     platform lacks Element.animate — the rose tone + label still carry it. */
  React.useEffect(() => {
    if (!copyError) return
    const host = copyHostRef.current
    if (host && typeof host.animate === "function") {
      host.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-3px)" },
          { transform: "translateX(3px)" },
          { transform: "translateX(-2px)" },
          { transform: "translateX(0)" },
        ],
        { duration: 200, iterations: 1, easing: "ease-out" }
      )
    }
  }, [copyError])

  async function copy() {
    setCopyError(false)
    // Only a rejected write is an error; with no Clipboard API at all the
    // parent callback still fires (legacy contract, e.g. insecure contexts).
    if (text && typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        setCopyError(true)
        return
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
      data-copied={copied || undefined}
      data-copy-error={copyError || undefined}
      role="toolbar"
      aria-label="Message actions"
      className={cn(
        "flex items-center gap-0.5 transition-[opacity,translate] duration-200 ease-[var(--ease-smooth)]",
        revealOnHover &&
          "md:translate-y-0.5 md:opacity-0 md:group-focus-within/message:translate-y-0 md:group-focus-within/message:opacity-100 md:group-hover/message:translate-y-0 md:group-hover/message:opacity-100",
        className
      )}
    >
      <span ref={copyHostRef} className="inline-flex">
        <IconButton
          label={copyError ? "Copy failed" : copied ? "Copied" : "Copy"}
          onClick={copy}
          icon={
            copied ? (
              <DrawnCheck className="size-3.5 text-brand" />
            ) : (
              <CopySimple size={15} weight="light" />
            )
          }
          className={cn(
            ACTION_PRESS,
            "text-muted-foreground",
            copyError && "bg-destructive/10 text-destructive hover:text-destructive"
          )}
        />
      </span>
      {onRegenerate ? (
        <IconButton
          label="Regenerate"
          onClick={onRegenerate}
          icon={<ArrowClockwise size={15} weight="light" />}
          className={cn(ACTION_PRESS, "text-muted-foreground")}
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
          ACTION_PRESS,
          "text-muted-foreground",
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
          ACTION_PRESS,
          "text-muted-foreground",
          feedback === "bad" && "bg-muted text-foreground"
        )}
      />
      <span aria-live="polite" className="sr-only">
        {copyError ? "Copy failed. Try again." : copied ? "Copied to clipboard." : ""}
      </span>
    </div>
  )
}

export { MessageActions }
export type { MessageFeedback }
