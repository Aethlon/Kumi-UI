import * as React from "react"
import {
  CreditCard,
  Gear,
  SignOut,
  UserPlus,
} from "@phosphor-icons/react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

interface ProfileMenuUser {
  name: string
  email: string
  initials: string
  plan?: string
  avatarSrc?: string
}

interface ProfileMenuItem {
  id?: string
  label: string
  icon?: React.ReactNode
  destructive?: boolean
  onSelect?: () => void
}

function defaultItems(handlers: {
  onSettings?: () => void
  onBilling?: () => void
  onInviteTeam?: () => void
  onSignOut?: () => void
}): ProfileMenuItem[] {
  return [
    {
      id: "settings",
      label: "Settings",
      icon: <Gear size={16} weight="light" />,
      onSelect: handlers.onSettings,
    },
    {
      id: "billing",
      label: "Billing",
      icon: <CreditCard size={16} weight="light" />,
      onSelect: handlers.onBilling,
    },
    {
      id: "invite-team",
      label: "Invite team",
      icon: <UserPlus size={16} weight="light" />,
      onSelect: handlers.onInviteTeam,
    },
    {
      id: "sign-out",
      label: "Sign out",
      icon: <SignOut size={16} weight="light" />,
      destructive: true,
      onSelect: handlers.onSignOut,
    },
  ]
}

function ProfileMenu({
  user,
  items,
  profileCompletion,
  completion,
  onSettings,
  onBilling,
  onInviteTeam,
  onSignOut,
  onSelect,
  onItemSelect,
  open,
  defaultOpen = false,
  onOpenChange,
  align = "end",
  className,
}: {
  user: ProfileMenuUser
  items?: ProfileMenuItem[]
  /** Profile strength 0–100. Defaults to 60 so the completion row shows out of the box. */
  profileCompletion?: number
  /** Alias for `profileCompletion`. */
  completion?: number
  onSettings?: () => void
  onBilling?: () => void
  onInviteTeam?: () => void
  onSignOut?: () => void
  onSelect?: (item: ProfileMenuItem) => void
  onItemSelect?: (item: ProfileMenuItem) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  align?: "start" | "center" | "end"
  className?: string
}) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen
  const percent = Math.min(
    Math.max(Math.round(profileCompletion ?? completion ?? 60), 0),
    100,
  )

  const resolvedItems =
    items ??
    defaultItems({ onSettings, onBilling, onInviteTeam, onSignOut })

  function setOpen(next: boolean) {
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  function handleSelect(item: ProfileMenuItem) {
    item.onSelect?.()
    onSelect?.(item)
    onItemSelect?.(item)
    setOpen(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            aria-label="Account menu"
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center rounded-full outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
              className,
            )}
          />
        }
      >
        <Avatar>
          {user.avatarSrc ? <AvatarImage src={user.avatarSrc} alt="" /> : null}
          <AvatarFallback>{user.initials}</AvatarFallback>
        </Avatar>
      </PopoverTrigger>
      <PopoverContent align={align} className="w-72 p-2">
        <div className="flex items-center gap-3 px-1.5 py-1.5">
          <Avatar>
            {user.avatarSrc ? (
              <AvatarImage src={user.avatarSrc} alt="" />
            ) : null}
            <AvatarFallback>{user.initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-normal text-foreground">
              {user.name}
            </p>
            <p className="truncate text-xs font-normal text-muted-foreground">
              {user.email}
            </p>
          </div>
          {user.plan ? (
            <span className="inline-flex shrink-0 items-center rounded-full bg-brand/10 px-2 py-0.5 font-dotmatrix text-[0.65rem] text-brand">
              {user.plan}
            </span>
          ) : null}
        </div>

        <div className="px-1.5 py-1.5">
          <div className="mb-1.5">
            <span className="font-dotmatrix text-xs text-muted-foreground">
              Profile {percent}%
            </span>
          </div>
          <Progress value={percent} aria-label="Profile completion" />
        </div>

        <Separator className="my-1" />

        <div className="flex flex-col" role="menu" aria-label="Account">
          {resolvedItems.map((item, index) => (
            <button
              key={item.id ?? `${item.label}-${index}`}
              type="button"
              role="menuitem"
              onClick={() => handleSelect(item)}
              className={cn(
                "flex w-full cursor-pointer items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm font-normal outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
                "transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:translate-x-0.5 active:scale-[0.99]",
                item.destructive
                  ? "text-destructive hover:bg-muted"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
                "[&_svg]:shrink-0",
              )}
            >
              {item.icon}
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { ProfileMenu }
export type { ProfileMenuUser, ProfileMenuItem }
