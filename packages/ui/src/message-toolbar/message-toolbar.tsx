import * as React from "react"
import {
  ArrowBendUpLeftIcon as ArrowBendUpLeft,
  CopySimpleIcon as CopySimple,
  ShareIcon as Share,
  SmileyIcon as Smiley,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { messageToolbarVariants, type MessageToolbarVariantProps } from "./message-toolbar.variants"
import type { MessageToolbarProps } from "./message-toolbar.types"

/* Success check that draws itself (stroke-dashoffset, 250ms). Under reduced
   motion the global transition collapse makes the drawn end state instant. */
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
      data-slot="message-toolbar-check"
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

function ToolbarAction({
  label,
  onClick,
  children,
  className,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "min-h-11 transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] sm:min-h-7",
        className
      )}
    >
      {children}
      <span className="hidden sm:inline">{label}</span>
    </Button>
  )
}

function MessageToolbar({
  label,
  copyText,
  onReply,
  onCopy,
  onReact,
  onForward,
  children,
  className,
  variant,
  size,
  ...props
}: MessageToolbarProps & MessageToolbarVariantProps) {
  const [copied, setCopied] = React.useState(false)
  const [copyError, setCopyError] = React.useState(false)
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

  /* One error shake (<=200ms, never looping) via WAAPI where available; the
     rose tone + "Copy failed" label carry the state everywhere. */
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
    if (copyText && typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(copyText)
      } catch {
        setCopyError(true)
        return
      }
    }
    onCopy?.()
    setCopied(true)
  }

  return (
    <div
      data-slot="message-toolbar"
      data-copied={copied || undefined}
      data-copy-error={copyError || undefined}
      role="toolbar"
      aria-label={label ?? "Message toolbar"}
      className={cn(messageToolbarVariants({ variant, size }), className)}
      {...props}
    >
      {label ? (
        <span className="mr-1 min-w-0 truncate font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
          {label}
        </span>
      ) : null}
      {onReply ? (
        <ToolbarAction label="Reply" onClick={onReply}>
          <ArrowBendUpLeft size={15} weight="light" aria-hidden />
        </ToolbarAction>
      ) : null}
      {onCopy ? (
        <span ref={copyHostRef} className="inline-flex">
          <ToolbarAction
            label={copyError ? "Copy failed" : copied ? "Copied" : "Copy"}
            onClick={copy}
            className={cn(
              copyError && "bg-destructive/10 text-destructive hover:text-destructive"
            )}
          >
            {copied ? (
              <DrawnCheck className="size-4 text-brand" />
            ) : (
              <CopySimple size={15} weight="light" aria-hidden />
            )}
          </ToolbarAction>
        </span>
      ) : null}
      {onReact ? (
        <ToolbarAction label="React" onClick={onReact}>
          <Smiley size={15} weight="light" aria-hidden />
        </ToolbarAction>
      ) : null}
      {onForward ? (
        <ToolbarAction label="Forward" onClick={onForward}>
          <Share size={15} weight="light" aria-hidden />
        </ToolbarAction>
      ) : null}
      {children ? <span className="ml-auto flex items-center gap-1">{children}</span> : null}
      <span aria-live="polite" className="sr-only">
        {copyError ? "Copy failed. Try again." : copied ? "Copied to clipboard." : ""}
      </span>
    </div>
  )
}

export { MessageToolbar }
