import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import {
  presenceListDotVariants,
  presenceListFallbackVariants,
  presenceListRowVariants,
  presenceListVariants,
  type PresenceListRowVariantProps,
  type PresenceListVariantProps,
} from "./presence-list.variants"
import type { PresenceListProps, PresencePerson, PresenceStatus } from "./presence-list.types"

const STATUS_LABEL: Record<PresenceStatus, string> = {
  online: "Online",
  away: "Away",
  busy: "Busy",
  offline: "Offline",
}

const STATUS_ORDER: PresenceStatus[] = ["online", "away", "busy", "offline"]

function initialsFor(person: PresencePerson): string {
  if (person.initials) return person.initials
  return person.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function PresenceList({
  people,
  title = "Presence",
  emptyLabel = "No one here yet",
  hideCounts = false,
  variant,
  size,
  className,
  children,
  ...props
}: PresenceListProps & PresenceListVariantProps) {
  const all = people ?? []
  const counts = STATUS_ORDER.map((status) => ({
    status,
    count: all.filter((person) => person.status === status).length,
  })).filter((entry) => entry.count > 0)
  const summary = counts.map((entry) => `${entry.count} ${entry.status}`).join(" · ")

  return (
    <div
      data-slot="presence-list"
      aria-label={title}
      className={cn(presenceListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-1.5">
        <span className="truncate text-sm font-normal text-foreground">{title}</span>
        {!hideCounts && summary ? (
          <span
            key={summary}
            className="font-dotmatrix min-w-0 truncate text-xs text-muted-foreground animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {summary.toUpperCase()}
          </span>
        ) : null}
      </div>
      {children ?? (
        all.length > 0 ? (
          <ul className="s02-list-in flex flex-col" aria-label={title}>
            {all.map((person) => (
              <li
                key={person.name}
                data-slot="presence-list-item"
                data-status={person.status}
                className={cn(
                  presenceListRowVariants({ size: size as PresenceListRowVariantProps["size"] }),
                  person.status === "offline" && "opacity-70",
                )}
              >
                <span className="relative shrink-0">
                  <Avatar size={size === "sm" ? "sm" : "default"}>
                    {person.src ? <AvatarImage src={person.src} alt={person.name} /> : null}
                    <AvatarFallback
                      aria-label={person.name}
                      className={presenceListFallbackVariants({ tone: person.tone ?? "neutral" })}
                    >
                      {initialsFor(person)}
                    </AvatarFallback>
                  </Avatar>
                  <span
                    aria-hidden
                    data-slot="presence-list-dot"
                    className={presenceListDotVariants({ status: person.status })}
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-normal text-foreground">{person.name}</span>
                  <span className="truncate text-xs font-normal text-muted-foreground">
                    {person.activity ?? STATUS_LABEL[person.status]}
                  </span>
                </span>
                <span className="sr-only">{STATUS_LABEL[person.status]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p data-slot="presence-list-empty" className="px-2 py-2 text-muted-foreground">
            {emptyLabel}
          </p>
        )
      )}
    </div>
  )
}

export { PresenceList }
