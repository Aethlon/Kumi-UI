/*
 * Theme model for the /create builder.
 *
 * The editable ladder is the Kumi semantic layer, stated once here:
 * background / card / muted / accent / foreground / brand plus the seven
 * --rx-* reactive hues. Everything else the generated CSS emits is derived
 * from those thirteen values the same way packages/tokens derives it
 * (card-foreground = foreground, chart-1 = rx-sky, destructive =
 * rx-rose, hairlines = color-mix of the ink, and so on), so a pasted theme
 * behaves like a hand-tuned one instead of a pile of disconnected vars.
 *
 * Defaults mirror the shipped tokens exactly: dark from
 * primitives/colors.css + semantic/*, light from themes/light.css.
 */

import { hexToHsl, hslToHex, mixHex, normalizeHex } from "./color"

export type Mode = "dark" | "light"
export type Density = "comfortable" | "compact"

export type TokenKey =
  | "background"
  | "card"
  | "muted"
  | "accent"
  | "foreground"
  | "brand"
  | "rxSky"
  | "rxEmerald"
  | "rxAmber"
  | "rxRose"
  | "rxViolet"
  | "rxCyan"
  | "rxOrange"

export type TokenGroup = "surfaces" | "ink" | "reactive"

export interface TokenDef {
  key: TokenKey
  varName: string
  label: string
  role: string
  group: TokenGroup
}

export const TOKEN_DEFS: TokenDef[] = [
  { key: "background", varName: "--background", label: "Background", role: "Page surface", group: "surfaces" },
  { key: "card", varName: "--card", label: "Card", role: "Elevated panel", group: "surfaces" },
  { key: "muted", varName: "--muted", label: "Muted", role: "Subtle well, input fill", group: "surfaces" },
  { key: "accent", varName: "--accent", label: "Accent", role: "Hover surface, secondary", group: "surfaces" },
  { key: "foreground", varName: "--foreground", label: "Foreground", role: "Primary ink", group: "ink" },
  { key: "brand", varName: "--brand", label: "Brand", role: "Live emphasis, focus paths", group: "ink" },
  { key: "rxSky", varName: "--rx-sky", label: "Rx sky", role: "Charts, streaming info", group: "reactive" },
  { key: "rxEmerald", varName: "--rx-emerald", label: "Rx emerald", role: "Healthy · passing", group: "reactive" },
  { key: "rxAmber", varName: "--rx-amber", label: "Rx amber", role: "Needs attention", group: "reactive" },
  { key: "rxRose", varName: "--rx-rose", label: "Rx rose", role: "Failed · destructive", group: "reactive" },
  { key: "rxViolet", varName: "--rx-violet", label: "Rx violet", role: "Agents", group: "reactive" },
  { key: "rxCyan", varName: "--rx-cyan", label: "Rx cyan", role: "Streaming", group: "reactive" },
  { key: "rxOrange", varName: "--rx-orange", label: "Rx orange", role: "Warnings", group: "reactive" },
]

export type ColorSet = Record<TokenKey, string>

/** Matte popover/menu surfaces (Kumi law: no translucent glass menus). */
export type MenuColor = "card" | "muted" | "inverted"

/** Whether highlighted menu items stay subtle or carry the brand hue. */
export type MenuAccent = "subtle" | "bold"

export interface BuilderState {
  mode: Mode
  dark: ColorSet
  light: ColorSet
  radius: number
  fontId: string
  density: Density
  menuColor: MenuColor
  menuAccent: MenuAccent
}

/** Shipped Kumi defaults — dark :root semantics, then the .light overrides. */
export const DEFAULT_DARK: ColorSet = {
  background: "#101012",
  card: "#17171a",
  muted: "#212126",
  accent: "#26262c",
  foreground: "#f4f4f5",
  brand: "#3b82f6",
  rxSky: "#38bdf8",
  rxEmerald: "#34d399",
  rxAmber: "#fbbf24",
  rxRose: "#fb7185",
  rxViolet: "#a78bfa",
  rxCyan: "#22d3ee",
  rxOrange: "#fb923c",
}

export const DEFAULT_LIGHT: ColorSet = {
  background: "#fafaf8",
  card: "#ffffff",
  muted: "#f1f1ee",
  accent: "#eaeae5",
  foreground: "#0a0a0c",
  brand: "#2563eb",
  rxSky: "#0284c7",
  rxEmerald: "#059669",
  rxAmber: "#d97706",
  rxRose: "#e11d48",
  rxViolet: "#7c3aed",
  rxCyan: "#0891b2",
  rxOrange: "#ea580c",
}

export interface FontPreset {
  id: string
  label: string
  hint: string
  stack: string
}

/** System stacks only — the builder never downloads a webfont. */
export const FONT_PRESETS: FontPreset[] = [
  {
    id: "inter",
    label: "Inter system",
    hint: "Kumi default",
    stack: '"Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  {
    id: "system",
    label: "System UI",
    hint: "OS native",
    stack: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  {
    id: "humanist",
    label: "Humanist",
    hint: "Segoe · Roboto",
    stack: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  {
    id: "helvetica",
    label: "HelveticaNow stack",
    hint: "Grotesque",
    stack: '"Helvetica Neue", Helvetica, Arial, ui-sans-serif, system-ui, sans-serif',
  },
]

export function fontPreset(id: string): FontPreset {
  return FONT_PRESETS.find((f) => f.id === id) ?? FONT_PRESETS[0]
}

/*
 * Start-from ramps carried over from the previous generator. Each entry
 * re-seeds the neutral ladder only; brand and reactive hues stay put, so
 * the one-brand-hue rule survives a ramp swap.
 */
export interface BaseRamp {
  id: string
  name: string
  hint: string
  dark: Pick<ColorSet, "background" | "card" | "muted" | "accent" | "foreground">
  light: Pick<ColorSet, "background" | "muted" | "accent" | "foreground">
  swatches: string[]
}

export const BASE_RAMPS: BaseRamp[] = [
  {
    id: "neutral",
    name: "Neutral",
    hint: "current",
    dark: { background: "#101012", card: "#17171a", muted: "#212126", accent: "#26262c", foreground: "#f4f4f5" },
    light: { background: "#fafaf8", muted: "#f1f1ee", accent: "#eaeae5", foreground: "#0a0a0c" },
    swatches: ["#101012", "#26262c", "#a1a1aa", "#f4f4f5"],
  },
  {
    id: "stone",
    name: "Stone",
    hint: "warm",
    dark: { background: "#0c0a09", card: "#1c1917", muted: "#292524", accent: "#44403c", foreground: "#f5f5f4" },
    light: { background: "#fafaf9", muted: "#f5f5f4", accent: "#e7e5e4", foreground: "#44403c" },
    swatches: ["#0c0a09", "#44403c", "#a8a29e", "#f5f5f4"],
  },
  {
    id: "zinc",
    name: "Zinc",
    hint: "cool blue-gray",
    dark: { background: "#020617", card: "#0f172a", muted: "#1e293b", accent: "#334155", foreground: "#f1f5f9" },
    light: { background: "#f8fafc", muted: "#f1f5f9", accent: "#e2e8f0", foreground: "#475569" },
    swatches: ["#020617", "#334155", "#94a3b8", "#f1f5f9"],
  },
  {
    id: "mauve",
    name: "Mauve",
    hint: "purple-gray",
    dark: { background: "#0f0b14", card: "#1a1420", muted: "#251d30", accent: "#3d334d", foreground: "#f5f0f8" },
    light: { background: "#faf8fb", muted: "#f2eef6", accent: "#e4ddef", foreground: "#5a4f6d" },
    swatches: ["#0f0b14", "#3d334d", "#aba0bb", "#f5f0f8"],
  },
  {
    id: "olive",
    name: "Olive",
    hint: "green-gray",
    dark: { background: "#0b0d09", card: "#151810", muted: "#21251a", accent: "#39402d", foreground: "#f3f6ec" },
    light: { background: "#f7f9f3", muted: "#eef2e6", accent: "#dde4cf", foreground: "#54604a" },
    swatches: ["#0b0d09", "#39402d", "#a6b096", "#f3f6ec"],
  },
]

/*
 * Brand themes — the separate accent axis (shadcn's ThemePicker role):
 * one curated hue applied to --brand in both modes, lightness tuned per
 * mode, while the neutral ramp above stays untouched.
 */
export interface BrandTheme {
  id: string
  name: string
  dark: string
  light: string
}

export const BRAND_THEMES: BrandTheme[] = [
  { id: "kumi-blue", name: "Kumi blue", dark: "#3b82f6", light: "#2563eb" },
  { id: "emerald", name: "Emerald", dark: "#34d399", light: "#059669" },
  { id: "violet", name: "Violet", dark: "#a78bfa", light: "#7c3aed" },
  { id: "cyan", name: "Cyan", dark: "#22d3ee", light: "#0891b2" },
  { id: "amber", name: "Amber", dark: "#fbbf24", light: "#d97706" },
  { id: "rose", name: "Rose", dark: "#fb7185", light: "#e11d48" },
  { id: "orange", name: "Orange", dark: "#fb923c", light: "#ea580c" },
]

/** Apply a brand theme to --brand in both modes; neutrals stay put. */
export function applyBrandTheme(state: BuilderState, theme: BrandTheme): BuilderState {
  return {
    ...state,
    dark: { ...state.dark, brand: theme.dark },
    light: { ...state.light, brand: theme.light },
  }
}

export function activeBrandThemeId(state: BuilderState): string | null {
  const current = normalizeHex(activeColors(state).brand)
  if (!current) return null
  const found = BRAND_THEMES.find(
    (theme) => normalizeHex(state.mode === "dark" ? theme.dark : theme.light) === current,
  )
  return found?.id ?? null
}

/** Id of the start-from ramp matching the active mode's neutral ladder. */
export function activeRampId(state: BuilderState): string | null {
  const colors = activeColors(state)
  const keys = ["background", "muted", "accent", "foreground"] as const
  const found = BASE_RAMPS.find((ramp) => {
    const pick = state.mode === "dark" ? ramp.dark : ramp.light
    return keys.every((key) => normalizeHex(colors[key]) === normalizeHex(pick[key]))
  })
  return found?.id ?? null
}

export interface RadiusPreset {
  id: string
  label: string
  value: number
}

export const RADIUS_PRESETS: RadiusPreset[] = [
  { id: "none", label: "None", value: 0 },
  { id: "sm", label: "Small", value: 0.25 },
  { id: "default", label: "Default", value: 0.5 },
  { id: "lg", label: "Large", value: 0.75 },
  { id: "full", label: "Full", value: 1 },
]

/*
 * Style presets — shadcn-style named looks mapped onto the two axes Kumi
 * already has: base radius + density. No extra state, no new tokens.
 */
export interface StylePreset {
  id: string
  label: string
  hint: string
  radius: number
  density: Density
}

export const STYLE_PRESETS: StylePreset[] = [
  { id: "default", label: "Default", hint: "0.5rem · roomy", radius: 0.5, density: "comfortable" },
  { id: "compact", label: "Compact", hint: "0.5rem · dense", radius: 0.5, density: "compact" },
  { id: "soft", label: "Soft", hint: "0.75rem · roomy", radius: 0.75, density: "comfortable" },
  { id: "sharp", label: "Sharp", hint: "0.125rem · dense", radius: 0.125, density: "compact" },
]

export function activeStylePresetId(state: BuilderState): string | null {
  const found = STYLE_PRESETS.find(
    (preset) => preset.radius === state.radius && preset.density === state.density,
  )
  return found?.id ?? null
}

export const DEFAULT_STATE: BuilderState = {
  mode: "dark",
  dark: { ...DEFAULT_DARK },
  light: { ...DEFAULT_LIGHT },
  radius: 0.5,
  fontId: "inter",
  density: "comfortable",
  menuColor: "card",
  menuAccent: "subtle",
}

export function activeColors(state: BuilderState): ColorSet {
  return state.mode === "dark" ? state.dark : state.light
}

/** Muted ink derived the way the shipped ramp derives it: ink eased toward the canvas. */
export function mutedForeground(colors: ColorSet, mode: Mode): string {
  return mixHex(colors.foreground, colors.background, mode === "dark" ? 0.62 : 0.8)
}

export function formatRem(value: number): string {
  return `${value.toFixed(3).replace(/\.?0+$/, "")}rem`
}

const RADIUS_STEPS = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1]

function clampRadius(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_STATE.radius
  const snapped = Math.round(value / 0.125) * 0.125
  return Math.min(1, Math.max(0, snapped))
}

/*
 * The scoped variable map the preview renders under. Setting these custom
 * properties on the preview root is enough: every Kumi utility resolves
 * through var(--token), so Button, Card, Tabs and the bar chart all retint
 * at once. Derived vars mirror the semantic layer's own derivations.
 */
export function previewVars(state: BuilderState): Record<string, string> {
  const c = activeColors(state)
  const mutedInk = mutedForeground(c, state.mode)
  return {
    "--background": c.background,
    "--card": c.card,
    "--popover":
      state.menuColor === "muted" ? c.muted : state.menuColor === "inverted" ? c.foreground : c.card,
    "--muted": c.muted,
    "--accent": c.accent,
    "--foreground": c.foreground,
    "--card-foreground": c.foreground,
    "--popover-foreground": state.menuColor === "inverted" ? c.background : c.foreground,
    "--accent-foreground": c.foreground,
    "--primary": c.foreground,
    "--primary-foreground": c.background,
    "--secondary": c.accent,
    "--secondary-foreground": c.foreground,
    "--muted-foreground": mutedInk,
    "--destructive": c.rxRose,
    "--destructive-foreground": state.mode === "dark" ? c.background : "#ffffff",
    "--border": "color-mix(in oklab, var(--foreground) 12%, transparent)",
    "--input": "color-mix(in oklab, var(--foreground) 12%, transparent)",
    "--ring": "color-mix(in oklab, var(--foreground) 55%, var(--background))",
    "--brand": c.brand,
    "--brand-foreground": "#ffffff",
    "--rx-sky": c.rxSky,
    "--rx-emerald": c.rxEmerald,
    "--rx-amber": c.rxAmber,
    "--rx-rose": c.rxRose,
    "--rx-violet": c.rxViolet,
    "--rx-cyan": c.rxCyan,
    "--rx-orange": c.rxOrange,
    "--chart-1": c.rxSky,
    "--chart-2": c.rxEmerald,
    "--chart-3": c.rxViolet,
    "--chart-4": c.rxAmber,
    "--chart-5": c.rxRose,
    "--radius": formatRem(state.radius),
    "--font-sans": fontPreset(state.fontId).stack,
    colorScheme: state.mode,
    fontFamily: fontPreset(state.fontId).stack,
    backgroundColor: c.background,
    color: c.foreground,
  }
}

function colorBlock(colors: ColorSet, mode: Mode, menuColor: MenuColor): string[] {
  const popover =
    menuColor === "muted" ? colors.muted : menuColor === "inverted" ? colors.foreground : "var(--card)"
  const popoverForeground = menuColor === "inverted" ? colors.background : "var(--foreground)"
  return [
    `  --background: ${colors.background};`,
    `  --foreground: ${colors.foreground};`,
    `  --card: ${colors.card};`,
    `  --card-foreground: var(--foreground);`,
    `  --popover: ${popover};`,
    `  --popover-foreground: ${popoverForeground};`,
    `  --primary: var(--foreground);`,
    `  --primary-foreground: var(--background);`,
    `  --secondary: var(--accent);`,
    `  --secondary-foreground: var(--foreground);`,
    `  --muted: ${colors.muted};`,
    `  --muted-foreground: ${mutedForeground(colors, mode)};`,
    `  --accent: ${colors.accent};`,
    `  --accent-foreground: var(--foreground);`,
    `  --destructive: var(--rx-rose);`,
    `  --destructive-foreground: ${mode === "dark" ? "var(--background)" : "#ffffff"};`,
    `  --border: color-mix(in oklab, var(--foreground) 12%, transparent);`,
    `  --input: color-mix(in oklab, var(--foreground) 12%, transparent);`,
    `  --ring: color-mix(in oklab, var(--foreground) 55%, var(--background));`,
    `  --brand: ${colors.brand};`,
    `  --brand-foreground: #ffffff;`,
    `  --rx-sky: ${colors.rxSky};`,
    `  --rx-emerald: ${colors.rxEmerald};`,
    `  --rx-amber: ${colors.rxAmber};`,
    `  --rx-rose: ${colors.rxRose};`,
    `  --rx-violet: ${colors.rxViolet};`,
    `  --rx-cyan: ${colors.rxCyan};`,
    `  --rx-orange: ${colors.rxOrange};`,
    `  --chart-1: var(--rx-sky);`,
    `  --chart-2: var(--rx-emerald);`,
    `  --chart-3: var(--rx-violet);`,
    `  --chart-4: var(--rx-amber);`,
    `  --chart-5: var(--rx-rose);`,
  ]
}

/** The exportable stylesheet: dark :root plus a .light override block. */
export function generateCss(state: BuilderState): string {
  const font = fontPreset(state.fontId)
  const lines = [
    "/* Kumi theme — generated by /create.",
    "   Paste after @kumi/tokens. The thirteen editable values lead each",
    "   block; everything below them is derived the way the semantic",
    "   layer derives it, so components keep reading one coherent set. */",
    "",
    ":root {",
    "  color-scheme: dark;",
    "",
    ...colorBlock(state.dark, "dark", state.menuColor),
    "",
    `  --radius: ${formatRem(state.radius)};`,
    `  --font-sans: ${font.stack};`,
    "}",
    "",
    ".light {",
    "  color-scheme: light;",
    "",
    ...colorBlock(state.light, "light", state.menuColor),
    "}",
  ]
  if (state.menuAccent === "bold") {
    lines.push(
      "",
      "/* Menu accent (bold) — highlighted menu items carry the brand hue",
      "   instead of the subtle accent surface. */",
      '[data-slot="dropdown-menu-content"] [data-highlighted],',
      '[data-slot="dropdown-menu-sub-content"] [data-highlighted] {',
      "  background: var(--brand);",
      "  color: var(--brand-foreground);",
      "}",
    )
  }
  if (state.density === "compact") {
    lines.push(
      "",
      "/* Density is a preview-stage spacing choice in the builder; to ship",
      "   compact cards, set --card-spacing where your Cards render, e.g.",
      '   [data-density="compact"] { --card-spacing: 0.75rem; } */',
    )
  }
  return lines.join("\n")
}

/** The same builder state as consumable JSON design tokens. */
export function generateJson(state: BuilderState): string {
  const font = fontPreset(state.fontId)
  return JSON.stringify(
    {
      mode: state.mode,
      dark: state.dark,
      light: state.light,
      radius: formatRem(state.radius),
      font: { id: font.id, stack: font.stack },
      density: state.density,
      menu: { color: state.menuColor, accent: state.menuAccent },
    },
    null,
    2,
  )
}

/*
 * Randomize keeps the neutrals (a readable ladder is hard to roll blind)
 * and re-rolls the brand hue, the seven reactive hues spaced around it,
 * and the radius. Lightness is mode-aware so both blocks stay legible.
 */
const RX_OFFSETS: Record<string, number> = {
  rxSky: 205,
  rxEmerald: 150,
  rxAmber: 42,
  rxRose: 338,
  rxViolet: 262,
  rxCyan: 188,
  rxOrange: 24,
}

/** Per-group Shuffle locks (shadcn picker locks, Kumi groups). Session-only UI state. */
export interface RandomizeLocks {
  brand?: boolean
  reactive?: boolean
  radius?: boolean
}

export function randomizeState(state: BuilderState, locks: RandomizeLocks = {}): BuilderState {
  const brandHue = locks.brand
    ? Math.round(hexToHsl(state.dark.brand).h)
    : Math.floor(Math.random() * 360)
  const roll = (mode: Mode, current: ColorSet): ColorSet => {
    const sat = mode === "dark" ? 0.78 : 0.82
    const light = mode === "dark" ? 0.64 : 0.44
    const next = { ...current }
    if (!locks.brand) next.brand = hslToHex(brandHue, sat, light)
    if (!locks.reactive) {
      for (const def of TOKEN_DEFS) {
        if (def.group !== "reactive") continue
        const offset = RX_OFFSETS[def.key] ?? 0
        next[def.key] = hslToHex(brandHue + offset, sat, light)
      }
    }
    return next
  }
  return {
    ...state,
    dark: roll("dark", state.dark),
    light: roll("light", state.light),
    radius: locks.radius
      ? state.radius
      : RADIUS_STEPS[Math.floor(Math.random() * RADIUS_STEPS.length)],
  }
}

/* ------------------------------------------------------------------ */
/* URL hash codec — state rides in `#t=<base64url JSON>` so a theme  */
/* can be shared as a link. Decoding is fully validated: any bad    */
/* hex, unknown font or out-of-range radius falls back per-field.   */
/* ------------------------------------------------------------------ */

function encodeBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ""
  bytes.forEach((b) => {
    binary += String.fromCharCode(b)
  })
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

function decodeBase64Url(value: string): string {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/")
  const withPad = padded + "=".repeat((4 - (padded.length % 4)) % 4)
  const binary = atob(withPad)
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function encodeStateToHash(state: BuilderState): string {
  return `#t=${encodeBase64Url(JSON.stringify(state))}`
}

function sanitizeColorSet(raw: unknown, fallback: ColorSet): ColorSet {
  const out = { ...fallback }
  if (!raw || typeof raw !== "object") return out
  const record = raw as Record<string, unknown>
  for (const def of TOKEN_DEFS) {
    const value = record[def.key]
    if (typeof value !== "string") continue
    const normalized = normalizeHex(value)
    if (normalized) out[def.key] = normalized
  }
  return out
}

export function decodeStateFromHash(hash: string): BuilderState | null {
  const match = hash.match(/#t=([A-Za-z0-9\-_]+)/)
  if (!match) return null
  try {
    const parsed = JSON.parse(decodeBase64Url(match[1])) as Record<string, unknown>
    if (!parsed || typeof parsed !== "object") return null
    return {
      mode: parsed.mode === "light" ? "light" : "dark",
      dark: sanitizeColorSet(parsed.dark, DEFAULT_DARK),
      light: sanitizeColorSet(parsed.light, DEFAULT_LIGHT),
      radius: clampRadius(typeof parsed.radius === "number" ? parsed.radius : DEFAULT_STATE.radius),
      fontId:
        typeof parsed.fontId === "string" && FONT_PRESETS.some((f) => f.id === parsed.fontId)
          ? parsed.fontId
          : DEFAULT_STATE.fontId,
      density: parsed.density === "compact" ? "compact" : "comfortable",
      menuColor:
        parsed.menuColor === "muted" || parsed.menuColor === "inverted" ? parsed.menuColor : "card",
      menuAccent: parsed.menuAccent === "bold" ? "bold" : "subtle",
    }
  } catch {
    return null
  }
}

/** Apply a start-from ramp to both modes' neutral ladders. */
export function applyRamp(state: BuilderState, ramp: BaseRamp): BuilderState {
  return {
    ...state,
    dark: { ...state.dark, ...ramp.dark },
    light: {
      ...state.light,
      background: ramp.light.background,
      muted: ramp.light.muted,
      accent: ramp.light.accent,
      foreground: ramp.light.foreground,
      card: "#ffffff",
    },
  }
}
