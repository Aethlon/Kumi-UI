import * as React from "react"
import { Check, SlidersHorizontal } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { presetPickerVariants, type PresetPickerVariantProps } from "./preset-picker.variants"
import type { PresetPickerProps } from "./preset-picker.types"

const DEFAULT_PRESETS: NonNullable<PresetPickerProps["presets"]> = [
  {
    id: "calm",
    label: "Calm",
    description: "Quiet chrome, generous spacing",
    category: "Mood",
    settings: { tone: "calm", density: "cozy", motion: "minimal" },
  },
  {
    id: "focus",
    label: "Focus",
    description: "Compact density for long sessions",
    category: "Mood",
    settings: { tone: "neutral", density: "compact", motion: "snappy" },
  },
  {
    id: "vivid",
    label: "Vivid",
    description: "Telemetry-forward, signal-rich",
    category: "Mood",
    settings: { tone: "vivid", density: "regular", motion: "full" },
  },
  {
    id: "print",
    label: "Print",
    description: "High contrast for paper output",
    category: "Output",
    settings: { tone: "mono", density: "regular", motion: "none" },
  },
]

/*
 * PresetPicker — filter presets by category chips, select one (radiogroup),
 * inspect its settings summary, then Apply. Applied state is shown as a badge.
 */
function PresetPicker({
  label = "Presets",
  value,
  defaultValue,
  onValueChange,
  onPresetApply,
  presets = DEFAULT_PRESETS,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: PresetPickerProps & PresetPickerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `preset-picker-${generatedId}`
  const [internal, setInternal] = React.useState(defaultValue ?? presets[0]?.id ?? "")
  const [category, setCategory] = React.useState("All")
  const [appliedId, setAppliedId] = React.useState<string | null>(null)
  const selectedId = value ?? internal
  const selected = presets.find((preset) => preset.id === selectedId) ?? null

  const categories = React.useMemo(() => {
    const unique = [...new Set(presets.map((preset) => preset.category).filter(Boolean) as string[])]
    return ["All", ...unique]
  }, [presets])

  const visible =
    category === "All" ? presets : presets.filter((preset) => preset.category === category)

  function select(presetId: string) {
    if (value === undefined) setInternal(presetId)
    onValueChange?.(presetId)
  }

  function apply() {
    if (!selected) return
    setAppliedId(selected.id)
    onPresetApply?.(selected)
  }

  return (
    <div data-slot="preset-picker" className={cn(presetPickerVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <span id={`${fieldId}-label`} className="text-sm font-normal text-foreground">
            {label}
          </span>
          <p className="text-xs font-normal text-muted-foreground">Filter by category, select, then apply.</p>
        </div>
        {appliedId ? (
          <Badge variant="outline" className="font-dotmatrix text-rx-emerald" aria-live="polite">
            applied
          </Badge>
        ) : (
          <Badge variant="outline" className="font-dotmatrix" aria-live="polite">
            {selected ? selected.label : "none selected"}
          </Badge>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Preset category">
        {categories.map((cat) => (
          <Button
            key={cat}
            type="button"
            size="sm"
            variant={category === cat ? "default" : "outline"}
            disabled={disabled}
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-center text-sm font-normal text-muted-foreground">
          No presets in {category}.
        </p>
      ) : (
        <div role="radiogroup" aria-labelledby={`${fieldId}-label`} className="grid gap-2 sm:grid-cols-2">
          {visible.map((preset) => {
            const isSelected = preset.id === selectedId
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={disabled}
                onClick={() => select(preset.id)}
                className={cn(
                  "flex min-w-0 flex-col gap-1 rounded-lg border border-border/35 bg-muted/40 px-3 py-2.5 text-left outline-none transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
                  isSelected && "border-brand bg-accent text-foreground",
                )}
              >
                <span className="flex items-center gap-1.5 text-sm font-normal">
                  <SlidersHorizontal weight="light" aria-hidden="true" className="size-4 shrink-0 text-brand" />
                  <span className="truncate">{preset.label}</span>
                  {isSelected ? <Check weight="light" aria-label="selected" className="size-4 shrink-0" /> : null}
                  {appliedId === preset.id ? (
                    <span className="ml-auto font-dotmatrix text-xs text-rx-emerald">applied</span>
                  ) : null}
                </span>
                {preset.description ? (
                  <span className="truncate text-xs font-normal text-muted-foreground">{preset.description}</span>
                ) : null}
                {preset.settings ? (
                  <span className="truncate font-dotmatrix text-xs text-muted-foreground">
                    {Object.entries(preset.settings)
                      .map(([key, settingsValue]) => `${key}=${settingsValue}`)
                      .join(" · ")}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      )}

      {selected?.settings ? (
        <div className="rounded-lg border border-border/35 bg-muted/40 p-3" aria-live="polite">
          <p className="pb-1.5 font-dotmatrix text-xs text-muted-foreground">settings · {selected.label}</p>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
            {Object.entries(selected.settings).map(([key, settingsValue]) => (
              <div key={key} className="flex items-baseline justify-between gap-2">
                <dt className="font-dotmatrix text-xs text-muted-foreground">{key}</dt>
                <dd className="truncate font-dotmatrix text-xs text-foreground">{settingsValue}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <div className="flex justify-end">
        <Button type="button" size="sm" disabled={disabled || !selected} onClick={apply}>
          Apply preset
        </Button>
      </div>
    </div>
  )
}

export { PresetPicker }
