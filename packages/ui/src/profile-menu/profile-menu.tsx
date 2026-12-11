import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"

import { resolveIcon, useIconPack, type IconPack } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Progress } from "../progress/progress"
import { Separator } from "../separator/separator"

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

function defaultItems(
  handlers: {
    onSettings?: () => void
    onBilling?: () => void
    onInviteTeam?: () => void
    onSignOut?: () => void
  },
  pack: IconPack
): ProfileMenuItem[] {
  const SettingsGlyph = resolveIcon("settings", pack)
  const CreditCardGlyph = resolveIcon("credit-card", pack)
  const UserPlusGlyph = resolveIcon("user-plus", pack)
  const LogOutGlyph = resolveIcon("log-out", pack)

  return [
    {
      id: "settings",
      label: "Settings",
      icon: <SettingsGlyph size={16} />,
      onSelect: handlers.onSettings,
    },
    {
      id: "billing",
      label: "Billing",
      icon: <CreditCardGlyph size={16} />,
      onSelect: handlers.onBilling,
    },
    {
      id: "invite-team",
      label: "Invite team",
      icon: <UserPlusGlyph size={16} />,
      onSelect: handlers.onInviteTeam,
    },
    {
      id: "sign-out",
      label: "Sign out",
      icon: <LogOutGlyph size={16} />,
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
  const pack = useIconPack()
  const isOpen = open ?? internalOpen
  const percent = Math.min(
    Math.max(Math.round(profileCompletion ?? completion ?? 60), 0),
    100,
  )

  const resolvedItems =
    items ??
    defaultItems({ onSettings, onBilling, onInviteTeam, onSignOut }, pack)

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
    <MenuPrimitive.Root open={isOpen} onOpenChange={setOpen}>
      <MenuPrimitive.Trigger
        render={
          <button
            type="button"
            aria-label="Account menu"
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full outline-none select-none",
              "transition-[transform,opacity] duration-150 ease-[var(--ease-snappy)] hover:opacity-90 active:scale-[0.97]",
              "focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
              // 44px touch target without growing the avatar glyph.
              "max-sm:min-h-11 max-sm:min-w-11",
              className,
            )}
          />
        }
      >
        <Avatar>
          {user.avatarSrc ? <AvatarImage src={user.avatarSrc} alt="" /> : null}
          <AvatarFallback>{user.initials}</AvatarFallback>
        </Avatar>
      </MenuPrimitive.Trigger>
      <MenuPrimitive.Portal>
        <MenuPrimitive.Positioner align={align} sideOffset={6} className="isolate z-50">
          <MenuPrimitive.Popup
            aria-label="Account"
            data-slot="profile-menu-content"
            className={cn(
              "z-50 flex w-72 max-w-[calc(100vw-1.5rem)] origin-(--transform-origin) flex-col overflow-y-auto overscroll-contain rounded-xl border border-border/35 bg-popover p-2 text-sm text-foreground shadow-[var(--shadow-surface)] outline-hidden",
              // Never taller than the space the positioner measured; long
              // menus scroll inside instead of pushing the page at 390px.
              "max-h-[var(--available-height)] max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]",
              // Staged menu entrance/exit driven by the primitive's
              // data-open/data-closed state (docs/OVERLAY-INTERACTION.md §6).
              "data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
            )}
          >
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

            {resolvedItems.map((item, index) => (
              <MenuPrimitive.Item
                key={item.id ?? `${item.label}-${index}`}
                onClick={() => handleSelect(item)}
                data-slot="profile-menu-item"
                data-variant={item.destructive ? "destructive" : "default"}
                className={cn(
                  "flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm font-normal outline-none select-none",
                  "transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)]",
                  "data-highlighted:translate-x-0.5 data-highlighted:bg-accent data-highlighted:text-foreground",
                  "data-disabled:pointer-events-none data-disabled:opacity-50",
                  "max-sm:min-h-11",
                  item.destructive
                    ? "text-destructive data-highlighted:text-destructive"
                    : "text-muted-foreground",
                  "[&_svg]:shrink-0",
                )}
              >
                {item.icon}
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
              </MenuPrimitive.Item>
            ))}
          </MenuPrimitive.Popup>
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>
  )
}

export { ProfileMenu }
export type { ProfileMenuUser, ProfileMenuItem }
