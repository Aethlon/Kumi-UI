import * as React from "react"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"

function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-group"
      className={cn("flex min-w-0 flex-col gap-4", className)}
      {...props}
    />
  )
}

function Message({
  className,
  align = "start",
  variant = "default",
  onLongPress,
  longPressLabel,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onPointerLeave,
  onKeyDown,
  onClickCapture,
  tabIndex,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  variant?: "default" | "ghost"
  /**
   * Shortcut: fired after a 500ms hold (8px tolerance, Escape cancels).
   * Reveals actions or enters selection in the caller — never deletes.
   * Always keep a visible equivalent (a menu/button) plus the keyboard
   * path: this row accepts Shift+F10 / ContextMenu while focused.
   */
  onLongPress?: () => void
  /** Screen-reader hint read with the row while long press is enabled. */
  longPressLabel?: string
}) {
  const { pressing, threshold, handlers } = useLongPress({
    onLongPress,
    disabled: !onLongPress,
  })

  return (
    <div
      data-slot="message"
      data-align={align}
      data-variant={variant}
      data-pressing={onLongPress && pressing ? true : undefined}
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
        "group/message s02-reveal relative flex w-full min-w-0 items-start gap-2.5 text-sm font-normal data-[align=end]:flex-row-reverse",
        onLongPress &&
          "transition-[background-color] duration-[120ms] ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none data-[pressing=true]:bg-accent/40",
        className
      )}
      {...props}
    >
      {children}
      {onLongPress ? (
        <>
          <span
            aria-hidden
            data-slot="message-hold-progress"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand/70"
            style={{
              transform: `scaleX(${pressing ? 1 : 0})`,
              transition: pressing
                ? `transform ${threshold}ms linear`
                : "transform 120ms var(--ease-snappy)",
            }}
          />
          {longPressLabel ? <span className="sr-only">{longPressLabel}</span> : null}
        </>
      ) : null}
    </div>
  )
}

function MessageAvatar({
  className,
  label,
  children,
  ...props
}: React.ComponentProps<"div"> & { label?: string }) {
  const avatar = (
    <div
      data-slot="message-avatar"
      className={cn(
        "shrink-0 self-start transition-transform duration-200 ease-[var(--ease-snappy)] group-data-[align=end]/message:self-end",
        className
      )}
      {...props}
    >
      <Avatar
        size="sm"
        className="size-8 rounded-lg ring-1 ring-border/40 transition-[box-shadow,transform] duration-200 ease-[var(--ease-snappy)] group-hover/message:ring-ring/40 group-focus-visible/message:ring-ring/40 group-focus-within/message:ring-ring/40"
      >
        <AvatarFallback className="rounded-lg bg-muted font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
          {children}
        </AvatarFallback>
      </Avatar>
    </div>
  )

  if (!label) return avatar

  return (
    <TooltipProvider delay={400}>
      <Tooltip>
        <TooltipTrigger render={avatar} />
        <TooltipContent side="top">{label}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "flex w-full min-w-0 flex-col gap-1.5 wrap-break-word group-data-[align=end]/message:items-end",
        className
      )}
      {...props}
    />
  )
}

function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-header"
      className={cn(
        "flex max-w-full min-w-0 items-center gap-1.5 px-3 text-xs font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover/message:text-foreground/70 group-focus-within/message:text-foreground/70 group-has-data-[variant=ghost]/message:px-0",
        className
      )}
      {...props}
    />
  )
}

function MessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-footer"
      className={cn(
        "flex max-w-full min-w-0 items-center gap-2 px-3 font-dotmatrix text-[0.7rem] text-muted-foreground group-has-data-[variant=ghost]/message:px-0 group-data-[align=end]/message:justify-end",
        className
      )}
      {...props}
    />
  )
}

export {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
}
