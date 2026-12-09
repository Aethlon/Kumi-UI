import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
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
import { easeSnappy, fadeUp, staggerContainer } from "@kumi/ui/motion"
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

const THEME_LABELS: Record<PreviewTheme, string> = {
  app: "App",
  dark: "Dark",
  light: "Light",
}

/* Escape hatch for demos whose root is designed to fill the stage width
   instead of shrink-wrapping its content:
   - chart: ChartContainer is `w-full` and its ResponsiveContainer needs a
     definite width — a fit-content parent collapses the measurement.
   - code-block: root is `w-full max-w-xl`; shrink-to-content would size the
     box to the longest line instead of its intended cap.
   - table: container/table are `w-full` datasets meant to span the stage.
   Everything else (avatar grid, button row, kanban/agent boards with fixed
   shrink-0 columns capped by max-w-full, …) keeps the default w-fit. */
const FULL_WIDTH = new Set([
  "agent-branches",
  "agent-flame-graph",
  "agent-graph",
  "agent-lanes",
  "agent-loop",
  "agent-metro-map",
  "agent-sequence",
  "agent-timing",
  "api-playground",
  "breakdown-chart",
  "chart",
  "chart-artifact",
  "chart-widget",
  "code-artifact",
  "code-block",
  "code-editor",
  "conflict-radar",
  "cost-waterfall",
  "critical-path",
  "data-table",
  "deep-research-progress",
  "delegate-board",
  "diff-timeline",
  "diff-viewer",
  "flow-builder",
  "funnel-chart",
  "gantt-chart",
  "guardrail-funnel",
  "handoff-swimlanes",
  "judge-bracket",
  "kanban-board",
  "kpi-chart",
  "latency-range",
  "live-preview",
  "metering-chart",
  "plan-vs-actual",
  "repo-map",
  "resizable",
  "scheduled-runs",
  "source-map",
  "sunburst-chart",
  "table",
  "table-artifact",
  "token-budget",
  "token-flow",
  "token-forecast",
  "token-usage-chart",
  "tool-calls-network",
  "trace-waterfall",
  "treemap",
  "trend-chart",
])

const PREVIEW_WIDTHS: { value: PreviewWidth; label: string; title: string }[] = [
  { value: "compact", label: "Compact", title: "Compact preview width" },
  { value: "full", label: "Full", title: "Full preview width" },
]

const PREVIEW_DEVICES: { value: PreviewDevice; label: string; title: string }[] = [
  { value: "desktop", label: "Desktop", title: "Desktop preview width" },
  { value: "tablet", label: "Tablet", title: "Tablet preview width" },
  { value: "mobile", label: "Mobile", title: "Mobile preview width" },
]

const DEVICE_LABELS: Record<PreviewDevice, string> = {
  desktop: "Desktop",
  tablet: "Tablet",
  mobile: "Mobile",
}

/* Stage choreography kept local to the frame rather than the token sheet:
   — the Preview/Code panels crossfade with a 6px rise on the eased layout
     curve, and the outgoing panel leaves the flow (Base UI keeps it mounted
     for one animation) so the stage height stays content-driven;
   — a theme switch briefly transitions every surface token instead of
     snapping;
   — static demos cascade their immediate children in on mount/replay.
   The prefers-reduced-motion block at the end removes all of it; the global
   MotionConfig handles the motion primitives. */
const STAGE_CSS = `
.stage-panel {
  transition:
    opacity var(--duration-layout) var(--ease-smooth),
    translate var(--duration-layout) var(--ease-smooth);
}
.stage-panel[data-starting-style] {
  opacity: 0;
  translate: 0 6px;
}
.stage-panel[data-ending-style] {
  position: absolute;
  inset: 0 0 auto;
  opacity: 0;
  translate: 0 -6px;
  pointer-events: none;
}
[data-stage-frame][data-theme-transition],
[data-stage-frame][data-theme-transition] * {
  transition-property: background-color, border-color, color, fill, stroke, box-shadow;
  transition-duration: var(--duration-layout);
  transition-timing-function: var(--ease-smooth);
}
@keyframes kumi-stage-child-in {
  from { opacity: 0; transform: translate3d(0, 6px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
[data-stage-canvas] > *:not(:only-child),
[data-stage-canvas] > *:only-child > * {
  animation: kumi-stage-child-in var(--duration-enter) var(--ease-smooth) backwards;
}
[data-stage-canvas] > *:not(:only-child):nth-child(1),
[data-stage-canvas] > *:only-child > *:nth-child(1) { animation-delay: 40ms; }
[data-stage-canvas] > *:not(:only-child):nth-child(2),
[data-stage-canvas] > *:only-child > *:nth-child(2) { animation-delay: 80ms; }
[data-stage-canvas] > *:not(:only-child):nth-child(3),
[data-stage-canvas] > *:only-child > *:nth-child(3) { animation-delay: 120ms; }
[data-stage-canvas] > *:not(:only-child):nth-child(4),
[data-stage-canvas] > *:only-child > *:nth-child(4) { animation-delay: 160ms; }
[data-stage-canvas] > *:not(:only-child):nth-child(5),
[data-stage-canvas] > *:only-child > *:nth-child(5) { animation-delay: 200ms; }
[data-stage-canvas] > *:not(:only-child):nth-child(6),
[data-stage-canvas] > *:only-child > *:nth-child(6) { animation-delay: 240ms; }
[data-stage-canvas] > *:not(:only-child):nth-child(7),
[data-stage-canvas] > *:only-child > *:nth-child(7) { animation-delay: 280ms; }
[data-stage-canvas] > *:not(:only-child):nth-child(n + 8),
[data-stage-canvas] > *:only-child > *:nth-child(n + 8) { animation-delay: 320ms; }
@media (prefers-reduced-motion: reduce) {
  .stage-panel,
  [data-stage-frame][data-theme-transition],
  [data-stage-frame][data-theme-transition] * {
    transition: none !important;
  }
  [data-stage-canvas] > *,
  [data-stage-canvas] > * > * {
    animation: none !important;
  }
}
`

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
      <SelectTrigger
        size="sm"
        className="min-w-10 w-fit data-[size=sm]:h-10 max-sm:px-2 max-sm:[&_[data-slot=select-value]]:hidden"
        aria-label={label}
      >
        {labelPrefix ? (
          <span className="text-muted-foreground max-sm:hidden">{labelPrefix}</span>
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

/* Flat underline group used inside the "View" popover — mirrors the
   Preview/Code line-tab treatment instead of nesting a second Select
   portal inside the popover. */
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
        className="flex gap-4 border-b border-border/40"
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
                "relative inline-flex min-h-10 flex-1 items-center justify-center px-1.5 py-2 text-xs font-normal whitespace-nowrap transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none",
                selected
                  ? "text-foreground after:absolute after:inset-x-1.5 after:bottom-[-1px] after:h-0.5 after:bg-foreground after:content-['']"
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

/* Entry animation for the demo itself. The page shell wraps every route in
   `AnimatePresence initial={false}`, whose presence context suppresses the
   `initial` prop on motion components mounted beneath it. So we start from
   the `hidden` variant explicitly (initial={false} + animate="hidden") and
   flip to `visible` after two frames — that re-arms the eased `fadeUp`
   stagger on every mount, including a Replay remount. */
function StageDemo({
  maxWidth,
  fullWidth,
  values,
  children,
}: {
  maxWidth: string
  fullWidth: boolean
  values: Record<string, unknown>
  children: React.ReactNode
}) {
  const [entered, setEntered] = React.useState(false)

  React.useEffect(() => {
    let inner = 0
    const outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(() => setEntered(true))
    })
    return () => {
      window.cancelAnimationFrame(outer)
      window.cancelAnimationFrame(inner)
    }
  }, [])

  return (
    <motion.div
      initial={false}
      animate={entered ? "visible" : "hidden"}
      variants={staggerContainer}
      className="flex w-full justify-center transition-[max-width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]"
      style={{ maxWidth }}
    >
      <motion.div
        variants={fadeUp}
        data-stage-canvas
        className={cn(
          "flex w-full justify-center [&>*]:mx-auto [&>*]:max-w-full",
          fullWidth && "[&>*]:w-full",
        )}
      >
        <DemoValuesContext.Provider value={values}>
          {children}
        </DemoValuesContext.Provider>
      </motion.div>
    </motion.div>
  )
}

function LiveBadge() {
  return (
    <span
      data-live-badge
      title="This preview is live — use the controls, switch theme or replay it"
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 font-dotmatrix text-[0.6rem] tracking-widest text-brand uppercase max-sm:px-2"
    >
      <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand" />
      <span className="max-sm:hidden">Live</span>
    </span>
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
  const [themeTransition, setThemeTransition] = React.useState(false)
  const themeTimer = React.useRef<number | null>(null)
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

  function changeTheme(next: PreviewTheme) {
    if (next === previewTheme) return
    setPreviewTheme(next)
    /* Transition surfaces only while the token values swap, so ordinary
       hover/active colour changes keep their micro timing. */
    setThemeTransition(true)
    if (themeTimer.current !== null) window.clearTimeout(themeTimer.current)
    themeTimer.current = window.setTimeout(() => {
      setThemeTransition(false)
      themeTimer.current = null
    }, 520)
  }

  React.useEffect(
    () => () => {
      if (themeTimer.current !== null) window.clearTimeout(themeTimer.current)
    },
    [],
  )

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

  /* Replay = remount the demo through a new key (re-runs its entry
     animation and drops any internal demo state) plus reseed the controls. */
  function replay() {
    setSpins((value) => value + 1)
    setResetKey((value) => value + 1)
    setValues(getDefaults(entry.slug))
  }

  return (
    <Tabs defaultValue="preview" className="gap-4">
      <style>{STAGE_CSS}</style>
      <div className="flex flex-nowrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <TabsList
            variant="line"
            className="group-data-horizontal/tabs:h-10 w-fit shrink-0 gap-2 border-b border-border/40 pb-[5px] sm:gap-6"
          >
            <TabsTrigger value="preview" className="h-full min-h-10 px-1.5 py-2 sm:px-2.5">
              <span aria-hidden className="inline-flex max-sm:hidden">
                <Eye size={14} weight="light" />
              </span>
              Preview
            </TabsTrigger>
            <TabsTrigger value="code" className="h-full min-h-10 px-1.5 py-2 sm:px-2.5">
              <span aria-hidden className="inline-flex max-sm:hidden">
                <CodeIcon size={14} weight="light" />
              </span>
              Code
            </TabsTrigger>
          </TabsList>
          <LiveBadge />
        </div>

        <div className="ml-auto flex shrink-0 items-center justify-end gap-1 sm:gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={replay}
            className="min-h-10 min-w-10 gap-1.5 px-2.5 max-sm:w-10 max-sm:px-0"
            aria-label="Replay preview"
            title="Replay preview"
          >
            <span
              aria-hidden
              className="inline-flex transition-transform duration-500 ease-[var(--ease-smooth)]"
              style={{ transform: `rotate(${spins * 360}deg)` }}
            >
              <ArrowClockwise size={14} weight="light" />
            </span>
            <span className="max-sm:hidden">Replay</span>
          </Button>
          <PreviewSelect
            label="Theme"
            labelPrefix="Theme"
            options={PREVIEW_THEMES}
            value={previewTheme}
            onChange={changeTheme}
          />
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="size-10 min-h-10 min-w-10"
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
                className="min-h-10 w-full justify-start gap-2"
                onClick={replay}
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
          <Button
            size="sm"
            onClick={copyCode}
            className="min-h-10 min-w-10 gap-1.5 px-2.5 max-sm:w-10 max-sm:px-0"
            aria-label={copied ? "Copied" : "Copy code"}
          >
            {copied ? (
              <CheckIcon className="text-brand" />
            ) : (
              <Copy size={14} weight="light" />
            )}
            <span className="max-sm:hidden">{copied ? "Copied" : "Copy"}</span>
          </Button>
        </div>
      </div>

      <div className="relative">
        <TabsContent value="preview" className="stage-panel">
          {hasControls ? (
            <DemoControls
              slug={entry.slug}
              values={values}
              onChange={handleValueChange}
              onPreset={handlePreset}
            />
          ) : null}
          <div
            data-stage-frame
            data-stage-theme={previewTheme === "dark" ? "dark" : undefined}
            data-theme-transition={themeTransition ? "true" : undefined}
            className={cn(
              "relative border-t border-border/40 bg-transparent",
              previewTheme === "light" && "light",
            )}
          >
            <div className="flex min-h-40 flex-col px-5 pt-5 pb-5 sm:min-h-0 sm:px-8 sm:pt-8 sm:pb-8">
              <div className="flex items-center justify-between gap-3 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-brand" />
                  Live preview
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${previewTheme}-${device}-${previewWidth}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={easeSnappy}
                    className="inline-block text-right"
                  >
                    {THEME_LABELS[previewTheme]}
                    {" · "}
                    {DEVICE_LABELS[device]}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* True centering, independent of the demo root's own classes:
                  the stage row centers the wrapper, the wrapper row centers
                  the demo, and `[&>*]:w-fit` shrink-wraps block/grid roots
                  (e.g. avatar's `grid`) to their content so they center
                  instead of stretching full-width with left-aligned rows.
                  FULL_WIDTH slugs opt back into w-full (see allowlist above).
                  `max-w-full` keeps fit-content from overflowing the stage. */}
              <div className="mt-5 flex flex-1 items-center justify-center sm:mt-6">
                <StageDemo
                  key={`${entry.slug}-${resetKey}`}
                  maxWidth={stageMaxWidth}
                  fullWidth={FULL_WIDTH.has(entry.slug)}
                  values={values}
                >
                  <Demo />
                </StageDemo>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="code" className="stage-panel">
          <CodeBlock code={entry.code} />
        </TabsContent>
      </div>
    </Tabs>
  )
}

export { DemoFrame }
