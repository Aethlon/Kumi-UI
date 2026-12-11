import { ChatsCircleIcon as ChatsCircle } from "@kumi/icons"
import { cn } from "@kumi/utils"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "../avatar/avatar"
import { Button } from "../button/button"
import {
  threadDividerFallbackVariants,
  threadDividerLineVariants,
  threadDividerVariants,
  type ThreadDividerLineVariantProps,
  type ThreadDividerVariantProps,
} from "./thread-divider.variants"
import type { ThreadDividerPerson, ThreadDividerProps } from "./thread-divider.types"

function initialsFor(person: ThreadDividerPerson): string {
  if (person.initials) return person.initials
  return person.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function ThreadDivider({
  label = "Thread",
  replyCount,
  participants,
  maxParticipants = 3,
  lastActive,
  openLabel = "Open",
  onOpen,
  variant,
  size,
  className,
  children,
  ...props
}: ThreadDividerProps & ThreadDividerVariantProps) {
  const lineVariant = variant as ThreadDividerLineVariantProps["variant"]
  const safeReplies = replyCount && replyCount > 0 ? Math.floor(replyCount) : 0
  const limit =
    typeof maxParticipants === "number" && maxParticipants > 0
      ? Math.floor(maxParticipants)
      : undefined
  const visible =
    participants && limit !== undefined ? participants.slice(0, limit) : participants
  const hidden = participants && visible ? participants.length - visible.length : 0
  const replyText =
    safeReplies > 0
      ? `${safeReplies} ${safeReplies === 1 ? "reply" : "replies"}`
      : "No replies yet"
  const accessible = [
    label,
    replyText,
    participants?.length ? `${participants.length} participants` : null,
    lastActive ? `Last active ${lastActive}` : null,
  ]
    .filter(Boolean)
    .join(", ")

  return (
    <div
      data-slot="thread-divider"
      data-replies={safeReplies}
      data-participants={participants?.length ?? undefined}
      role="separator"
      aria-label={accessible}
      className={cn(threadDividerVariants({ variant, size }), className)}
      {...props}
    >
      <span aria-hidden className={threadDividerLineVariants({ variant: lineVariant })} />
      <span
        data-slot="thread-divider-pill"
        className="inline-flex min-w-0 max-w-full shrink items-center gap-2 rounded-full border border-border/35 bg-card px-2.5 py-1"
      >
        <ChatsCircle size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
        <span className="flex min-w-0 items-center gap-1.5">
          <span className="truncate">{children ?? label}</span>
          <span aria-hidden className="shrink-0 text-muted-foreground">
            ·
          </span>
          <span
            key={replyText}
            className="shrink-0 text-muted-foreground tabular-nums animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {replyText}
          </span>
        </span>
        {visible && visible.length > 0 ? (
          <AvatarGroup aria-label={`${participants?.length ?? 0} participants`} className="shrink-0">
            {visible.map((person) => (
              <Avatar key={person.name} size="sm">
                {person.src ? <AvatarImage src={person.src} alt={person.name} /> : null}
                <AvatarFallback
                  aria-label={person.name}
                  className={threadDividerFallbackVariants({ tone: person.tone ?? "neutral" })}
                >
                  {initialsFor(person)}
                </AvatarFallback>
              </Avatar>
            ))}
            {hidden > 0 ? (
              <AvatarGroupCount aria-label={`${hidden} more participants`} className="font-dotmatrix text-xs">
                +{hidden}
              </AvatarGroupCount>
            ) : null}
          </AvatarGroup>
        ) : null}
        {lastActive ? (
          <span className="font-dotmatrix hidden shrink-0 text-xs text-muted-foreground min-[480px]:inline">
            {lastActive}
          </span>
        ) : null}
        {onOpen ? (
          <Button
            type="button"
            size="xs"
            variant="ghost"
            aria-label={`${openLabel} thread ${label}`}
            onClick={onOpen}
            className="shrink-0"
          >
            {openLabel}
          </Button>
        ) : null}
      </span>
      <span aria-hidden className={threadDividerLineVariants({ variant: lineVariant })} />
    </div>
  )
}

export { ThreadDivider }
