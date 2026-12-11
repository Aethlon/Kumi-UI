import * as React from "react"

import { cn } from "@kumi/utils"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import { Switch } from "../switch/switch"
import {
  chatSettingsRowVariants,
  chatSettingsVariants,
  type ChatSettingsRowVariantProps,
  type ChatSettingsVariantProps,
} from "./chat-settings.variants"
import type { ChatDensity, ChatSettingsProps } from "./chat-settings.types"

const selectItemClassName =
  "data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground"

function useToggle(
  controlled: boolean | undefined,
  fallback: boolean,
  onChange: ((value: boolean) => void) | undefined,
): [boolean, (value: boolean) => void] {
  const [internal, setInternal] = React.useState(fallback)
  const value = controlled ?? internal
  const setValue = React.useCallback(
    (next: boolean) => {
      if (controlled === undefined) setInternal(next)
      onChange?.(next)
    },
    [controlled, onChange],
  )
  return [value, setValue]
}

function ChatSettings({
  title = "Chat settings",
  notifications,
  defaultNotifications = true,
  onNotificationsChange,
  sound,
  defaultSound = true,
  onSoundChange,
  enterToSend,
  defaultEnterToSend = true,
  onEnterToSendChange,
  linkPreviews,
  defaultLinkPreviews = false,
  onLinkPreviewsChange,
  density,
  defaultDensity = "comfortable",
  onDensityChange,
  variant,
  size,
  className,
  children,
  ...props
}: ChatSettingsProps & ChatSettingsVariantProps) {
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [notificationsValue, setNotifications] = useToggle(
    notifications,
    defaultNotifications,
    onNotificationsChange,
  )
  const [soundValue, setSound] = useToggle(sound, defaultSound, onSoundChange)
  const [enterValue, setEnter] = useToggle(enterToSend, defaultEnterToSend, onEnterToSendChange)
  const [previewsValue, setPreviews] = useToggle(
    linkPreviews,
    defaultLinkPreviews,
    onLinkPreviewsChange,
  )
  const [densityInternal, setDensityInternal] = React.useState<ChatDensity>(defaultDensity)
  const densityValue = density ?? densityInternal

  function handleDensity(next: unknown) {
    const value = next === "compact" ? "compact" : "comfortable"
    if (density === undefined) setDensityInternal(value)
    onDensityChange?.(value)
  }

  const rowSize = size as ChatSettingsRowVariantProps["size"]
  const rows: Array<{
    id: string
    label: string
    hint: string
    checked: boolean
    onChange: (value: boolean) => void
  }> = [
    {
      id: "notifications",
      label: "Notifications",
      hint: "Alerts for new messages",
      checked: notificationsValue,
      onChange: setNotifications,
    },
    {
      id: "sound",
      label: "Sound",
      hint: "Play a sound on new messages",
      checked: soundValue,
      onChange: setSound,
    },
    {
      id: "enter-to-send",
      label: "Enter to send",
      hint: "Send with Enter; Shift+Enter adds a line",
      checked: enterValue,
      onChange: setEnter,
    },
    {
      id: "link-previews",
      label: "Link previews",
      hint: "Expand links with a readable preview",
      checked: previewsValue,
      onChange: setPreviews,
    },
  ]

  return (
    <div
      data-slot="chat-settings"
      role="group"
      aria-label={title}
      className={cn(chatSettingsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-1.5">
        <span className="truncate text-sm font-normal text-foreground">{title}</span>
        {/* Keyed by density: the readout re-pops so the change reads. */}
        <span
          key={densityValue}
          className="s02-check-pop inline-block shrink-0 font-dotmatrix text-xs text-muted-foreground"
        >
          {DENSITY_COUNT[densityValue]} ROWS
        </span>
      </div>
      {rows.map((row) => {
        const switchId = `${baseId}-${row.id}`
        const labelId = `${switchId}-label`
        return (
          <div key={row.id} data-slot="chat-settings-row" className={chatSettingsRowVariants({ size: rowSize })}>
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
              size="sm"
              className="shrink-0"
            />
          </div>
        )
      })}
      <div data-slot="chat-settings-row" className={chatSettingsRowVariants({ size: rowSize })}>
        <span className="flex min-w-0 flex-col">
          <span id={`${baseId}-density-label`} className="truncate font-normal text-foreground">
            Message density
          </span>
          <span className="truncate text-xs font-normal text-muted-foreground">
            Spacing between messages
          </span>
        </span>
        <Select value={densityValue} onValueChange={handleDensity}>
          <SelectTrigger
            size="sm"
            aria-label="Message density"
            aria-labelledby={`${baseId}-density-label`}
            className="min-h-11 w-32 shrink-0 sm:min-h-8 sm:w-36"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="comfortable" className={selectItemClassName}>
              Comfortable
            </SelectItem>
            <SelectItem value="compact" className={selectItemClassName}>
              Compact
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      {children}
    </div>
  )
}

const DENSITY_COUNT: Record<ChatDensity, string> = {
  comfortable: "ROOMY",
  compact: "TIGHT",
}

export { ChatSettings }
