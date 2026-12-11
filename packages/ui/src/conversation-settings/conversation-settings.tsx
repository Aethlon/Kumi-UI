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
  conversationSettingsRowVariants,
  conversationSettingsVariants,
  type ConversationSettingsRowVariantProps,
  type ConversationSettingsVariantProps,
} from "./conversation-settings.variants"
import type {
  ConversationSettingsProps,
  ConversationVisibility,
  MessageRetention,
} from "./conversation-settings.types"

const selectItemClassName =
  "data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground"

const RETENTION_LABEL: Record<MessageRetention, string> = {
  forever: "Forever",
  "30days": "30 days",
  "7days": "7 days",
}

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

function ConversationSettings({
  title = "Conversation settings",
  pinned,
  defaultPinned = false,
  onPinnedChange,
  starred,
  defaultStarred = false,
  onStarredChange,
  muted,
  defaultMuted = false,
  onMutedChange,
  archived,
  defaultArchived = false,
  onArchivedChange,
  visibility,
  defaultVisibility = "private",
  onVisibilityChange,
  retention,
  defaultRetention = "forever",
  onRetentionChange,
  variant,
  size,
  className,
  children,
  ...props
}: ConversationSettingsProps & ConversationSettingsVariantProps) {
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [pinnedValue, setPinned] = useToggle(pinned, defaultPinned, onPinnedChange)
  const [starredValue, setStarred] = useToggle(starred, defaultStarred, onStarredChange)
  const [mutedValue, setMuted] = useToggle(muted, defaultMuted, onMutedChange)
  const [archivedValue, setArchived] = useToggle(archived, defaultArchived, onArchivedChange)
  const [visibilityInternal, setVisibilityInternal] =
    React.useState<ConversationVisibility>(defaultVisibility)
  const visibilityValue = visibility ?? visibilityInternal
  const [retentionInternal, setRetentionInternal] =
    React.useState<MessageRetention>(defaultRetention)
  const retentionValue = retention ?? retentionInternal

  function handleVisibility(next: unknown) {
    const value: ConversationVisibility = next === "public" ? "public" : "private"
    if (visibility === undefined) setVisibilityInternal(value)
    onVisibilityChange?.(value)
  }

  function handleRetention(next: unknown) {
    const value: MessageRetention =
      next === "30days" || next === "7days" ? next : "forever"
    if (retention === undefined) setRetentionInternal(value)
    onRetentionChange?.(value)
  }

  const rowSize = size as ConversationSettingsRowVariantProps["size"]
  const rows: Array<{
    id: string
    label: string
    hint: string
    checked: boolean
    onChange: (value: boolean) => void
  }> = [
    {
      id: "pinned",
      label: "Pin to top",
      hint: "Keep this conversation first in the list",
      checked: pinnedValue,
      onChange: setPinned,
    },
    {
      id: "starred",
      label: "Starred",
      hint: "Mark as important for quick access",
      checked: starredValue,
      onChange: setStarred,
    },
    {
      id: "muted",
      label: "Mute notifications",
      hint: "Silence alerts from this conversation",
      checked: mutedValue,
      onChange: setMuted,
    },
    {
      id: "archived",
      label: "Archived",
      hint: "Hide from the inbox until unarchived",
      checked: archivedValue,
      onChange: setArchived,
    },
  ]

  return (
    <div
      data-slot="conversation-settings"
      role="group"
      aria-label={title}
      className={cn(conversationSettingsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-1.5">
        <span className="truncate text-sm font-normal text-foreground">{title}</span>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground uppercase">
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              visibilityValue === "public" ? "bg-brand" : "bg-muted-foreground/50",
            )}
          />
          {visibilityValue} · {RETENTION_LABEL[retentionValue]}
        </span>
      </div>
      {rows.map((row) => {
        const switchId = `${baseId}-${row.id}`
        const labelId = `${switchId}-label`
        return (
          <div
            key={row.id}
            data-slot="conversation-settings-row"
            className={conversationSettingsRowVariants({ size: rowSize })}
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
              size="sm"
              className="shrink-0"
            />
          </div>
        )
      })}
      <div data-slot="conversation-settings-row" className={conversationSettingsRowVariants({ size: rowSize })}>
        <span className="flex min-w-0 flex-col">
          <span id={`${baseId}-visibility-label`} className="truncate font-normal text-foreground">
            Visibility
          </span>
          <span className="truncate text-xs font-normal text-muted-foreground">
            Who can find this conversation
          </span>
        </span>
        <Select value={visibilityValue} onValueChange={handleVisibility}>
          <SelectTrigger size="sm" aria-label="Visibility" aria-labelledby={`${baseId}-visibility-label`} className="w-32 shrink-0 sm:w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="private" className={selectItemClassName}>
              Private
            </SelectItem>
            <SelectItem value="public" className={selectItemClassName}>
              Public
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div data-slot="conversation-settings-row" className={conversationSettingsRowVariants({ size: rowSize })}>
        <span className="flex min-w-0 flex-col">
          <span id={`${baseId}-retention-label`} className="truncate font-normal text-foreground">
            Message retention
          </span>
          <span className="truncate text-xs font-normal text-muted-foreground">
            How long messages are kept
          </span>
        </span>
        <Select value={retentionValue} onValueChange={handleRetention}>
          <SelectTrigger size="sm" aria-label="Message retention" aria-labelledby={`${baseId}-retention-label`} className="w-32 shrink-0 sm:w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(RETENTION_LABEL) as MessageRetention[]).map((value) => (
              <SelectItem key={value} value={value} className={selectItemClassName}>
                {RETENTION_LABEL[value]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {children}
    </div>
  )
}

export { ConversationSettings }
