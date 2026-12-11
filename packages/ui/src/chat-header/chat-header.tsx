import { ChevronLeftIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { IconButton } from "../icon-button/icon-button"
import { chatHeaderVariants, type ChatHeaderVariantProps } from "./chat-header.variants"
import type { ChatHeaderProps, ChatPresence } from "./chat-header.types"

const presenceDot: Record<ChatPresence, string> = {
  online: "bg-rx-emerald",
  away: "bg-rx-amber",
  busy: "bg-rx-rose",
  offline: "bg-muted-foreground/50",
}

const presenceLabel: Record<ChatPresence, string> = {
  online: "Online",
  away: "Away",
  busy: "Busy",
  offline: "Offline",
}

function deriveInitials(title: string) {
  const letters = title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
  return letters || "CH"
}

function ChatHeader({
  title,
  subtitle,
  presence,
  initials,
  avatar,
  actions,
  onBack,
  backLabel = "Back",
  variant,
  size,
  className,
  ...props
}: ChatHeaderProps & ChatHeaderVariantProps) {
  return (
    <header
      data-slot="chat-header"
      data-presence={presence}
      className={cn(chatHeaderVariants({ variant, size }), className)}
      {...props}
    >
      {onBack ? (
        <IconButton
          label={backLabel}
          icon={<ChevronLeftIcon aria-hidden />}
          variant="ghost"
          size="icon-sm"
          onClick={onBack}
          className="-ml-1.5 shrink-0 text-muted-foreground"
        />
      ) : null}
      <span className="relative inline-flex shrink-0">
        {avatar ?? (
          <Avatar className="rounded-lg ring-1 ring-border/40">
            <AvatarFallback className="rounded-lg bg-muted font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
              {initials ?? deriveInitials(title)}
            </AvatarFallback>
          </Avatar>
        )}
        {presence ? (
          <span
            aria-hidden
            className={cn(
              "absolute right-0 bottom-0 size-2.5 rounded-full ring-2 ring-card transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              presenceDot[presence],
            )}
          />
        ) : null}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-normal text-foreground">{title}</span>
        {subtitle || presence ? (
          <span className="flex min-w-0 items-center gap-1.5 truncate text-xs font-normal text-muted-foreground">
            {subtitle ? <span className="truncate">{subtitle}</span> : null}
            {subtitle && presence ? <span aria-hidden>·</span> : null}
            {presence ? (
              <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide uppercase">
                {presenceLabel[presence]}
              </span>
            ) : null}
          </span>
        ) : null}
      </div>
      {actions ? (
        <div className="flex shrink-0 items-center gap-1" data-slot="chat-header-actions">
          {actions}
        </div>
      ) : null}
    </header>
  )
}

export { ChatHeader }
