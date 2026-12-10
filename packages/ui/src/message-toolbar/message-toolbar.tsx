import * as React from "react"
import { ArrowBendUpLeft, Check, CopySimple, Share, Smiley } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { messageToolbarVariants, type MessageToolbarVariantProps } from "./message-toolbar.variants"
import type { MessageToolbarProps } from "./message-toolbar.types"

function ToolbarAction({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Button type="button" variant="ghost" size="sm" aria-label={label} onClick={onClick}>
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

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    if (copyText) {
      try {
        await navigator.clipboard.writeText(copyText)
      } catch {
        /* clipboard unavailable */
      }
    }
    onCopy?.()
    setCopied(true)
  }

  return (
    <div
      data-slot="message-toolbar"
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
        <ToolbarAction label={copied ? "Copied" : "Copy"} onClick={copy}>
          {copied ? (
            <Check size={15} weight="light" className="text-brand" aria-hidden />
          ) : (
            <CopySimple size={15} weight="light" aria-hidden />
          )}
        </ToolbarAction>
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
    </div>
  )
}

export { MessageToolbar }
