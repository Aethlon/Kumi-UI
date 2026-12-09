import { Input } from "@kumi/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kumi/ui/select"
import { Slider } from "@kumi/ui/slider"
import { Switch } from "@kumi/ui/switch"
import { cn } from "@kumi/utils"

import {
  getControls,
  getDefaults,
  getPresets,
  type ControlDef,
  type PresetDef,
} from "./playground"

/*
 * Live props Customize panel rendered below the demo stage (inside the Preview tab).
 * Supports select dropdowns, switches, sliders, text fields, and ReactBits-style
 * segmented chip rows (`chips`). Preset buttons reset the control set cleanly.
 */

function isPresetActive(
  slug: string,
  preset: PresetDef,
  values: Record<string, unknown>,
) {
  const merged = { ...getDefaults(slug), ...preset.values }
  return Object.keys(merged).every((key) => merged[key] === values[key])
}

function Control({
  slug,
  control,
  value,
  onChange,
}: {
  slug: string
  control: ControlDef
  value: unknown
  onChange: (key: string, value: unknown) => void
}) {
  const id = `demo-control-${slug}-${control.key}`

  if (control.type === "select") {
    const current = String(value ?? control.default ?? "")
    return (
      <span className="flex min-h-10 shrink-0 items-center gap-1.5">
        <label htmlFor={id} className="text-micro">
          {control.label}
        </label>
        <Select
          value={current}
          onValueChange={(next) => {
            if (next) onChange(control.key, String(next))
          }}
        >
          <SelectTrigger
            id={id}
            size="sm"
            className="min-h-10 w-fit data-[size=sm]:h-10"
            aria-label={control.label}
          >
            <SelectValue>{current}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {(control.options ?? []).map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </span>
    )
  }

  if (control.type === "chips") {
    const current = String(value ?? control.default ?? "")
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="w-16 shrink-0 text-micro">{control.label}</span>
        <div role="group" aria-label={control.label} className="flex flex-wrap gap-1">
          {(control.options ?? []).map((option) => {
            const active = current === option.value
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(control.key, option.value)}
                className={cn(
                  "rounded-md px-2.5 py-1 font-dotmatrix text-[0.65rem] uppercase transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.97]",
                  active
                    ? "bg-foreground text-background"
                    : "bg-muted/45 text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  if (control.type === "switch") {
    return (
      <span className="flex min-h-9 shrink-0 items-center gap-2 rounded-lg border border-border/25 bg-background/55 px-2.5">
        <Switch
          checked={value === true}
          onCheckedChange={(checked) => onChange(control.key, checked === true)}
          aria-label={control.label}
        />
        {/* Base UI's Switch generates its own id, so the label is a span;
            the switch carries its accessible name via aria-label. */}
        <span className="text-micro">{control.label}</span>
      </span>
    )
  }

  if (control.type === "slider") {
    const numeric =
      typeof value === "number" ? value : Number(control.default ?? 0)
    return (
      <span className="flex min-h-10 shrink-0 items-center gap-1.5">
        <label htmlFor={id} className="text-micro">
          {control.label}
        </label>
        <Slider
          id={id}
          value={[numeric]}
          onValueChange={(next) => {
            const first = Array.isArray(next) ? next[0] : next
            if (typeof first === "number") onChange(control.key, first)
          }}
          min={control.min ?? 0}
          max={control.max ?? 100}
          step={control.step ?? 1}
          className="w-28"
          aria-label={control.label}
        />
        <span className="w-8 text-right font-dotmatrix text-xs text-muted-foreground">
          {numeric}
        </span>
      </span>
    )
  }

  return (
    <span className="flex min-h-10 shrink-0 items-center gap-1.5">
      <label htmlFor={id} className="text-micro">
        {control.label}
      </label>
      <Input
        id={id}
        value={typeof value === "string" ? value : String(control.default ?? "")}
        onChange={(event) => onChange(control.key, event.target.value)}
        className="h-10 min-h-10 w-40"
        aria-label={control.label}
      />
    </span>
  )
}

function DemoControls({
  slug,
  values,
  onChange,
  onPreset,
}: {
  slug: string
  values: Record<string, unknown>
  onChange: (key: string, value: unknown) => void
  onPreset: (preset: PresetDef) => void
}) {
  const controls = getControls(slug)
  const presets = getPresets(slug)

  if (controls.length === 0) return null

  const chipControls = controls.filter((c) => c.type === "chips")
  const inlineControls = controls.filter((c) => c.type !== "chips")

  return (
    <div
      data-slot="demo-controls"
      className="mt-3 flex flex-col gap-3.5 rounded-2xl border border-border/35 bg-card/70 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/25 pb-2.5">
        <span className="text-micro">Customize</span>
        {presets.length > 0 ? (
          <div
            role="group"
            aria-label="Presets"
            className="flex min-w-0 flex-wrap items-center gap-1"
          >
            {presets.map((preset) => {
              const active = isPresetActive(slug, preset, values)
              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onPreset(preset)}
                  className={cn(
                    "inline-flex min-h-7 shrink-0 items-center rounded-md px-2 text-xs font-normal whitespace-nowrap capitalize transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                    active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                  )}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>
        ) : null}
      </div>

      {inlineControls.length > 0 ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
          {inlineControls.map((control) => (
            <Control
              key={control.key}
              slug={slug}
              control={control}
              value={values[control.key]}
              onChange={onChange}
            />
          ))}
        </div>
      ) : null}

      {chipControls.length > 0 ? (
        <div className="grid gap-2.5">
          {chipControls.map((control) => (
            <Control
              key={control.key}
              slug={slug}
              control={control}
              value={values[control.key]}
              onChange={onChange}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { DemoControls }
