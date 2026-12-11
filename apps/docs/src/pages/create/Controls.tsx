import { useEffect, useMemo, useState, type ReactNode } from "react"

import {
  LockSimpleIcon as LockSimple,
  LockSimpleOpenIcon as LockSimpleOpen,
  MoonIcon as Moon,
  SunIcon as Sun,
} from "@kumi/icons"

import { Input } from "@kumi/ui/input"
import { Switch } from "@kumi/ui/switch"
import { cn } from "@kumi/utils"

import { contrastGrade, contrastRatio, normalizeHex, parseHexColor } from "./color"
import {
  BASE_RAMPS,
  BRAND_THEMES,
  FONT_PRESETS,
  RADIUS_PRESETS,
  STYLE_PRESETS,
  TOKEN_DEFS,
  activeColors,
  activeStylePresetId,
  formatRem,
  fontPreset,
  type BaseRamp,
  type BrandTheme,
  type BuilderState,
  type Density,
  type MenuAccent,
  type MenuColor,
  type Mode,
  type TokenDef,
} from "./theme"

/*
 * Builder controls: one row per editable semantic token (swatch preview,
 * hex field, native colour picker), plus radius, font, density and the
 * mode toggle. Chrome here reads the docs theme tokens only — the hexes
 * being edited are values, never classes.
 */

const MODES: { id: Mode; label: string; icon: typeof Moon }[] = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
]

export function Section({
  index,
  title,
  description,
  action,
  children,
}: {
  index: string
  title: string
  description?: string
  /** Trailing header control (e.g. a Shuffle lock toggle). */
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="border-t border-border/40 pt-6 first:border-t-0 first:pt-0">
      <div className="flex items-center gap-3">
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {index}
        </span>
        <h3 className="text-sm font-normal text-foreground">{title}</h3>
        {action ? <div className="ml-auto shrink-0">{action}</div> : null}
      </div>
      {description ? (
        <p className="mt-2 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
          {description}
        </p>
      ) : null}
      <div className="mt-4">{children}</div>
    </section>
  )
}

/** Shuffle lock for one control group — locked groups survive Randomize. */
export function LockButton({
  locked,
  label,
  onToggle,
}: {
  locked: boolean
  label: string
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={locked}
      aria-label={`${locked ? "Unlock" : "Lock"} ${label} for Randomize`}
      title={locked ? `${label} stays put on Randomize` : `Lock ${label} before Randomize`}
      onClick={onToggle}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 font-dotmatrix text-[0.6rem] tracking-wider uppercase transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-8",
        locked
          ? "bg-accent text-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-foreground",
      )}
    >
      {locked ? (
        <LockSimple size={13} weight="light" aria-hidden />
      ) : (
        <LockSimpleOpen size={13} weight="light" aria-hidden />
      )}
      {locked ? "Locked" : "Lock"}
    </button>
  )
}

function ContrastHint({ ratio }: { ratio: number | null }) {
  if (ratio === null) return null
  return (
    <span
      className={cn(
        "shrink-0 font-dotmatrix text-[0.6rem] tabular-nums",
        ratio >= 4.5 ? "text-rx-emerald" : "text-rx-amber",
      )}
      title={`Contrast against background: ${ratio.toFixed(2)}:1 (${contrastGrade(ratio)})`}
    >
      {ratio.toFixed(1)}:1
    </span>
  )
}

function ColorRow({
  def,
  value,
  contrast,
  onCommit,
}: {
  def: TokenDef
  value: string
  /** Contrast of this token against the active background, when meaningful. */
  contrast: number | null
  onCommit: (hex: string) => void
}) {
  const [draft, setDraft] = useState(value)
  const valid = normalizeHex(draft) !== null

  /* Keep the text field honest when the value moves underneath it
     (picker drags, reset, randomize, hash restore) without fighting
     someone mid-type: only re-sync once the draft is a valid hex or
     the stored value has moved away from a stale draft. */
  useEffect(() => {
    if (normalizeHex(draft) !== value) setDraft(value)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const inputId = `create-token-${def.key}`

  function onDraftChange(next: string) {
    setDraft(next)
    const normalized = normalizeHex(next)
    if (normalized) onCommit(normalized)
  }

  function onBlur() {
    setDraft(value)
  }

  return (
    <div className="flex min-h-11 items-center gap-3">
      <input
        type="color"
        aria-label={`${def.label} colour picker`}
        value={normalizeHex(value) ?? "#000000"}
        onChange={(e) => onCommit(e.target.value)}
        className="h-11 w-12 shrink-0 cursor-pointer rounded-lg border border-border/40 bg-card p-1 outline-none transition-[border-color,transform] duration-150 ease-[var(--ease-snappy)] hover:border-border/70 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
      />
      <span
        aria-hidden
        className="hidden size-5 shrink-0 rounded-md ring-1 ring-border/35 sm:block"
        style={{ backgroundColor: value }}
      />
      <div className="min-w-0 flex-1">
        <label htmlFor={inputId} className="block truncate text-sm font-normal text-foreground">
          {def.label}
          <span className="ml-2 font-dotmatrix text-[0.6rem] text-muted-foreground">
            {def.varName}
          </span>
        </label>
        <span className="block truncate text-xs font-normal text-muted-foreground">
          {def.role}
        </span>
      </div>
      <ContrastHint ratio={contrast} />
      <div className="w-28 shrink-0 sm:w-32">
        <Input
          id={inputId}
          value={draft}
          aria-label={`${def.label} hex`}
          aria-invalid={!valid || undefined}
          onChange={(e) => onDraftChange(e.target.value)}
          onBlur={onBlur}
          spellCheck={false}
          autoComplete="off"
          className="min-h-11 font-dotmatrix text-xs tabular-nums"
        />
      </div>
    </div>
  )
}

export function TokenRows({
  state,
  onToken,
  reactiveLocked = false,
  onToggleReactiveLock,
}: {
  state: BuilderState
  onToken: (key: TokenDef["key"], hex: string) => void
  reactiveLocked?: boolean
  onToggleReactiveLock?: () => void
}) {
  const colors = activeColors(state)
  const bgRgb = useMemo(() => parseHexColor(colors.background), [colors.background])
  const fgRgb = useMemo(() => parseHexColor(colors.foreground), [colors.foreground])

  function contrastFor(def: TokenDef): number | null {
    if (!bgRgb) return null
    if (def.key === "foreground") {
      return fgRgb ? contrastRatio(fgRgb, bgRgb) : null
    }
    if (def.key === "brand") {
      const rgb = parseHexColor(colors.brand)
      return rgb ? contrastRatio(rgb, bgRgb) : null
    }
    return null
  }

  const groups: { id: TokenDef["group"]; index: string; title: string; description: string }[] = [
    {
      id: "surfaces",
      index: "02",
      title: "Surfaces",
      description:
        "The neutral ladder. Background, card, muted and accent carry every surface in the preview — retint one and watch panels, wells and hovers follow.",
    },
    {
      id: "ink",
      index: "03",
      title: "Ink & brand",
      description:
        "Foreground is the primary ink (and, inverted, the primary button). Brand is the one live hue: badges, focus paths and links read it.",
    },
    {
      id: "reactive",
      index: "04",
      title: "Reactive hues",
      description:
        "The seven --rx-* signal colours. They are indicators only — dots, bars, chart series and status pills — never body text or chrome.",
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      {groups.map((group) => (
        <Section
          key={group.id}
          index={group.index}
          title={group.title}
          description={group.description}
          action={
            group.id === "reactive" && onToggleReactiveLock ? (
              <LockButton
                locked={reactiveLocked}
                label="Reactive hues"
                onToggle={onToggleReactiveLock}
              />
            ) : undefined
          }
        >
          <div className="flex flex-col gap-2">
            {TOKEN_DEFS.filter((def) => def.group === group.id).map((def) => (
              <ColorRow
                key={def.key}
                def={def}
                value={colors[def.key]}
                contrast={contrastFor(def)}
                onCommit={(hex) => onToken(def.key, hex)}
              />
            ))}
          </div>
        </Section>
      ))}
    </div>
  )
}

export function RampPicker({
  activeId,
  onApply,
}: {
  /** Ramp matching the active neutral ladder, when one does. */
  activeId: string | null
  onApply: (ramp: BaseRamp) => void
}) {
  return (
    <fieldset>
      <legend className="sr-only">Start from a neutral ramp</legend>
      <div className="flex flex-wrap gap-2">
        {BASE_RAMPS.map((ramp) => {
          const active = ramp.id === activeId
          return (
            <button
              key={ramp.id}
              type="button"
              aria-pressed={active}
              title={`${ramp.name} — ${ramp.hint}`}
              onClick={() => onApply(ramp)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                active
                  ? "bg-accent text-foreground shadow-[var(--shadow-surface)]"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <span aria-hidden className="flex -space-x-1.5 items-center">
                {ramp.swatches.map((hex) => (
                  <span
                    key={hex}
                    className="size-4 rounded-full ring-1 ring-border/40"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </span>
              <span className="font-dotmatrix text-xs">{ramp.name}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

/** Brand theme circles — the accent axis, separate from the neutral ramp. */
export function BrandThemeControls({
  activeId,
  brandLocked = false,
  onToggleBrandLock,
  onApply,
}: {
  activeId: string | null
  brandLocked?: boolean
  onToggleBrandLock?: () => void
  onApply: (theme: BrandTheme) => void
}) {
  const activeTheme = BRAND_THEMES.find((theme) => theme.id === activeId)
  return (
    <Section
      index="01"
      title="Brand theme"
      description="One curated hue for --brand in both modes. Neutrals stay put — pick a ramp above for those."
      action={
        onToggleBrandLock ? (
          <LockButton locked={brandLocked} label="Brand theme" onToggle={onToggleBrandLock} />
        ) : undefined
      }
    >
      <fieldset>
        <legend className="sr-only">Brand theme presets</legend>
        <div className="flex flex-wrap items-center gap-1.5">
          {BRAND_THEMES.map((theme) => {
            const active = theme.id === activeId
            return (
              <button
                key={theme.id}
                type="button"
                aria-pressed={active}
                aria-label={`Brand theme ${theme.name}`}
                title={theme.name}
                onClick={() => onApply(theme)}
                className={cn(
                  "grid min-h-11 min-w-11 place-items-center rounded-full outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100",
                  active ? "bg-accent" : "hover:bg-muted",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-6 rounded-full transition-[box-shadow] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    active
                      ? "shadow-[0_0_0_2px_var(--card),0_0_0_4px_var(--foreground)]"
                      : "ring-1 ring-border/40",
                  )}
                  style={{ backgroundColor: theme.dark }}
                />
              </button>
            )
          })}
          <span className="ml-1 font-dotmatrix text-xs text-muted-foreground">
            {activeTheme ? activeTheme.name : "Custom"}
          </span>
        </div>
      </fieldset>
    </Section>
  )
}

export function ModeToggle({
  mode,
  onChange,
}: {
  mode: Mode
  onChange: (mode: Mode) => void
}) {
  return (
    <div role="group" aria-label="Editing mode" className="inline-flex rounded-lg bg-muted p-0.5">
      {MODES.map((option) => {
        const Icon = option.icon
        const active = mode === option.id
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 text-sm font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-8",
              active
                ? "bg-background text-foreground shadow-[var(--shadow-surface)]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon size={16} weight="light" aria-hidden />
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

const chipClass = (active: boolean) =>
  cn(
    "inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-8",
    active
      ? "bg-accent text-foreground shadow-[var(--shadow-surface)]"
      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground",
  )

export function ShapeControls({
  state,
  onRadius,
  onFont,
  onDensity,
  radiusLocked = false,
  onToggleRadiusLock,
}: {
  state: BuilderState
  onRadius: (value: number) => void
  onFont: (id: string) => void
  onDensity: (density: Density) => void
  radiusLocked?: boolean
  onToggleRadiusLock?: () => void
}) {
  const activeStyleId = activeStylePresetId(state)
  return (
    <div className="flex flex-col gap-8">
      <Section
        index="05"
        title="Style"
        description="Named looks over radius + density — the two structural axes. Fine-tune either below and the preset simply stops matching."
      >
        <div role="group" aria-label="Style presets" className="flex flex-wrap gap-2">
          {STYLE_PRESETS.map((preset) => {
            const active = preset.id === activeStyleId
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  onRadius(preset.radius)
                  onDensity(preset.density)
                }}
                className={chipClass(active)}
              >
                <span className="flex flex-col items-start gap-0.5 py-0.5">
                  <span>{preset.label}</span>
                  <span className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                    {preset.hint}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </Section>

      <Section
        index="06"
        title="Corner radius"
        action={
          onToggleRadiusLock ? (
            <LockButton locked={radiusLocked} label="Corner radius" onToggle={onToggleRadiusLock} />
          ) : undefined
        }
      >
        <div role="group" aria-label="Radius presets" className="mb-3 flex flex-wrap gap-2">
          {RADIUS_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={state.radius === preset.value}
              onClick={() => onRadius(preset.value)}
              className={cn(chipClass(state.radius === preset.value), "font-dotmatrix text-xs")}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="flex min-h-11 items-center gap-4">
          <input
            type="range"
            min={0}
            max={1}
            step={0.125}
            value={state.radius}
            aria-label="Base radius in rem"
            onChange={(e) => onRadius(Number(e.target.value))}
            className="min-h-11 min-w-0 flex-1 cursor-pointer sm:min-h-0"
            style={{ accentColor: "var(--foreground)" }}
          />
          <span className="shrink-0 font-dotmatrix text-xs text-foreground tabular-nums">
            {formatRem(state.radius)}
          </span>
        </div>
        <p className="mt-1 text-xs font-normal text-muted-foreground">
          Sets --radius; every rounded utility derives from it.
        </p>
      </Section>

      <Section index="07" title="Font sans">
        <div className="flex flex-col gap-2">
          <label htmlFor="create-font" className="text-sm font-normal text-foreground">
            System stack
          </label>
          <select
            id="create-font"
            value={state.fontId}
            onChange={(e) => onFont(e.target.value)}
            className="min-h-11 w-full cursor-pointer rounded-lg border border-border/40 bg-card px-3 text-sm font-normal text-foreground outline-none transition-[border-color,background-color] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
            style={{ fontFamily: fontPreset(state.fontId).stack }}
          >
            {FONT_PRESETS.map((font) => (
              <option key={font.id} value={font.id}>
                {font.label} — {font.hint}
              </option>
            ))}
          </select>
          <p className="text-xs font-normal text-muted-foreground">
            Applied to the preview stage and emitted as --font-sans. No
            webfonts are downloaded.
          </p>
        </div>
      </Section>

      <Section index="08" title="Density">
        <div className="flex min-h-11 items-center justify-between gap-3">
          <label htmlFor="create-density" className="text-sm font-normal text-foreground">
            Compact preview
          </label>
          <Switch
            id="create-density"
            checked={state.density === "compact"}
            onCheckedChange={(value) => onDensity(value === true ? "compact" : "comfortable")}
          />
        </div>
        <p className="mt-1 text-xs font-normal text-muted-foreground">
          Tightens card spacing in the stage so dense dashboards can be
          proofed before shipping.
        </p>
      </Section>
    </div>
  )
}

const MENU_COLORS: { id: MenuColor; label: string }[] = [
  { id: "card", label: "Card" },
  { id: "muted", label: "Muted" },
  { id: "inverted", label: "Inverted" },
]

const MENU_ACCENTS: { id: MenuAccent; label: string }[] = [
  { id: "subtle", label: "Subtle" },
  { id: "bold", label: "Bold" },
]

/*
 * Menu surface + accent — shadcn's Menu / Menu Accent pickers, kept matte:
 * Card and Muted are solid wells, Inverted swaps ink and canvas. Bold
 * accent ships as a highlighted-item override in the exported CSS.
 */
export function MenuControls({
  state,
  onMenuColor,
  onMenuAccent,
}: {
  state: BuilderState
  onMenuColor: (value: MenuColor) => void
  onMenuAccent: (value: MenuAccent) => void
}) {
  return (
    <Section
      index="09"
      title="Menu surface"
      description="Sets --popover for menus and popovers. Bold accent makes highlighted menu items carry the brand hue in the exported stylesheet."
    >
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-micro">Surface</p>
          <div role="group" aria-label="Menu surface" className="mt-2 flex flex-wrap gap-2">
            {MENU_COLORS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={state.menuColor === option.id}
                onClick={() => onMenuColor(option.id)}
                className={cn(chipClass(state.menuColor === option.id), "font-dotmatrix text-xs")}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-micro">Accent</p>
          <div role="group" aria-label="Menu accent" className="mt-2 flex flex-wrap gap-2">
            {MENU_ACCENTS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={state.menuAccent === option.id}
                onClick={() => onMenuAccent(option.id)}
                className={cn(chipClass(state.menuAccent === option.id), "font-dotmatrix text-xs")}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
