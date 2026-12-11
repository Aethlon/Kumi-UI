import * as React from "react"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Switch } from "../switch/switch"
import {
  onlineListDotVariants,
  onlineListFallbackVariants,
  onlineListRowVariants,
  onlineListVariants,
  type OnlineListRowVariantProps,
  type OnlineListVariantProps,
} from "./online-list.variants"
import type { OnlineListProps, OnlinePerson } from "./online-list.types"

function initialsFor(person: OnlinePerson): string {
  if (person.initials) return person.initials
  return person.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function OnlineList({
  people,
  title = "Online now",
  showOffline,
  defaultShowOffline = false,
  onShowOfflineChange,
  showOfflineLabel = "Show offline",
  emptyLabel = "No one is online right now",
  variant,
  size,
  className,
  children,
  id,
  ...props
}: OnlineListProps & OnlineListVariantProps) {
  const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const switchId = `${id ?? "online-list"}-${reactId}-show-offline`
  const [internalShowOffline, setInternalShowOffline] = React.useState(defaultShowOffline)
  const showOfflineNow = showOffline ?? internalShowOffline

  function handleShowOffline(next: boolean) {
    if (showOffline === undefined) setInternalShowOffline(next)
    onShowOfflineChange?.(next)
  }

  const all = people ?? []
  const onlineCount = all.filter((person) => person.online).length
  const visible = showOfflineNow ? all : all.filter((person) => person.online)
  const toggleId = `${switchId}-label`

  return (
    <div
      data-slot="online-list"
      id={id}
      aria-label={title}
      className={cn(onlineListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-1.5">
        <span className="truncate text-sm font-normal text-foreground">{title}</span>
        <span
          key={`${onlineCount}/${all.length}`}
          className="font-dotmatrix shrink-0 text-xs text-muted-foreground animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          {onlineCount}/{all.length} ONLINE
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 px-2 pb-1.5">
        <label id={toggleId} htmlFor={switchId} className="min-w-0 truncate text-xs font-normal text-muted-foreground">
          {showOfflineLabel}
        </label>
        <Switch
          id={switchId}
          aria-labelledby={toggleId}
          checked={showOfflineNow}
          onCheckedChange={handleShowOffline}
          size="sm"
          className="shrink-0"
        />
      </div>
      {children ?? (
        visible.length > 0 ? (
          <ul className="s02-list-in flex flex-col" aria-label={title}>
            {visible.map((person) => (
              <li
                key={person.name}
                data-slot="online-list-item"
                data-online={person.online || undefined}
                className={cn(
                  onlineListRowVariants({ size: size as OnlineListRowVariantProps["size"] }),
                  !person.online && "opacity-70",
                )}
              >
                <span className="relative shrink-0">
                  <Avatar size={size === "sm" ? "sm" : "default"}>
                    {person.src ? <AvatarImage src={person.src} alt={person.name} /> : null}
                    <AvatarFallback
                      aria-label={person.name}
                      className={onlineListFallbackVariants({ tone: person.tone ?? "neutral" })}
                    >
                      {initialsFor(person)}
                    </AvatarFallback>
                  </Avatar>
                  <span
                    aria-hidden
                    data-slot="online-list-dot"
                    className={onlineListDotVariants({ online: person.online })}
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-normal text-foreground">{person.name}</span>
                  <span className="truncate text-xs font-normal text-muted-foreground">
                    {person.online ? (person.detail ?? "Online") : (person.detail ?? "Offline")}
                  </span>
                </span>
                <span className="sr-only">{person.online ? "online" : "offline"}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p
            data-slot="online-list-empty"
            className="px-2 py-2 text-muted-foreground animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {emptyLabel}
          </p>
        )
      )}
    </div>
  )
}

export { OnlineList }
