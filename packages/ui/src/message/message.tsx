import * as React from "react"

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
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  variant?: "default" | "ghost"
}) {
  return (
    <div
      data-slot="message"
      data-align={align}
      data-variant={variant}
      className={cn(
        "group/message s02-reveal relative flex w-full min-w-0 items-start gap-2.5 text-sm font-normal data-[align=end]:flex-row-reverse",
        className
      )}
      {...props}
    />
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
        className="size-8 rounded-lg ring-1 ring-border/40 transition-[box-shadow,transform] duration-200 ease-[var(--ease-snappy)] group-hover/message:ring-ring/40"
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
        "flex max-w-full min-w-0 items-center gap-1.5 px-3 text-xs font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover/message:text-foreground/70 group-has-data-[variant=ghost]/message:px-0",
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
