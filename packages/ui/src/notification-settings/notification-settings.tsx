import * as React from "react"

import { BellIcon as Bell, BellSlashIcon as BellSlash } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Switch } from "../switch/switch"
import {
  notificationSettingsRowVariants,
  notificationSettingsVariants,
  type NotificationSettingsRowVariantProps,
  type NotificationSettingsVariantProps,
} from "./notification-settings.variants"
import type { NotificationLevel, NotificationSettingsProps } from "./notification-settings.types"

const LEVELS: Array<{ value: NotificationLevel; label: string; hint: string }> = [
  { value: "all", label: "All messages", hint: "Every message alerts" },
  { value: "mentions", label: "Mentions only", hint: "Only when you are mentioned" },
  { value: "none", label: "Silent", hint: "No alerts at all" },
]

function useToggle(
  controlled: boolean | undefined,
  fallback: boolean,
  onChange: ((value: boolean) => void) | undefined,
): [boolean, (value: boolean) => void] {
  const [internal, setInternal] = React.useState(fallback)
  const setValue = React.useCallback(
    (next: boolean) => {
      if (controlled === undefined) setInternal(next)
      onChange?.(next)
    },
    [controlled, onChange],
  )
  return [controlled ?? internal, setValue]
}

function NotificationSettings({
  title = "Notifications",
  level,
  defaultLevel = "all",
  onLevelChange,
  sound,
  defaultSound = true,
  onSoundChange,
  previews,
  defaultPreviews = true,
  onPreviewsChange,
  badgeCounts,
  defaultBadgeCounts = true,
  onBadgeCountsChange,
  desktop,
  defaultDesktop = false,
  onDesktopChange,
  variant,
  size,
  className,
  children,
  ...props
}: NotificationSettingsProps & NotificationSettingsVariantProps) {
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [levelInternal, setLevelInternal] = React.useState<NotificationLevel>(defaultLevel)
  const levelValue = level ?? levelInternal
  const [soundValue, setSound] = useToggle(sound, defaultSound, onSoundChange)
  const [previewsValue, setPreviews] = useToggle(previews, defaultPreviews, onPreviewsChange)
  const [badgeValue, setBadge] = useToggle(badgeCounts, defaultBadgeCounts, onBadgeCountsChange)
  const [desktopValue, setDesktop] = useToggle(desktop, defaultDesktop, onDesktopChange)
  const silenced = levelValue === "none"

  function handleLevel(next: NotificationLevel) {
    if (level === undefined) setLevelInternal(next)
    onLevelChange?.(next)
  }

  const rowSize = size as NotificationSettingsRowVariantProps["size"]
  const rows: Array<{
    id: keyof Pick<
      NotificationSettingsProps,
      "sound" | "previews" | "badgeCounts" | "desktop"
    >
    label: string
    hint: string
    checked: boolean
    onChange: (value: boolean) => void
  }> = [
    {
      id: "sound",
      label: "Sound",
      hint: "Play a sound with each alert",
      checked: soundValue,
      onChange: setSound,
    },
    {
      id: "previews",
      label: "Message previews",
      hint: "Show message text in alerts",
      checked: previewsValue,
      onChange: setPreviews,
    },
    {
      id: "badgeCounts",
      label: "Badge counts",
      hint: "Show unread counts on the app icon",
      checked: badgeValue,
      onChange: setBadge,
    },
    {
      id: "desktop",
      label: "Desktop notifications",
      hint: "System notifications on this device",
      checked: desktopValue,
      onChange: setDesktop,
    },
  ]

  return (
    <div
      data-slot="notification-settings"
      data-level={levelValue}
      data-silenced={silenced || undefined}
      role="group"
      aria-label={title}
      className={cn(notificationSettingsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-1.5">
        <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-sm font-normal text-foreground">
          {silenced ? (
            <BellSlash
              key="silent"
              size={16}
              weight="light"
              aria-hidden
              className="shrink-0 text-muted-foreground animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            />
          ) : (
            <Bell
              key="ringing"
              size={16}
              weight="light"
              aria-hidden
              className="shrink-0 text-muted-foreground animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            />
          )}
          <span className="truncate">{title}</span>
        </span>
        <span
          key={levelValue}
          className="font-dotmatrix shrink-0 text-xs text-muted-foreground uppercase animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          {levelValue}
        </span>
      </div>
      <div data-slot="notification-settings-row" className={notificationSettingsRowVariants({ size: rowSize })}>
        <span className="flex min-w-0 flex-col">
          <span id={`${baseId}-level-label`} className="truncate font-normal text-foreground">
            Notify me about
          </span>
          <span
            key={levelValue}
            className="truncate text-xs font-normal text-muted-foreground animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {LEVELS.find((entry) => entry.value === levelValue)?.hint}
          </span>
        </span>
        <span
          role="radiogroup"
          aria-labelledby={`${baseId}-level-label`}
          className="flex shrink-0 flex-wrap justify-end gap-1"
        >
          {LEVELS.map((entry) => {
            const selected = entry.value === levelValue
            return (
              <Button
                key={entry.value}
                type="button"
                size="sm"
                role="radio"
                aria-checked={selected}
                aria-label={entry.label}
                data-selected={selected || undefined}
                variant={selected ? "default" : "secondary"}
                onClick={() => handleLevel(entry.value)}
                className="min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] sm:min-h-7"
              >
                {entry.label}
              </Button>
            )
          })}
        </span>
      </div>
      {rows.map((row) => {
        const switchId = `${baseId}-${row.id}`
        const labelId = `${switchId}-label`
        return (
          <div
            key={row.id}
            data-slot="notification-settings-row"
            className={cn(
              notificationSettingsRowVariants({ size: rowSize }),
              silenced && "opacity-60",
            )}
          >
            <span className="flex min-w-0 flex-col">
              <label id={labelId} htmlFor={switchId} className="truncate font-normal text-foreground">
                {row.label}
              </label>
              <span className="truncate text-xs font-normal text-muted-foreground">{row.hint}</span>
            </span>
            <Switch
              id={switchId}
              aria-labelledby={labelId}
              checked={row.checked}
              onCheckedChange={row.onChange}
              disabled={silenced}
              size="sm"
              className="shrink-0"
            />
          </div>
        )
      })}
      {children}
    </div>
  )
}

export { NotificationSettings }
