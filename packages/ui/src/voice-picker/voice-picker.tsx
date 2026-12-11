import * as React from "react"
import { SearchIcon as MagnifyingGlass, PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { RadioGroup, RadioGroupItem } from "../radio-group/radio-group"
import {
  voicePickerRowVariants,
  voicePickerVariants,
  type VoicePickerVariantProps,
} from "./voice-picker.variants"
import type { VoicePickerProps, VoicePickerVoice } from "./voice-picker.types"

const SPEAKING_BAR_HEIGHTS = [0.55, 1, 0.7, 0.9]

function voiceTags(voice: VoicePickerVoice): string[] {
  return Array.from(
    new Set(
      [voice.gender, voice.style, ...(voice.tags ?? [])].filter(
        (tag): tag is string => Boolean(tag),
      ),
    ),
  )
}

function matchesQuery(voice: VoicePickerVoice, query: string): boolean {
  if (!query) return true
  const haystack = [
    voice.name,
    voice.language,
    voice.languageLabel,
    ...voiceTags(voice),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
  return haystack.includes(query)
}

function SpeakingBars() {
  return (
    <span
      aria-hidden="true"
      data-slot="voice-picker-speaking-bars"
      className="flex h-4 shrink-0 items-center gap-0.5"
    >
      {SPEAKING_BAR_HEIGHTS.map((height, index) => (
        <span
          key={index}
          className="s02-lattice-dot w-0.5 rounded-full bg-brand"
          style={{
            height: `${height * 100}%`,
            animationDelay: `${index * 120}ms`,
          }}
        />
      ))}
    </span>
  )
}

function VoicePicker({
  voices,
  value,
  defaultValue,
  onValueChange,
  query: queryProp,
  defaultQuery = "",
  onQueryChange,
  searchPlaceholder = "Search voices…",
  showSearch = true,
  onPreviewChange,
  disabled = false,
  name,
  ariaLabel = "Voices",
  emptyMessage,
  id,
  className,
  variant,
  size,
}: VoicePickerProps & VoicePickerVariantProps) {
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [internalValue, setInternalValue] = React.useState(
    defaultValue ?? voices[0]?.id ?? "",
  )
  const [internalQuery, setInternalQuery] = React.useState(defaultQuery)
  const [previewId, setPreviewId] = React.useState<string | null>(null)

  const selectedId = value ?? internalValue
  const query = (queryProp ?? internalQuery).trim().toLowerCase()
  const filtered = voices.filter((voice) => matchesQuery(voice, query))
  const selectedVoice = voices.find((voice) => voice.id === selectedId)

  function select(voiceId: string) {
    if (value === undefined) setInternalValue(voiceId)
    onValueChange?.(voiceId)
  }

  function handleQueryChange(nextQuery: string) {
    if (queryProp === undefined) setInternalQuery(nextQuery)
    onQueryChange?.(nextQuery)
  }

  function togglePreview(voiceId: string) {
    const next = previewId === voiceId ? null : voiceId
    setPreviewId(next)
    onPreviewChange?.(next)
  }

  return (
    <div
      id={id}
      data-slot="voice-picker"
      data-disabled={disabled || undefined}
      className={cn(voicePickerVariants({ variant, size }), className)}
    >
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="text-sm font-normal text-foreground">Voice</span>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {filtered.length}/{voices.length}
        </span>
      </div>

      {showSearch ? (
        <div className="relative min-w-0">
          <MagnifyingGlass
            aria-hidden
            size={16}
            weight="light"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            value={queryProp ?? internalQuery}
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label="Search voices"
            disabled={disabled}
            className="min-h-11 pl-9 sm:min-h-9 [&::-webkit-search-cancel-button]:hidden"
          />
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <p
          role="status"
          className="px-2.5 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          {emptyMessage ??
            (query ? "No voices match your search." : "No voices available.")}
        </p>
      ) : (
        <RadioGroup
          value={selectedId || undefined}
          onValueChange={(nextValue) => select(String(nextValue))}
          name={name}
          disabled={disabled}
          aria-label={ariaLabel}
          className="gap-1"
        >
          {filtered.map((voice) => {
            const selected = voice.id === selectedId
            const speaking = previewId === voice.id
            const radioId = `${baseId}-${voice.id.replace(
              /[^a-zA-Z0-9_-]/g,
              "",
            )}`
            const tags = voiceTags(voice)

            return (
              <div
                key={voice.id}
                data-slot="voice-picker-row"
                data-selected={selected || undefined}
                data-speaking={speaking || undefined}
                className={cn(
                  voicePickerRowVariants({ selected, size }),
                )}
              >
                <RadioGroupItem
                  id={radioId}
                  value={voice.id}
                  disabled={disabled}
                  className="shrink-0"
                />
                <label
                  htmlFor={radioId}
                  className="flex min-w-0 flex-1 cursor-pointer flex-col gap-1"
                >
                  <span className="flex min-w-0 items-baseline gap-2">
                    <span className="truncate text-sm font-normal text-foreground">
                      {voice.name}
                    </span>
                    <span
                      title={voice.languageLabel}
                      className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase"
                    >
                      {voice.language}
                    </span>
                  </span>
                  {tags.length > 0 ? (
                    <span className="flex flex-wrap gap-1">
                      {tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </span>
                  ) : null}
                </label>
                <span className="flex shrink-0 items-center gap-1.5">
                  {speaking ? <SpeakingBars /> : null}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    disabled={disabled}
                    aria-pressed={speaking}
                    aria-label={
                      speaking
                        ? `Stop preview ${voice.name}`
                        : `Preview ${voice.name}`
                    }
                    onClick={() => togglePreview(voice.id)}
                    className={cn(
                      "min-h-11 min-w-11 shrink-0 sm:min-h-9 sm:min-w-9",
                      speaking
                        ? "text-brand hover:text-brand"
                        : "text-muted-foreground",
                    )}
                  >
                    {speaking ? (
                      <Pause size={16} weight="light" aria-hidden />
                    ) : (
                      <Play size={16} weight="light" aria-hidden />
                    )}
                  </Button>
                </span>
              </div>
            )
          })}
        </RadioGroup>
      )}

      {selectedVoice ? (
        <p
          aria-live="polite"
          className="px-1 font-dotmatrix text-[0.65rem] text-muted-foreground"
        >
          <span key={selectedVoice.id} className="s02-overlay-in">
            SELECTED / {selectedVoice.name.toUpperCase()}
          </span>
        </p>
      ) : null}
    </div>
  )
}

export { VoicePicker }
