import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import {
  participantListFallbackVariants,
  participantListRowVariants,
  participantListVariants,
  type ParticipantListRowVariantProps,
  type ParticipantListVariantProps,
} from "./participant-list.variants"
import type { Participant, ParticipantListProps, ParticipantRole } from "./participant-list.types"

const ROLE_LABEL: Record<ParticipantRole, string> = {
  owner: "Owner",
  admin: "Admin",
  member: "Member",
  guest: "Guest",
}

const ROLE_CLASS: Record<ParticipantRole, string> = {
  owner: "bg-brand/15 text-brand",
  admin: "bg-rx-violet/15 text-rx-violet",
  member: "bg-muted text-muted-foreground",
  guest: "bg-muted/60 text-muted-foreground",
}

function initialsFor(person: Participant): string {
  if (person.initials) return person.initials
  return person.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function ParticipantList({
  participants,
  title,
  emptyLabel = "No participants yet",
  max,
  variant,
  size,
  className,
  children,
  ...props
}: ParticipantListProps & ParticipantListVariantProps) {
  const limit =
    typeof max === "number" && max > 0 ? Math.floor(max) : undefined
  const visible =
    participants && limit !== undefined ? participants.slice(0, limit) : participants
  const hidden = participants && visible ? participants.length - visible.length : 0
  const avatarSize = size === "sm" ? "sm" : "default"
  const rowSize = size as ParticipantListRowVariantProps["size"]

  return (
    <div
      data-slot="participant-list"
      aria-label={title ?? "Participants"}
      className={cn(participantListVariants({ variant, size }), className)}
      {...props}
    >
      {title ? (
        <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-1.5">
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
          <span
            key={participants?.length ?? 0}
            className="font-dotmatrix shrink-0 text-xs text-muted-foreground animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {participants?.length ?? 0}
          </span>
        </div>
      ) : null}
      {children ??
        (visible && visible.length > 0 ? (
          <ul className="s02-list-in flex flex-col" aria-label={title ?? "Participants"}>
            {visible.map((person) => (
              <li
                key={person.name}
                data-slot="participant-list-item"
                className={participantListRowVariants({ size: rowSize })}
              >
                <Avatar size={avatarSize} className="shrink-0">
                  {person.src ? <AvatarImage src={person.src} alt={person.name} /> : null}
                  <AvatarFallback
                    aria-label={person.name}
                    className={participantListFallbackVariants({
                      tone: person.tone ?? "neutral",
                    })}
                  >
                    {initialsFor(person)}
                  </AvatarFallback>
                </Avatar>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-normal text-foreground">{person.name}</span>
                  {person.detail ? (
                    <span className="truncate text-xs font-normal text-muted-foreground">
                      {person.detail}
                    </span>
                  ) : null}
                </span>
                {person.role ? (
                  <Badge
                    variant="outline"
                    data-slot="participant-list-role"
                    className={cn("shrink-0 border-transparent font-normal", ROLE_CLASS[person.role])}
                  >
                    {ROLE_LABEL[person.role]}
                  </Badge>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p data-slot="participant-list-empty" className="px-2 py-2 text-muted-foreground">
            {emptyLabel}
          </p>
        ))}
      {hidden > 0 ? (
        <p
          key={hidden}
          data-slot="participant-list-more"
          className="font-dotmatrix px-2 pt-1 text-xs text-muted-foreground animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          +{hidden} MORE
        </p>
      ) : null}
    </div>
  )
}

export { ParticipantList }
