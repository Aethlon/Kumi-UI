import * as React from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "motion/react"
import { Code as CodeIcon, Copy, CornersIn, CornersOut, Eye } from "@phosphor-icons/react"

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

import { loadDemoComponent, type DemoEntry } from "./demos"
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
  "agent-activity-log",
  "agent-board",
  "agent-branches",
  "agent-crew",
  "agent-findings",
  "agent-flame-graph",
  "agent-graph",
  "agent-handoff",
  "agent-inbox",
  "agent-lanes",
  "agent-ledger",
  "agent-loop",
  "agent-metro-map",
  "agent-org-chart",
  "agent-overlap-map",
  "agent-plan",
  "agent-queue",
  "agent-recap",
  "agent-router",
  "agent-sequence",
  "agent-state-machine",
  "agent-steering",
  "agent-timing",
  "ai-form-builder",
  "api-playground",
  "approval-gates",
  "artboard",
  "asset-card",
  "asset-grid",
  "asset-list",
  "asset-picker",
  "audio-card",
  "audio-player-card",
  "before-after-slider",
  "block-builder",
  "block-card",
  "breakdown-chart",
  "brush-tools",
  "canvas-frame",
  "canvas-toolbar",
  "case-model",
  "character-card",
  "chart",
  "chart-artifact",
  "chart-widget",
  "chat-composer",
  "code-artifact",
  "code-block",
  "code-editor",
  "conflict-radar",
  "cost-waterfall",
  "critical-path",
  "cta-block",
  "data-table",
  "deep-research-progress",
  "delegate-board",
  "diff-timeline",
  "diff-viewer",
  "embed-block",
  "embed-card",
  "extraction-review",
  "fan-out-grid",
  "faq-block",
  "feature-block",
  "field-builder",
  "flow-builder",
  "form-block",
  "form-preview",
  "funnel-chart",
  "gallery-block",
  "gantt-chart",
  "generated-chart-card",
  "generated-list-card",
  "generated-table-card",
  "generated-text-card",
  "generation-card",
  "generation-grid",
  "generation-history",
  "guardrail-funnel",
  "guidance-slider",
  "handoff-relay",
  "handoff-swimlanes",
  "hero-block",
  "image-carousel",
  "image-compare",
  "image-editor-bar",
  "image-grid",
  "image-preview",
  "image-tools",
  "inpaint-canvas",
  "judge-bracket",
  "kanban-board",
  "kpi-chart",
  "latency-range",
  "lattice-loader",
  "layout-card",
  "live-preview",
  "mask-editor",
  "media-card",
  "media-grid",
  "media-row",
  "metering-chart",
  "model-picker-gen",
  "node-canvas",
  "page-builder-bar",
  "parallel-attempts",
  "plan-vs-actual",
  "preset-card",
  "pricing-block",
  "prompt-gallery",
  "repo-map",
  "resizable",
  "run-controls",
  "run-window",
  "sampler-picker",
  "scene-card",
  "scheduled-runs",
  "schema-builder",
  "script-card",
  "section-block",
  "seed-control",
  "source-map",
  "steps-slider",
  "storyboard-board",
  "style-card",
  "style-picker",
  "sunburst-chart",
  "table",
  "table-artifact",
  "template-card",
  "template-gallery",
  "testimonial-block",
  "token-budget",
  "token-flow",
  "token-forecast",
  "token-usage-chart",
  "tool-calls-network",
  "trace-waterfall",
  "treemap",
  "trend-chart",
  "variant-grid",
  "video-card",
  "video-preview",
  "video-timeline",
  "voice-card",
  "voice-picker",
  "waveform-editor",
  "widget-block",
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

/* Matte skeleton shown while a lazy example chunk loads — quiet token
   surfaces only, and still when the user prefers reduced motion. */
function DemoSkeleton() {
  return (
    <div aria-hidden className="flex w-full max-w-md flex-col gap-3">
      <div className="h-24 animate-pulse rounded-2xl bg-muted motion-reduce:animate-none" />
      <div className="h-3 w-2/3 animate-pulse rounded bg-muted motion-reduce:animate-none" />
      <div className="h-3 w-1/2 animate-pulse rounded bg-muted motion-reduce:animate-none" />
      <span className="sr-only">Loading preview…</span>
    </div>
  )
}

function LazyDemo({ slug, title }: { slug: string; title: string }) {
  const Demo = loadDemoComponent(slug)
  if (!Demo) {
    return (
      <p className="text-sm font-normal text-muted-foreground">
        No preview available for {title}.
      </p>
    )
  }
  return (
    <React.Suspense fallback={<DemoSkeleton />}>
      <Demo />
    </React.Suspense>
  )
}

function DemoFrame({ entry }: { entry: DemoEntry }) {
  const [copied, setCopied] = React.useState(false)
  const [fullscreen, setFullscreen] = React.useState(false)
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

  React.useEffect(() => {
    if (!fullscreen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFullscreen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [fullscreen])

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

  const stageDotStyle = {
    backgroundImage:
      "radial-gradient(color-mix(in srgb, var(--foreground) 20%, transparent) 1px, transparent 1px)",
    backgroundSize: "20px 20px",
  } as const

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
        </div>

        <div className="ml-auto flex shrink-0 items-center justify-end gap-1 sm:gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFullscreen(true)}
            className="min-h-10 min-w-10 gap-1.5 px-2.5 max-sm:w-10 max-sm:px-0"
            aria-label="Open fullscreen preview"
            title="Open fullscreen preview"
          >
            <CornersOut size={14} weight="light" aria-hidden />
            <span className="max-sm:hidden">Fullscreen</span>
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
          <div
            data-stage-frame
            data-stage-theme={previewTheme === "dark" ? "dark" : undefined}
            data-theme-transition={themeTransition ? "true" : undefined}
            style={stageDotStyle}
            className={cn(
              "relative overflow-hidden rounded-2xl border border-border/35 bg-background/85",
              previewTheme === "light" && "light",
            )}
          >
            <div className="flex min-h-[280px] flex-col px-5 pt-4 pb-6 sm:min-h-[340px] sm:px-8 sm:pt-5 sm:pb-8">
              <div className="flex items-center justify-end gap-3 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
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

              {/* Generous centered stage even for compact previews */}
              <div className="flex flex-1 items-center justify-center py-4 sm:py-6">
                <StageDemo
                  key={entry.slug}
                  maxWidth={stageMaxWidth}
                  fullWidth={FULL_WIDTH.has(entry.slug)}
                  values={values}
                >
                  <LazyDemo slug={entry.slug} title={entry.title} />
                </StageDemo>
              </div>
            </div>
          </div>

          {hasControls ? (
            <DemoControls
              slug={entry.slug}
              values={values}
              onChange={handleValueChange}
              onPreset={handlePreset}
            />
          ) : null}
        </TabsContent>

        <TabsContent value="code" className="stage-panel">
          <CodeBlock code={entry.code} />
        </TabsContent>
      </div>

      {fullscreen
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${entry.title} fullscreen preview`}
              data-stage-theme={previewTheme === "dark" ? "dark" : undefined}
              data-theme-transition={themeTransition ? "true" : undefined}
              className={cn(
                "fixed inset-0 z-50 flex flex-col bg-background text-foreground",
                previewTheme === "light" && "light",
              )}
              style={stageDotStyle}
            >
              <div className="flex items-center justify-between gap-3 border-b border-border/30 bg-background/90 px-5 py-3 sm:px-8">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="truncate text-sm font-normal text-foreground">
                    {entry.title}
                  </span>
                  <span className="hidden font-dotmatrix text-[0.62rem] text-muted-foreground uppercase sm:inline">
                    {entry.slug} · ESC TO EXIT
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <PreviewSelect
                    label="Fullscreen theme"
                    labelPrefix="Theme"
                    options={PREVIEW_THEMES}
                    value={previewTheme}
                    onChange={changeTheme}
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setFullscreen(false)}
                    className="min-h-10 gap-1.5"
                    aria-label="Exit fullscreen preview"
                  >
                    <CornersIn size={14} weight="light" aria-hidden />
                    Exit fullscreen
                  </Button>
                </div>
              </div>

              <div className="flex flex-1 flex-col overflow-auto p-6 sm:p-10">
                <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center">
                  <StageDemo
                    key={`${entry.slug}-fs`}
                    maxWidth={FULL_WIDTH.has(entry.slug) ? "72rem" : stageMaxWidth}
                    fullWidth={FULL_WIDTH.has(entry.slug)}
                    values={values}
                  >
                    <LazyDemo slug={entry.slug} title={entry.title} />
                  </StageDemo>
                </div>
                {hasControls ? (
                  <div className="mx-auto w-full max-w-5xl pt-4">
                    <DemoControls
                      slug={entry.slug}
                      values={values}
                      onChange={handleValueChange}
                      onPreset={handlePreset}
                    />
                  </div>
                ) : null}
              </div>
            </div>,
            document.body,
          )
        : null}
    </Tabs>
  )
}

export { DemoFrame }
