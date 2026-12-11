import * as React from "react"

import { BellSlashIcon as BellSlash } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import {
  MUTE_DURATIONS,
  muteToggleVariants,
  type MuteToggleVariantProps,
} from "./mute-toggle.variants"
import type { MuteDuration, MuteToggleProps } from "./mute-toggle.types"

const DURATION_LABEL: Record<MuteDuration, string> = {
  "15m": "15 minutes",
  "1h": "1 hour",
  "8h": "8 hours",
  "24h": "24 hours",
  always: "Until I turn it back on",
}

const DURATION_SHORT: Record<MuteDuration, string> = {
  "15m": "15M",
  "1h": "1H",
  "8h": "8H",
  "24h": "24H",
  always: "∞",
}

const selectItemClassName =
  "data-highlighted:bg-accent data-highlighted:text-foreground data-highlighted:translate-x-0.5 hover:bg-accent/80 hover:text-foreground"

function MuteToggle({
  muted,
  defaultMuted = false,
  onMutedChange,
  duration,
  defaultDuration = "1h",
  onDurationChange,
  label,
  muteLabel = "Mute",
  unmuteLabel = "Unmute",
  variant,
  size,
  className,
  children,
  ...props
}: MuteToggleProps & MuteToggleVariantProps) {
  const [mutedInternal, setMutedInternal] = React.useState(defaultMuted)
  const mutedValue = muted ?? mutedInternal
  const [durationInternal, setDurationInternal] = React.useState<MuteDuration>(defaultDuration)
  const durationValue = duration ?? durationInternal
  const buttonSize = size === "sm" ? "sm" : "default"
  const scope = label ? ` ${label}` : ""

  function handleMuted(next: boolean) {
    if (muted === undefined) setMutedInternal(next)
    onMutedChange?.(next)
  }

  function handleDuration(next: unknown) {
    const value = (MUTE_DURATIONS as string[]).includes(String(next))
      ? (next as MuteDuration)
      : "1h"
    if (duration === undefined) setDurationInternal(value)
    onDurationChange?.(value)
  }

  if (!mutedValue) {
    return (
      <span
        data-slot="mute-toggle"
        data-muted="false"
        className={cn(
          "inline-flex animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none",
          className,
        )}
        {...props}
      >
        <Button
          type="button"
          size={buttonSize}
          variant="outline"
          aria-label={`Mute${scope}`}
          aria-pressed={false}
          onClick={() => handleMuted(true)}
          className="min-h-11 active:scale-[0.98] sm:min-h-7"
        >
          <BellSlash size={16} weight="light" aria-hidden />
          {children ?? muteLabel}
        </Button>
      </span>
    )
  }

  return (
    <span
      data-slot="mute-toggle"
      data-muted="true"
      data-duration={durationValue}
      className={cn(
        muteToggleVariants({ variant, size }),
        "animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none",
        className,
      )}
      {...props}
    >
      <BellSlash size={16} weight="light" aria-hidden className="shrink-0 text-rx-amber" />
      <span
        key={durationValue}
        className="font-dotmatrix shrink-0 text-xs text-muted-foreground animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
      >
        MUTED · {DURATION_SHORT[durationValue]}
      </span>
      <Select value={durationValue} onValueChange={handleDuration}>
        <SelectTrigger
          size="sm"
          aria-label={`Mute duration${scope}`}
          className="min-h-11 w-32 shrink-0 sm:min-h-7 sm:w-36"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {MUTE_DURATIONS.map((value) => (
            <SelectItem key={value} value={value} className={selectItemClassName}>
              {DURATION_LABEL[value]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button
        type="button"
        size="xs"
        variant="ghost"
        aria-label={`Unmute${scope}`}
        aria-pressed
        onClick={() => handleMuted(false)}
        className="min-h-11 shrink-0 active:scale-[0.98] sm:min-h-7"
      >
        {unmuteLabel}
      </Button>
    </span>
  )
}

export { MuteToggle }
