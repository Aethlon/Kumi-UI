import * as React from "react"
import { ArrowClockwise, Code as CodeIcon, Copy, Eye } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kumi/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@kumi/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kumi/ui/tabs"
import { CheckIcon, MoreHorizontalIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import type { DemoEntry } from "./demos"
import { CodeBlock } from "./CodeBlock"
import { DemoControls } from "./DemoControls"
import {
  DemoValuesContext,
  getControls,
  getDefaults,
  type PresetDef,
} from "./playground"

type PreviewTheme = "app" | "dark" | "light"
type PreviewWidth = "compact" | "full"
type PreviewDevice = "desktop" | "tablet" | "mobile"

const PREVIEW_THEMES: { value: PreviewTheme; label: string; title: string }[] = [
  { value: "app", label: "App", title: "Use the app theme" },
  { value: "dark", label: "Dark", title: "Preview in dark, regardless of app theme" },
  { value: "light", label: "Light", title: "Preview in light" },
]

/* Escape hatch for demos whose root is designed to fill the stage width
   instead of shrink-wrapping its content:
   - chart: ChartContainer is `w-full` and its ResponsiveContainer needs a
     definite width — a fit-content parent collapses the measurement.
   - code-block: root is `w-full max-w-xl`; shrink-to-content would size the
     box to the longest line instead of its intended cap.
   - table: container/table are `w-full` datasets meant to span the stage.
   Everything else (avatar grid, button row, kanban/agent boards with fixed
   shrink-0 columns capped by max-w-full, …) keeps the default w-fit. */
const FULL_WIDTH = new Set(["chart", "code-block", "table"])

const PREVIEW_WIDTHS: { value: PreviewWidth; label: string; title: string }[] = [
  { value: "compact", label: "Compact", title: "Compact preview width" },
  { value: "full", label: "Full", title: "Full preview width" },
]

const PREVIEW_DEVICES: { value: PreviewDevice; label: string; title: string }[] = [
  { value: "desktop", label: "Desktop", title: "Desktop preview width" },
  { value: "tablet", label: "Tablet", title: "Tablet preview width" },
  { value: "mobile", label: "Mobile", title: "Mobile preview width" },
]

function PreviewSelect<T extends string>({
  label,
  labelPrefix,
  options,
  value,
  onChange,
}: {
  label: string
  labelPrefix?: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <Select
      value={value}
      onValueChange={(next) => {
        if (next) onChange(next as T)
      }}
    >
      <SelectTrigger size="sm" className="w-fit" aria-label={label}>
        {labelPrefix ? (
          <span className="text-muted-foreground">{labelPrefix}</span>
        ) : null}
        <SelectValue>
          {options.find((option) => option.value === value)?.label ?? value}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/* Segmented pill group used inside the "View" popover — mirrors the
   Preview/Code pill treatment instead of nesting a second Select portal
   inside the popover. */
function ViewGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  disabled = false,
}: {
  label: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  disabled?: boolean
}) {
  return (
    <div className={cn("grid gap-1.5", disabled && "opacity-40")}>
      <span className="text-micro">{label}</span>
      <div
        role="group"
        aria-label={label}
        className="flex rounded-full bg-muted p-0.5"
      >
        {options.map((option) => {
          const selected = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => onChange(option.value)}
              className={cn(
                "flex-1 rounded-full px-2 py-1 text-xs font-normal whitespace-nowrap transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none",
                selected
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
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

function DemoFrame({ entry }: { entry: DemoEntry }) {
  const Demo = entry.Component
  const [resetKey, setResetKey] = React.useState(0)
  const [spins, setSpins] = React.useState(0)
  const [copied, setCopied] = React.useState(false)
  const [previewTheme, setPreviewTheme] = React.useState<PreviewTheme>("app")
  const [previewWidth, setPreviewWidth] = React.useState<PreviewWidth>("full")
  const [device, setDevice] = React.useState<PreviewDevice>("desktop")
  /* Playground values for this slug, seeded from PLAYGROUND defaults. The
     frame stays mounted across slug navigation, so a slug change reseeds
     during render (React's adjust-state-on-prop-change pattern). */
  const [values, setValues] = React.useState<Record<string, unknown>>(() =>
    getDefaults(entry.slug),
  )
  const [valuesSlug, setValuesSlug] = React.useState(entry.slug)
  if (valuesSlug !== entry.slug) {
    setValuesSlug(entry.slug)
    setValues(getDefaults(entry.slug))
  }
  const hasControls = getControls(entry.slug).length > 0

  function handleValueChange(key: string, value: unknown) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  function handlePreset(preset: PresetDef) {
    setValues({ ...getDefaults(entry.slug), ...preset.values })
  }

  const stageMaxWidth =
    device === "mobile"
      ? "24rem"
      : device === "tablet"
        ? "48rem"
        : previewWidth === "compact"
          ? "28rem"
          : "42rem"

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(entry.code.trim())
      setCopied(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  function reset() {
    setSpins((value) => value + 1)
    setResetKey((value) => value + 1)
    setValues(getDefaults(entry.slug))
  }

  return (
    <Tabs defaultValue="preview" className="gap-4">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <TabsList className="h-auto w-fit rounded-full bg-muted p-1">
          <TabsTrigger
            value="preview"
            className="gap-1.5 rounded-full px-3.5 py-1.5 group-data-[variant=default]/tabs-list:data-active:bg-card group-data-[variant=default]/tabs-list:data-active:shadow-[var(--shadow-surface)]"
          >
            <Eye size={14} weight="light" />
            Preview
          </TabsTrigger>
          <TabsTrigger
            value="code"
            className="gap-1.5 rounded-full px-3.5 py-1.5 group-data-[variant=default]/tabs-list:data-active:bg-card group-data-[variant=default]/tabs-list:data-active:shadow-[var(--shadow-surface)]"
          >
            <CodeIcon size={14} weight="light" />
            Code
          </TabsTrigger>
        </TabsList>

        <div className="flex flex-wrap items-center gap-1.5">
          <PreviewSelect
            label="Theme"
            labelPrefix="Theme"
            options={PREVIEW_THEMES}
            value={previewTheme}
            onChange={setPreviewTheme}
          />
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="View settings"
                  title="View settings"
                />
              }
            >
              <MoreHorizontalIcon />
            </PopoverTrigger>
            <PopoverContent align="end" className="w-56 gap-3">
              <PopoverTitle>View</PopoverTitle>
              <ViewGroup
                label="Device"
                options={PREVIEW_DEVICES}
                value={device}
                onChange={setDevice}
              />
              <ViewGroup
                label="Width"
                options={PREVIEW_WIDTHS}
                value={previewWidth}
                onChange={setPreviewWidth}
                disabled={device !== "desktop"}
              />
              <div aria-hidden className="h-px bg-border/60" />
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start gap-2"
                onClick={reset}
              >
                <span
                  className="inline-flex transition-transform duration-500 ease-[var(--ease-smooth)]"
                  style={{ transform: `rotate(${spins * 360}deg)` }}
                >
                  <ArrowClockwise size={14} weight="light" />
                </span>
                Reset preview
              </Button>
            </PopoverContent>
          </Popover>
          <Button size="sm" onClick={copyCode} className="gap-1.5">
            {copied ? (
              <CheckIcon className="text-brand" />
            ) : (
              <Copy size={14} weight="light" />
            )}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </div>

      <TabsContent value="preview">
        {hasControls ? (
          <DemoControls
            slug={entry.slug}
            values={values}
            onChange={handleValueChange}
            onPreset={handlePreset}
          />
        ) : null}
        <div
          data-stage-theme={previewTheme === "dark" ? "dark" : undefined}
          className={cn(
            "relative overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
            previewTheme === "light" && "light",
          )}
        >
          <div className="relative flex min-h-[18rem] items-center justify-center px-6 py-8 sm:min-h-[26rem] sm:py-10">
            {/* True centering, independent of the demo root's own classes:
                the stage row centers the wrapper, the wrapper row centers
                the demo, and `[&>*]:w-fit` shrink-wraps block/grid roots
                (e.g. avatar's `grid`) to their content so they center
                instead of stretching full-width with left-aligned rows.
                FULL_WIDTH slugs opt back into w-full (see allowlist above).
                `max-w-full` keeps fit-content from overflowing the stage. */}
            <div
              key={`${entry.slug}-${resetKey}`}
              className={cn(
                "flex w-full justify-center transition-[max-width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] [&>*]:mx-auto [&>*]:max-w-full",
                FULL_WIDTH.has(entry.slug)
                  ? "[&>*]:w-full"
                  : "[&>*]:w-fit",
              )}
              style={{ maxWidth: stageMaxWidth }}
            >
              <DemoValuesContext.Provider value={values}>
                <Demo />
              </DemoValuesContext.Provider>
            </div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="code">
        <CodeBlock code={entry.code} />
      </TabsContent>
    </Tabs>
  )
}

export { DemoFrame }
