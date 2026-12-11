import { CheckIcon as Check, ChecksIcon as Checks } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "../avatar/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"

type ReadReceiptStatus = "sent" | "delivered" | "seen"

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function ReadReceipts({
  status,
  time,
  seenBy,
  maxAvatars = 3,
  className,
}: {
  status: ReadReceiptStatus
  time?: string
  /** People who read the message; renders a stacked avatar group. */
  seenBy?: string[]
  maxAvatars?: number
  className?: string
}) {
  const people = seenBy ?? []
  const shown = people.slice(0, maxAvatars)
  const overflow = people.length - shown.length
  const label = `Message ${status}${people.length ? ` by ${people.join(", ")}` : ""}`

  return (
    <span
      data-slot="read-receipts"
      data-status={status}
      role="status"
      aria-label={label}
      className={cn("inline-flex min-w-0 items-center gap-2", className)}
    >
      {time ? (
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {time}
        </span>
      ) : null}
      {shown.length > 0 ? (
        <TooltipProvider delay={300}>
          <Tooltip>
            <TooltipTrigger
              render={
                <AvatarGroup
                  aria-hidden
                  className="-space-x-1.5 *:data-[slot=avatar]:size-5 *:data-[slot=avatar]:ring-2"
                />
              }
            >
              {shown.map((name, index) => (
                <Avatar
                  key={name}
                  size="sm"
                  className="s02-check-pop size-5"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <AvatarFallback className="bg-muted font-dotmatrix text-[0.55rem] text-muted-foreground">
                    {initials(name)}
                  </AvatarFallback>
                </Avatar>
              ))}
              {overflow > 0 ? (
                <AvatarGroupCount className="size-5 font-dotmatrix text-[0.55rem]">
                  +{overflow}
                </AvatarGroupCount>
              ) : null}
            </TooltipTrigger>
            <TooltipContent side="top">Seen by {people.join(", ")}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : null}
      <span
        key={status}
        aria-hidden
        className="s02-pop-in inline-flex shrink-0 items-center"
      >
        {status === "sent" ? (
          <Check size={14} weight="light" className="text-muted-foreground" />
        ) : (
          <Checks
            size={14}
            weight="light"
            className={status === "seen" ? "text-brand" : "text-muted-foreground"}
          />
        )}
      </span>
      <span
        data-slot="read-receipts-status-word"
        className="shrink-0 text-xs font-normal text-muted-foreground capitalize"
      >
        {status}
      </span>
    </span>
  )
}

export { ReadReceipts }
export type { ReadReceiptStatus }
