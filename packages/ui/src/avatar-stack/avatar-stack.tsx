import * as React from "react"

import { cn } from "@kumi/utils"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "../avatar/avatar"
import { avatarStackFallbackVariants } from "./avatar-stack.variants"
import type { AvatarStackProps } from "./avatar-stack.types"

function AvatarStack({
  people,
  max,
  overflowCount,
  size = "default",
  label,
  className,
  children,
  ...props
}: AvatarStackProps) {
  if (!people && !children) return null
  if (people && people.length === 0 && !children) return null

  const limit = typeof max === "number" && max > 0 ? Math.floor(max) : undefined
  const visible =
    people && limit !== undefined ? people.slice(0, limit) : people
  const derived =
    people && visible ? Math.max(0, people.length - visible.length) : 0
  const hidden = overflowCount ?? derived

  return (
    <div
      data-slot="avatar-stack"
      role="group"
      aria-label={label}
      className={cn("inline-flex min-w-0", className)}
      {...props}
    >
      <AvatarGroup data-slot="avatar-stack-group">
        {visible
          ? visible.map((person, index) => (
              <Avatar
                key={`${person.name}-${person.initials}`}
                size={size}
                data-slot="avatar-stack-item"
                className="s02-reveal"
                style={{ animationDelay: `${Math.min(index * 60, 240)}ms` }}
              >
                {person.src ? (
                  <AvatarImage src={person.src} alt={person.name} />
                ) : null}
                <AvatarFallback
                  aria-label={person.name}
                  className={avatarStackFallbackVariants({
                    tone: person.tone ?? "neutral",
                  })}
                >
                  {person.initials}
                </AvatarFallback>
              </Avatar>
            ))
          : children}
        {hidden > 0 ? (
          <AvatarGroupCount
            data-slot="avatar-stack-overflow"
            data-count={hidden}
            aria-label={`${hidden} more`}
            className="font-dotmatrix text-xs"
          >
            <span
              key={hidden}
              aria-hidden
              data-slot="avatar-stack-count"
              className="s02-reveal inline-block tabular-nums"
              style={{ animationDuration: "250ms" }}
            >
              +{hidden}
            </span>
            <span className="sr-only">{hidden} more</span>
          </AvatarGroupCount>
        ) : null}
      </AvatarGroup>
    </div>
  )
}

export { AvatarStack }
