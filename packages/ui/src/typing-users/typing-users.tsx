import { cn } from "@kumi/utils"

import {
  typingUsersDotVariants,
  typingUsersVariants,
  type TypingUsersDotVariantProps,
  type TypingUsersVariantProps,
} from "./typing-users.variants"
import type { TypingUsersProps } from "./typing-users.types"

function nameOf(user: string | { name: string }): string {
  return typeof user === "string" ? user : user.name
}

function sentenceFor(names: string[]): string {
  if (names.length === 1) return `${names[0]} is typing`
  if (names.length === 2) return `${names[0]} and ${names[1]} are typing`
  return `${names.length} people are typing`
}

function TypingUsers({
  users,
  label,
  emptyLabel,
  variant,
  size,
  tone,
  className,
  children,
  ...props
}: TypingUsersProps & TypingUsersVariantProps & TypingUsersDotVariantProps) {
  const names = (users ?? []).map(nameOf).filter(Boolean)
  const text = label ?? (names.length > 0 ? sentenceFor(names) : (emptyLabel ?? ""))

  if (!text && !children) return null

  return (
    <span
      data-slot="typing-users"
      role="status"
      aria-live="polite"
      data-count={names.length}
      className={cn(typingUsersVariants({ variant, size }), className)}
      {...props}
    >
      <span
        key={children ? "custom" : text}
        data-slot="typing-users-text"
        className="s02-pop-in truncate"
      >
        {children ?? text}
      </span>
      {names.length > 0 ? (
        <span aria-hidden className="inline-flex items-center gap-1">
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              data-slot="typing-users-dot"
              className={cn("s02-lattice-dot", typingUsersDotVariants({ tone }))}
              style={{ animationDelay: `${index * 180}ms` }}
            />
          ))}
        </span>
      ) : null}
    </span>
  )
}

export { TypingUsers }
