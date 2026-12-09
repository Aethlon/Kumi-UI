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
 * Live props toolbar rendered above the demo stage (inside the Preview tab).
 * Preset buttons reset the control set to a named combination; each control
 * writes a single key back through `onChange`.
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

  if (control.type === "switch") {
    return (
      <span className="flex min-h-10 shrink-0 items-center gap-1.5">
        <Switch
          checked={value === true}
          onCheckedChange={(checked) => onChange(control.key, checked === true)}
          className="data-[size=default]:h-6 data-[size=default]:w-11"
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

  return (
    <div
      data-slot="demo-controls"
      className="flex max-w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-2 overflow-x-auto overscroll-x-contain px-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-sm:flex-nowrap max-sm:pr-6 max-sm:[mask-image:linear-gradient(to_right,black_90%,transparent)]"
    >
      {presets.length > 0 ? (
        <span
          role="group"
          aria-label="Presets"
          className="flex min-w-0 flex-wrap items-center gap-1 max-sm:shrink-0 max-sm:flex-nowrap"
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
                  "inline-flex min-h-10 shrink-0 items-center px-2.5 text-xs font-normal whitespace-nowrap text-muted-foreground capitalize transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                  active &&
                    "text-foreground underline decoration-foreground decoration-2 underline-offset-4",
                )}
              >
                {preset.label}
              </button>
            )
          })}
        </span>
      ) : null}
      {presets.length > 0 && controls.length > 0 ? (
        <span aria-hidden className="hidden h-4 w-px shrink-0 bg-border/60 sm:block" />
      ) : null}
      {controls.map((control) => (
        <Control
          key={control.key}
          slug={slug}
          control={control}
          value={values[control.key]}
          onChange={onChange}
        />
      ))}
    </div>
  )
}

export { DemoControls }
