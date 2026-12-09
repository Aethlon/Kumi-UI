import * as React from "react"

/*
 * Props playground registry.
 *
 * Each slug lists the controls shown above its demo stage. DemoFrame owns the
 * live values (seeded from `getDefaults`) and provides them through
 * `DemoValuesContext`; demos read them with `useDemoValues(slug)` and apply
 * them to the underlying component. When a demo renders without a provider
 * (tests, isolated usage) the hook falls back to these same defaults, so the
 * demo still renders standalone.
 */

export type ControlDef = {
  key: string
  label: string
  type: "select" | "switch" | "slider" | "text" | "chips"
  options?: { value: string; label: string }[]
  min?: number
  max?: number
  step?: number
  default: unknown
}

export type PresetDef = { label: string; values: Record<string, unknown> }

export type DemoValues = Record<string, unknown>

export const DemoValuesContext =
  React.createContext<DemoValues | null>(null)

function select(
  key: string,
  label: string,
  values: readonly string[],
  defaultValue: string,
): ControlDef {
  return {
    key,
    label,
    type: "select",
    options: values.map((value) => ({ value, label: value })),
    default: defaultValue,
  }
}

function chips(
  key: string,
  label: string,
  values: readonly string[],
  defaultValue: string,
): ControlDef {
  return {
    key,
    label,
    type: "chips",
    options: values.map((value) => ({ value, label: value })),
    default: defaultValue,
  }
}

function labelledSelect(
  key: string,
  label: string,
  options: { value: string; label: string }[],
  defaultValue: string,
): ControlDef {
  return { key, label, type: "select", options, default: defaultValue }
}

function toggle(key: string, label: string, defaultValue = false): ControlDef {
  return { key, label, type: "switch", default: defaultValue }
}

function slider(
  key: string,
  label: string,
  defaultValue: number,
  min = 0,
  max = 100,
  step = 5,
): ControlDef {
  return { key, label, type: "slider", min, max, step, default: defaultValue }
}

function text(key: string, label: string, defaultValue: string): ControlDef {
  return { key, label, type: "text", default: defaultValue }
}

const BUTTON_VARIANTS = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const

export const PLAYGROUND: Record<string, ControlDef[]> = {
  button: [
    select("variant", "Variant", BUTTON_VARIANTS, "default"),
    select("size", "Size", ["default", "sm", "lg", "xs"], "default"),
    toggle("disabled", "Disabled"),
    toggle("loading", "Loading"),
  ],
  badge: [
    select(
      "variant",
      "Variant",
      ["default", "secondary", "outline", "destructive", "ghost", "link"],
      "default",
    ),
  ],
  alert: [select("variant", "Variant", ["default", "destructive"], "default")],
  avatar: [select("size", "Size", ["sm", "default", "lg"], "default")],
  toggle: [
    select("variant", "Variant", ["default", "outline"], "default"),
    select("size", "Size", ["default", "sm", "lg"], "default"),
    toggle("pressed", "Pressed"),
    toggle("disabled", "Disabled"),
  ],
  chip: [
    select(
      "variant",
      "Variant",
      ["muted", "default", "secondary", "outline", "brand"],
      "brand",
    ),
    toggle("selected", "Selected", true),
  ],
  input: [
    toggle("disabled", "Disabled"),
    toggle("invalid", "Invalid"),
    text("placeholder", "Placeholder", "AETHLON-02"),
  ],
  textarea: [
    toggle("disabled", "Disabled"),
    toggle("invalid", "Invalid"),
    text("placeholder", "Placeholder", "Log observations for the relay operator."),
  ],
  switch: [
    toggle("checked", "Checked"),
    select("size", "Size", ["default", "sm"], "default"),
  ],
  checkbox: [toggle("checked", "Checked", true), toggle("disabled", "Disabled")],
  slider: [slider("value", "Value", 60)],
  progress: [slider("value", "Value", 62)],
  "radial-progress": [
    slider("value", "Value", 72),
    toggle("accent", "Accent", true),
  ],
  tabs: [select("variant", "Variant", ["default", "line"], "line")],
  select: [
    select("size", "Size", ["default", "sm"], "default"),
    toggle("disabled", "Disabled"),
  ],
  combobox: [
    toggle("loading", "Loading"),
    toggle("disabled", "Disabled"),
    text("placeholder", "Placeholder", "Search relays…"),
  ],
  card: [select("size", "Size", ["default", "sm"], "default")],
  spinner: [
    labelledSelect(
      "size",
      "Size",
      [
        { value: "sm", label: "sm" },
        { value: "default", label: "default" },
        { value: "lg", label: "lg" },
        { value: "xl", label: "xl" },
      ],
      "default",
    ),
  ],
  "metric-card": [
    select("trend", "Trend", ["up", "down", "flat"], "up"),
    toggle("live", "Live"),
  ],
  stat: [
    select("trend", "Trend", ["up", "down", "flat"], "up"),
    toggle("live", "Live"),
  ],
  separator: [
    select("orientation", "Orientation", ["horizontal", "vertical"], "horizontal"),
  ],
  dialog: [toggle("showCloseButton", "Close button", true)],
  sheet: [
    select("side", "Side", ["right", "left", "top", "bottom"], "right"),
    toggle("showCloseButton", "Close button", true),
  ],
  drawer: [toggle("showSwipeHandle", "Swipe handle", true)],
  tooltip: [
    select("side", "Side", ["top", "right", "bottom", "left"], "top"),
  ],
  popover: [
    select("align", "Align", ["start", "center", "end"], "center"),
    select("side", "Side", ["bottom", "top", "right", "left"], "bottom"),
  ],
  "dropdown-menu": [
    select("align", "Align", ["start", "center", "end"], "start"),
    select("side", "Side", ["bottom", "top", "right", "left"], "bottom"),
  ],
  accordion: [toggle("multiple", "Multiple open")],
  marker: [
    select("variant", "Variant", ["default", "separator", "border"], "default"),
  ],
  "agent-card": [
    select(
      "status",
      "Status",
      ["running", "complete", "paused", "error", "idle", "online", "busy", "offline"],
      "running",
    ),
    slider("progress", "Progress", 62),
  ],
  "tool-call": [
    select("status", "Status", ["complete", "running", "error", "pending"], "complete"),
  ],
  "approval-card": [
    select("risk", "Risk", ["low", "medium", "high"], "high"),
  ],
  "context-meter": [
    slider("percent", "Used", 55),
    toggle("showSegments", "Segments", true),
  ],
  "prompt-composer": [toggle("streaming", "Streaming")],
  "code-block": [
    toggle("showLineNumbers", "Line numbers", true),
    toggle("highlight", "Highlight", true),
  ],
  terminal: [
    text("branch", "Branch", "main"),
    toggle("showCursor", "Cursor", true),
  ],
  empty: [select("variant", "Variant", ["icon", "default"], "icon")],
  "lattice-loader": [
    chips(
      "pattern",
      "Pattern",
      ["diagonal", "wave", "spiral", "ripple", "snake", "corners", "pulse"],
      "diagonal",
    ),
    chips(
      "tone",
      "Tone",
      ["sky", "emerald", "amber", "violet", "spectrum", "mono"],
      "sky",
    ),
    chips("shape", "Shape", ["rounded", "circle", "square"], "rounded"),
    chips("speed", "Speed", ["slow", "normal", "fast"], "normal"),
  ],
  "ai-form-builder": [
    chips("variant", "Surface", ["default", "quiet"], "default"),
    toggle("disabled", "Disabled"),
  ],
  artboard: [
    chips("size", "Density", ["default", "sm"], "default"),
    toggle("rulers", "Show rulers", true),
    toggle("disabled", "Disabled"),
  ],
  "aspect-picker": [
    chips("size", "Size", ["md", "sm"], "md"),
    toggle("disabled", "Disabled"),
  ],
  "audio-card": [
    chips("variant", "Variant", ["default", "muted", "quiet"], "default"),
    toggle("disabled", "Disabled"),
  ],
  "audio-player-card": [
    toggle("queueOpen", "Show queue", false),
    toggle("disabled", "Disabled"),
  ],
  "before-after-slider": [
    toggle("showLabels", "Show labels", true),
  ],
  "block-builder": [
    chips("variant", "Variant", ["default", "plain"], "default"),
    chips("size", "Size", ["default", "sm"], "default"),
  ],
  "canvas-frame": [
    chips("aspect", "Aspect", ["16/9", "4/3", "1/1", "9/16"], "16/9"),
    toggle("disabled", "Disabled"),
  ],
  "cta-block": [
    chips("surface", "Surface", ["tonal", "flat"], "tonal"),
    toggle("disabled", "Disabled"),
  ],
  "embed-block": [
    chips("aspect", "Aspect", ["16/9", "4/3", "21/9"], "16/9"),
    chips("variant", "Variant", ["default", "quiet"], "default"),
  ],
  "faq-block": [
    chips("mode", "Expand mode", ["single", "multiple"], "single"),
    chips("variant", "Surface", ["default", "card"], "card"),
  ],
  "form-block": [
    chips("surface", "Surface", ["card", "tonal", "flat"], "card"),
    toggle("showNameField", "Show name field", false),
    toggle("disabled", "Disabled"),
  ],
  "generated-text-card": [
    chips("variant", "Variant", ["default", "quiet"], "default"),
    chips("size", "Size", ["md", "sm"], "md"),
    toggle("disabled", "Disabled"),
  ],
  "generation-card": [
    chips("variant", "Variant", ["default", "quiet"], "default"),
    chips("tone", "Tone wash", ["sky", "emerald", "violet", "amber", "rose"], "sky"),
  ],
  "generation-grid": [
    toggle("loading", "Loading slots", false),
  ],
  "guidance-slider": [
    chips("size", "Size", ["md", "sm"], "md"),
    toggle("disabled", "Disabled"),
  ],
  "hero-block": [
    chips("align", "Alignment", ["left", "center"], "center"),
    toggle("accent", "Emphasis word", true),
  ],
  "image-carousel": [
    chips("aspect", "Aspect", ["video", "standard", "wide"], "video"),
    toggle("autoplay", "Auto rotate", true),
  ],
  "image-compare": [
    toggle("showLabels", "Side labels", true),
  ],
  "image-grid": [
    chips("columns", "Columns", ["2", "3", "4"], "3"),
    chips("aspect", "Aspect", ["square", "standard", "video"], "square"),
    toggle("multiple", "Multi-select", true),
  ],
  "image-preview": [
    toggle("showCaption", "Show caption", true),
  ],
  "image-tools": [
    toggle("showReadout", "Filter readout", true),
  ],
  "layout-card": [
    chips("variant", "Variant", ["default", "quiet"], "default"),
    toggle("disabled", "Disabled"),
  ],
  "mask-editor": [
    chips("mode", "View mode", ["overlay", "mask", "original"], "overlay"),
    toggle("inverted", "Invert mask", false),
  ],
  "model-picker-gen": [
    slider("vramBudgetGb", "VRAM budget (GB)", 24, 6, 48, 2),
    toggle("disabled", "Disabled"),
  ],
  "sampler-picker": [
    chips("variant", "Variant", ["default", "quiet"], "default"),
    toggle("disabled", "Disabled"),
  ],
  "seed-control": [
    toggle("locked", "Lock seed", false),
    toggle("disabled", "Disabled"),
  ],
  "steps-slider": [
    chips("size", "Size", ["md", "sm"], "md"),
    toggle("disabled", "Disabled"),
  ],
  "style-picker": [
    chips("variant", "Variant", ["default", "quiet"], "default"),
    toggle("disabled", "Disabled"),
  ],
  "template-card": [
    chips("variant", "Variant", ["default", "quiet"], "default"),
    toggle("disabled", "Disabled"),
  ],
  "upscale-button": [
    chips("sourceSize", "Source px", ["512", "1024", "2048"], "1024"),
    toggle("disabled", "Disabled"),
  ],
  "variant-grid": [
    chips("size", "Size", ["md", "sm"], "md"),
  ],
  "video-preview": [
    chips("variant", "Variant", ["default", "quiet"], "default"),
  ],
  "video-timeline": [
    chips("size", "Track density", ["sm", "md", "lg"], "md"),
    toggle("disabled", "Disabled"),
  ],
  "waveform-editor": [
    chips("variant", "Variant", ["default", "plain"], "default"),
    toggle("disabled", "Disabled"),
  ],
}

const PRESETS: Record<string, PresetDef[]> = {
  button: [
    { label: "Primary", values: { variant: "default" } },
    { label: "Secondary", values: { variant: "secondary" } },
    { label: "Outline", values: { variant: "outline" } },
    { label: "Ghost", values: { variant: "ghost" } },
    { label: "Destructive", values: { variant: "destructive" } },
    { label: "Link", values: { variant: "link" } },
    { label: "Loading", values: { loading: true } },
    { label: "Disabled", values: { disabled: true } },
    { label: "Small", values: { size: "sm" } },
    { label: "Large", values: { size: "lg" } },
  ],
  badge: ["default", "secondary", "outline", "destructive", "ghost", "link"].map(
    (variant) => ({ label: variant, values: { variant } }),
  ),
  alert: [
    { label: "Default", values: { variant: "default" } },
    { label: "Destructive", values: { variant: "destructive" } },
  ],
  avatar: ["sm", "default", "lg"].map((size) => ({
    label: size,
    values: { size },
  })),
  toggle: [
    { label: "Default", values: {} },
    { label: "Outline", values: { variant: "outline" } },
    { label: "Pressed", values: { pressed: true } },
    { label: "Small", values: { size: "sm" } },
    { label: "Disabled", values: { disabled: true } },
  ],
  chip: [
    { label: "Brand", values: { variant: "brand" } },
    { label: "Muted", values: { variant: "muted" } },
    { label: "Outline", values: { variant: "outline" } },
    { label: "Selected", values: { selected: true } },
    { label: "Unselected", values: { selected: false } },
  ],
  input: [
    { label: "Default", values: {} },
    { label: "Disabled", values: { disabled: true } },
    { label: "Invalid", values: { invalid: true } },
  ],
  textarea: [
    { label: "Default", values: {} },
    { label: "Disabled", values: { disabled: true } },
    { label: "Invalid", values: { invalid: true } },
  ],
  switch: [
    { label: "Off", values: { checked: false } },
    { label: "On", values: { checked: true } },
    { label: "Small", values: { size: "sm" } },
  ],
  checkbox: [
    { label: "Checked", values: { checked: true } },
    { label: "Unchecked", values: { checked: false } },
    { label: "Disabled", values: { disabled: true } },
  ],
  slider: [
    { label: "Low", values: { value: 20 } },
    { label: "Mid", values: { value: 60 } },
    { label: "High", values: { value: 90 } },
  ],
  progress: [
    { label: "Quarter", values: { value: 25 } },
    { label: "Indexing", values: { value: 62 } },
    { label: "Complete", values: { value: 100 } },
  ],
  "radial-progress": [
    { label: "Low", values: { value: 25 } },
    { label: "Uptime", values: { value: 72 } },
    { label: "Complete", values: { value: 100 } },
    { label: "Accent off", values: { accent: false } },
  ],
  tabs: [
    { label: "Pills", values: { variant: "default" } },
    { label: "Line", values: { variant: "line" } },
  ],
  select: [
    { label: "Default", values: {} },
    { label: "Compact", values: { size: "sm" } },
    { label: "Disabled", values: { disabled: true } },
  ],
  combobox: [
    { label: "Default", values: {} },
    { label: "Loading", values: { loading: true } },
    { label: "Disabled", values: { disabled: true } },
  ],
  card: [
    { label: "Default", values: { size: "default" } },
    { label: "Small", values: { size: "sm" } },
  ],
  spinner: ["sm", "default", "lg", "xl"].map((size) => ({
    label: size,
    values: { size },
  })),
  "metric-card": [
    { label: "Trending up", values: { trend: "up" } },
    { label: "Trending down", values: { trend: "down" } },
    { label: "Flat", values: { trend: "flat" } },
    { label: "Live", values: { live: true } },
  ],
  stat: [
    { label: "Trending up", values: { trend: "up" } },
    { label: "Trending down", values: { trend: "down" } },
    { label: "Flat", values: { trend: "flat" } },
    { label: "Live", values: { live: true } },
  ],
  separator: [
    { label: "Horizontal", values: { orientation: "horizontal" } },
    { label: "Vertical", values: { orientation: "vertical" } },
  ],
  dialog: [
    { label: "With close button", values: { showCloseButton: true } },
    { label: "No close button", values: { showCloseButton: false } },
  ],
  sheet: ["right", "left", "top", "bottom"].map((side) => ({
    label: side,
    values: { side },
  })),
  drawer: [
    { label: "With handle", values: { showSwipeHandle: true } },
    { label: "No handle", values: { showSwipeHandle: false } },
  ],
  tooltip: ["top", "right", "bottom", "left"].map((side) => ({
    label: side,
    values: { side },
  })),
  popover: ["start", "center", "end"].map((align) => ({
    label: align,
    values: { align },
  })),
  "dropdown-menu": ["start", "center", "end"].map((align) => ({
    label: align,
    values: { align },
  })),
  accordion: [
    { label: "Single", values: { multiple: false } },
    { label: "Multiple", values: { multiple: true } },
  ],
  marker: ["default", "separator", "border"].map((variant) => ({
    label: variant,
    values: { variant },
  })),
  "agent-card": [
    { label: "Running", values: { status: "running", progress: 62 } },
    { label: "Complete", values: { status: "complete", progress: 100 } },
    { label: "Paused", values: { status: "paused" } },
    { label: "Error", values: { status: "error" } },
    { label: "Idle", values: { status: "idle" } },
  ],
  "tool-call": ["complete", "running", "error", "pending"].map((status) => ({
    label: status,
    values: { status },
  })),
  "approval-card": ["low", "medium", "high"].map((risk) => ({
    label: risk,
    values: { risk },
  })),
  "context-meter": [
    { label: "Half", values: { percent: 50 } },
    { label: "Full", values: { percent: 100 } },
    { label: "Segments off", values: { showSegments: false } },
  ],
  "prompt-composer": [
    { label: "Composing", values: { streaming: false } },
    { label: "Streaming", values: { streaming: true } },
  ],
  "code-block": [
    { label: "Line numbers", values: { showLineNumbers: true } },
    { label: "No numbers", values: { showLineNumbers: false } },
    { label: "Highlight off", values: { highlight: false } },
  ],
  terminal: [
    { label: "main", values: { branch: "main" } },
    { label: "Feature branch", values: { branch: "feat/playground" } },
    { label: "Cursor off", values: { showCursor: false } },
  ],
  empty: [
    { label: "Icon media", values: { variant: "icon" } },
    { label: "Plain media", values: { variant: "default" } },
  ],
  "lattice-loader": [
    { label: "Diagonal Sky", values: { pattern: "diagonal", tone: "sky", shape: "rounded", speed: "normal" } },
    { label: "Spiral Emerald", values: { pattern: "spiral", tone: "emerald", shape: "circle", speed: "normal" } },
    { label: "Ripple Spectrum", values: { pattern: "ripple", tone: "spectrum", shape: "rounded", speed: "fast" } },
    { label: "Pulse Amber", values: { pattern: "pulse", tone: "amber", shape: "square", speed: "slow" } },
  ],
  "audio-card": [
    { label: "Default", values: { variant: "default", disabled: false } },
    { label: "Muted", values: { variant: "muted", disabled: false } },
    { label: "Quiet", values: { variant: "quiet", disabled: false } },
    { label: "Disabled", values: { disabled: true } },
  ],
  "generated-text-card": [
    { label: "Default", values: { variant: "default", size: "md", disabled: false } },
    { label: "Quiet draft", values: { variant: "quiet", size: "sm" } },
    { label: "Disabled", values: { disabled: true } },
  ],
  "model-picker-gen": [
    { label: "24 GB workstation", values: { vramBudgetGb: 24, disabled: false } },
    { label: "8 GB laptop (tight)", values: { vramBudgetGb: 8, disabled: false } },
    { label: "48 GB cloud GPU", values: { vramBudgetGb: 48, disabled: false } },
  ],
  "upscale-button": [
    { label: "1K source", values: { sourceSize: "1024", disabled: false } },
    { label: "512px draft", values: { sourceSize: "512", disabled: false } },
    { label: "2K master", values: { sourceSize: "2048", disabled: false } },
    { label: "Disabled", values: { disabled: true } },
  ],
  "mask-editor": [
    { label: "Overlay", values: { mode: "overlay", inverted: false } },
    { label: "Mask", values: { mode: "mask", inverted: false } },
    { label: "Mask inverted", values: { mode: "mask", inverted: true } },
    { label: "Original", values: { mode: "original", inverted: false } },
  ],
  "video-timeline": [
    { label: "Standard", values: { size: "md", disabled: false } },
    { label: "Compact", values: { size: "sm", disabled: false } },
    { label: "Tall tracks", values: { size: "lg", disabled: false } },
    { label: "Locked", values: { disabled: true } },
  ],
}

export function getControls(slug: string): ControlDef[] {
  return PLAYGROUND[slug] ?? []
}

export function getDefaults(slug: string): Record<string, unknown> {
  const defaults: Record<string, unknown> = {}
  for (const control of getControls(slug)) {
    defaults[control.key] = control.default
  }
  return defaults
}

export function getPresets(slug: string): PresetDef[] {
  return (PRESETS[slug] ?? []).map((preset) => ({
    label: preset.label,
    values: { ...preset.values },
  }))
}

/**
 * Read the live playground values for a demo.
 *
 * Pass the demo's slug to seed from `PLAYGROUND` defaults (standalone use
 * returns those defaults verbatim), or an explicit fallback record. With a
 * provider, live values override the fallback key-by-key, so a preset or
 * control change in DemoFrame flows straight into the demo.
 */
export function useDemoValues<T extends Record<string, unknown>>(
  slugOrFallback?: string | T,
): T {
  const context = React.useContext(DemoValuesContext)
  const fallback =
    typeof slugOrFallback === "string"
      ? getDefaults(slugOrFallback)
      : (slugOrFallback ?? {})
  return { ...fallback, ...(context ?? {}) } as T
}
