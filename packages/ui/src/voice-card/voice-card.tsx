import * as React from "react"
import { CheckIcon as Check, PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { voiceCardBarVariants, voiceCardVariants, type VoiceCardVariantProps } from "./voice-card.variants"
import type { VoiceCardProps } from "./voice-card.types"

const BAR_HEIGHTS = ["h-2", "h-3.5", "h-2.5", "h-3"] as const

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function formatSampleRate(value: string | number | undefined): string {
  if (value === undefined || value === "") return ""
  if (typeof value === "number") {
    return value >= 1000 ? `${value / 1000} KHZ` : `${value} HZ`
  }
  return value.toUpperCase()
}

function VoiceCard({
  name,
  language,
  voiceStyle,
  sampleRate,
  previewDuration,
  avatarSrc,
  avatarAlt,
  selected,
  defaultSelected = false,
  onSelectionChange,
  playing,
  defaultPlaying = false,
  onPreviewToggle,
  disabled = false,
  variant,
  children,
  className,
  ...props
}: VoiceCardProps & VoiceCardVariantProps) {
  const [internalSelected, setInternalSelected] = React.useState(defaultSelected)
  const [internalPlaying, setInternalPlaying] = React.useState(defaultPlaying)
  const isSelected = selected ?? internalSelected
  const isPlaying = playing ?? internalPlaying

  function toggleSelect() {
    if (disabled) return
    const next = !isSelected
    if (selected === undefined) setInternalSelected(next)
    onSelectionChange?.(next)
  }

  function togglePreview() {
    if (disabled) return
    const next = !isPlaying
    if (playing === undefined) setInternalPlaying(next)
    onPreviewToggle?.(next)
  }

  const meta = [formatSampleRate(sampleRate), previewDuration ? `${previewDuration} PREVIEW` : null]
    .filter(Boolean)
    .join(" · ")

  return (
    <div
      data-slot="voice-card"
      data-selected={isSelected ? "true" : undefined}
      data-playing={isPlaying ? "true" : undefined}
      className={cn(voiceCardVariants({ variant, selected: isSelected }), className)}
      {...props}
    >
      <div className="flex items-center gap-3">
        <Avatar size="lg">
          {avatarSrc ? <AvatarImage src={avatarSrc} alt={avatarAlt ?? name} /> : null}
          <AvatarFallback className="font-dotmatrix text-xs">{initials(name)}</AvatarFallback>
          {isPlaying ? <AvatarBadge className="bg-brand" aria-hidden /> : null}
        </Avatar>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-normal text-foreground">{name}</h3>
          {meta ? (
            <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {meta}
            </p>
          ) : null}
        </div>
      </div>

      {language || voiceStyle ? (
        <div className="flex flex-wrap gap-1.5">
          {language ? <Badge variant="outline">{language}</Badge> : null}
          {voiceStyle ? <Badge variant="secondary">{voiceStyle}</Badge> : null}
        </div>
      ) : null}

      {children ? <div className="text-sm font-normal text-muted-foreground">{children}</div> : null}

      <div className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-3">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={disabled}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? `Pause preview of ${name}` : `Play preview of ${name}`}
          onClick={togglePreview}
          className="min-h-11 sm:min-h-9"
        >
          {isPlaying ? (
            <Pause size={14} weight="light" aria-hidden />
          ) : (
            <Play size={14} weight="light" aria-hidden />
          )}
          {isPlaying ? "Pause" : "Preview"}
        </Button>

        <span aria-hidden="true" className="flex items-center gap-1">
          {BAR_HEIGHTS.map((height, index) => (
            <span
              key={height}
              className={cn(voiceCardBarVariants({ playing: isPlaying }), height)}
              style={isPlaying ? { animationDelay: `${index * 160}ms` } : undefined}
            />
          ))}
        </span>
        <span role="status" className="sr-only">
          {isPlaying ? `Playing preview of ${name}` : `Preview paused for ${name}`}
        </span>

        <Button
          type="button"
          variant={isSelected ? "default" : "ghost"}
          size="sm"
          disabled={disabled}
          aria-pressed={isSelected}
          aria-label={isSelected ? `${name} selected` : `Select ${name}`}
          onClick={toggleSelect}
          className="ml-auto min-h-11 shrink-0 sm:min-h-9"
        >
          {isSelected ? <Check size={14} weight="light" aria-hidden /> : null}
          {isSelected ? "Selected" : "Select"}
        </Button>
      </div>
    </div>
  )
}

export { VoiceCard }
