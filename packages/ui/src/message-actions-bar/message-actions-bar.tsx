import * as React from "react"
import { ArrowBendUpLeftIcon as ArrowBendUpLeft } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"

import { IconButton } from "../icon-button/icon-button"
import { MessageActions } from "../message-actions/message-actions"
import {
  messageActionsBarVariants,
  type MessageActionsBarVariantProps,
} from "./message-actions-bar.variants"
import type { MessageActionsBarProps } from "./message-actions-bar.types"

function MessageActionsBar({
  text,
  onCopy,
  onRegenerate,
  onFeedback,
  onReply,
  revealOnHover = true,
  onLongPress,
  className,
  variant,
  size,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onPointerLeave,
  onKeyDown,
  onClickCapture,
  tabIndex,
  ...props
}: MessageActionsBarProps & MessageActionsBarVariantProps) {
  const [pinnedOpen, setPinnedOpen] = React.useState(false)
  const { pressing, threshold, handlers } = useLongPress({
    onLongPress: () => {
      setPinnedOpen(true)
      onLongPress?.()
    },
    disabled: !onLongPress,
  })

  return (
    <div
      data-slot="message-actions-bar"
      data-pressing={onLongPress && pressing ? true : undefined}
      data-pinned-open={pinnedOpen || undefined}
      role="toolbar"
      aria-label="Message actions bar"
      tabIndex={onLongPress ? (tabIndex ?? 0) : tabIndex}
      onPointerDown={(event) => {
        handlers.onPointerDown(event)
        onPointerDown?.(event)
      }}
      onPointerMove={(event) => {
        handlers.onPointerMove(event)
        onPointerMove?.(event)
      }}
      onPointerUp={(event) => {
        handlers.onPointerUp(event)
        onPointerUp?.(event)
      }}
      onPointerCancel={(event) => {
        handlers.onPointerCancel(event)
        onPointerCancel?.(event)
      }}
      onPointerLeave={(event) => {
        handlers.onPointerLeave(event)
        onPointerLeave?.(event)
      }}
      onKeyDown={(event) => {
        handlers.onKeyDown(event)
        onKeyDown?.(event)
      }}
      onClickCapture={(event) => {
        handlers.onClickCapture(event)
        onClickCapture?.(event)
      }}
      className={cn(
        messageActionsBarVariants({ variant, size }),
        onLongPress && "relative outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        revealOnHover &&
          !pinnedOpen &&
          "md:translate-y-0.5 md:opacity-0 md:group-focus-within/message:translate-y-0 md:group-focus-within/message:opacity-100 md:group-hover/message:translate-y-0 md:group-hover/message:opacity-100",
        className
      )}
      {...props}
    >
      {onReply ? (
        <IconButton
          label="Reply"
          onClick={onReply}
          icon={<ArrowBendUpLeft size={15} weight="light" />}
          className="size-11 text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] sm:size-8"
        />
      ) : null}
      <MessageActions
        text={text}
        onCopy={onCopy}
        onRegenerate={onRegenerate}
        onFeedback={onFeedback}
        revealOnHover={false}
      />
      {onLongPress ? (
        <span
          aria-hidden
          data-slot="message-actions-bar-hold-progress"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand/70"
          style={{
            transform: `scaleX(${pressing ? 1 : 0})`,
            transition: pressing
              ? `transform ${threshold}ms linear`
              : "transform 120ms var(--ease-snappy)",
          }}
        />
      ) : null}
    </div>
  )
}

export { MessageActionsBar }
