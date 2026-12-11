import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"

import { ArrowRightIcon as ArrowRight, CheckIcon as Check, CopyIcon as Copy } from "@kumi/icons"

import { Alert, AlertDescription, AlertTitle } from "@kumi/ui/alert"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"

import { cn } from "@kumi/utils"

/*
 * Color studio — ColorSnap, flattened into the token system.
 *
 * Carried over from ColorSnapIsometric: a fan of selectable color cards
 * (now a flat grid of real semantic tokens), a per-color hex readout with
 * copy-to-clipboard + check feedback, and a contrast auditor HUD for the
 * active color. The isometric 3D deck, glass chips and hard-coded hex
 * palette do not carry over — every swatch here resolves its live value
 * from :root / .light through var(--token).
 *
 * Snapping: the entered color is converted to OKLab (no dependencies) and
 * compared against each resolved token; the nearest token wins. Delta is
 * the Euclidean OKLab distance.
 */

type Rgb = { r: number; g: number; b: number }
type Lab = { l: number; a: number; b: number }
type TokenDef = { varName: string; label: string; role: string }
type ResolvedToken = TokenDef & { hex: string; rgb: Rgb | null; lab: Lab | null }

const TOKEN_DEFS: TokenDef[] = [
  { varName: "--background", label: "Background", role: "Page surface" },
  { varName: "--card", label: "Card", role: "Elevated panel" },
  { varName: "--muted", label: "Muted", role: "Subtle well" },
  { varName: "--foreground", label: "Foreground", role: "Primary ink" },
  { varName: "--brand", label: "Brand", role: "Live emphasis" },
  { varName: "--rx-sky", label: "Rx sky", role: "Charts" },
  { varName: "--rx-emerald", label: "Rx emerald", role: "Healthy · passing" },
  { varName: "--rx-amber", label: "Rx amber", role: "Needs attention" },
  { varName: "--rx-rose", label: "Rx rose", role: "Failed · destructive" },
  { varName: "--rx-violet", label: "Rx violet", role: "Agents" },
  { varName: "--rx-cyan", label: "Rx cyan", role: "Streaming" },
  { varName: "--rx-orange", label: "Rx orange", role: "Warnings" },
]

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

function rgbToLab({ r, g, b }: Rgb): Lab {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  const lr = lin(r)
  const lg = lin(g)
  const lb = lin(b)
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  return {
    l: 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  }
}

function labToRgb({ l, a, b }: Lab): Rgb {
  const lp = l + 0.3963377774 * a + 0.2158037573 * b
  const mp = l - 0.1055613458 * a - 0.0638541728 * b
  const sp = l - 0.0894841775 * a - 1.2914855480 * b
  const lc = lp ** 3
  const mc = mp ** 3
  const sc = sp ** 3
  const gamma = (c: number) => {
    const v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055
    return Math.round(clamp01(v) * 255)
  }
  return {
    r: gamma(4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc),
    g: gamma(-1.2705686306 * lc + 2.6097574011 * mc - 0.3417835727 * sc),
    b: gamma(-0.0041960863 * lc - 0.7034186147 * mc + 1.7076147010 * sc),
  }
}

function parseHexColor(raw: string): Rgb | null {
  const hex = raw.trim().replace(/^#/, "")
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    return {
      r: parseInt(hex[0] + hex[0], 16),
      g: parseInt(hex[1] + hex[1], 16),
      b: parseInt(hex[2] + hex[2], 16),
    }
  }
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
    }
  }
  return null
}

function parseColorString(raw: string): { rgb: Rgb; lab: Lab } | null {
  const value = raw.trim()
  const hex = parseHexColor(value)
  if (hex) return { rgb: hex, lab: rgbToLab(hex) }

  const fn = value.match(/^([a-z]+)\((.+)\)$/i)
  if (!fn) return null
  const name = fn[1].toLowerCase()
  const parts = fn[2]
    .replace(/\//g, " ")
    .split(/[\s,]+/)
    .filter(Boolean)

  if (name === "rgb" || name === "rgba") {
    if (parts.length < 3) return null
    const channel = (p: string) =>
      p.endsWith("%")
        ? Math.round((parseFloat(p) / 100) * 255)
        : Math.round(parseFloat(p))
    const rgb: Rgb = {
      r: Math.min(255, Math.max(0, channel(parts[0]))),
      g: Math.min(255, Math.max(0, channel(parts[1]))),
      b: Math.min(255, Math.max(0, channel(parts[2]))),
    }
    if ([rgb.r, rgb.g, rgb.b].some(Number.isNaN)) return null
    return { rgb, lab: rgbToLab(rgb) }
  }

  if (name === "oklch") {
    if (parts.length < 3) return null
    const l = parts[0].endsWith("%") ? parseFloat(parts[0]) / 100 : parseFloat(parts[0])
    const c = parseFloat(parts[1])
    const h = (parseFloat(parts[2]) * Math.PI) / 180
    if ([l, c, h].some(Number.isNaN)) return null
    const lab: Lab = { l, a: c * Math.cos(h), b: c * Math.sin(h) }
    return { rgb: labToRgb(lab), lab }
  }
  return null
}

function formatHex({ r, g, b }: Rgb): string {
  const part = (n: number) => n.toString(16).padStart(2, "0").toUpperCase()
  return `#${part(r)}${part(g)}${part(b)}`
}

function luminance({ r, g, b }: Rgb): number {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

function contrastRatio(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function contrastGrade(ratio: number): string {
  if (ratio >= 7) return "AAA"
  if (ratio >= 4.5) return "AA"
  if (ratio >= 3) return "AA large"
  return "Below AA"
}

function labDistance(a: Lab, b: Lab): number {
  return Math.hypot(a.l - b.l, a.a - b.a, a.b - b.b)
}

export function ColorStudio() {
  const rootRef = useRef<HTMLDivElement>(null)
  const copyTimer = useRef<number | null>(null)
  const [tokens, setTokens] = useState<ResolvedToken[]>([])
  const [themeLabel, setThemeLabel] = useState("dark :root")
  const [selectedVar, setSelectedVar] = useState("--brand")
  const [rawInput, setRawInput] = useState("#F43F5E")
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const resolveTokens = () => {
    const root = rootRef.current
    if (!root || typeof window === "undefined") return
    const resolved: ResolvedToken[] = TOKEN_DEFS.map((def) => {
      const probe = document.createElement("span")
      probe.style.color = `var(${def.varName})`
      root.appendChild(probe)
      const computed = window.getComputedStyle(probe).color
      probe.remove()
      const parsed = parseColorString(computed)
      const declared = window
        .getComputedStyle(document.documentElement)
        .getPropertyValue(def.varName)
        .trim()
      return {
        ...def,
        hex: parsed ? formatHex(parsed.rgb) : declared || "—",
        rgb: parsed?.rgb ?? null,
        lab: parsed?.lab ?? null,
      }
    })
    setTokens(resolved)
    const html = document.documentElement
    const isLight =
      html.classList.contains("light") || html.dataset.theme === "light"
    setThemeLabel(isLight ? "light .light" : "dark :root")
  }

  useLayoutEffect(resolveTokens, [])

  useEffect(() => {
    const observer = new MutationObserver(resolveTokens)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    })
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    })
    return () => observer.disconnect()
  }, [])

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
    },
    []
  )

  const picked = useMemo(() => parseColorString(rawInput), [rawInput])
  const pickedInvalid = rawInput.trim().length > 0 && !picked

  const snapped = useMemo<ResolvedToken | null>(() => {
    if (!picked || tokens.length === 0) return null
    let best: ResolvedToken | null = null
    let bestDistance = Infinity
    for (const token of tokens) {
      if (!token.lab || !token.rgb) continue
      const d = labDistance(picked.lab, token.lab)
      if (d < bestDistance) {
        bestDistance = d
        best = token
      }
    }
    return best
  }, [picked, tokens])

  const delta = useMemo(() => {
    if (!picked || !snapped?.lab) return null
    return labDistance(picked.lab, snapped.lab)
  }, [picked, snapped])

  const backgroundToken = tokens.find((t) => t.varName === "--background") ?? null
  const foregroundToken = tokens.find((t) => t.varName === "--foreground") ?? null
  const selectedToken =
    tokens.find((t) => t.varName === selectedVar) ?? snapped ?? tokens[0] ?? null

  const auditor = useMemo(() => {
    if (!snapped?.rgb || !backgroundToken?.rgb || !foregroundToken?.rgb) return null
    const onBackground = contrastRatio(snapped.rgb, backgroundToken.rgb)
    return {
      onBackground,
      backgroundInkOnToken: contrastRatio(backgroundToken.rgb, snapped.rgb),
      foregroundInkOnToken: contrastRatio(foregroundToken.rgb, snapped.rgb),
    }
  }, [snapped, backgroundToken, foregroundToken])

  const closeness =
    delta === null ? 0 : Math.round(clamp01(1 - delta / 0.5) * 100)

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const area = document.createElement("textarea")
      area.value = value
      area.style.position = "fixed"
      area.style.opacity = "0"
      document.body.appendChild(area)
      area.select()
      document.execCommand("copy")
      area.remove()
    }
    setCopiedKey(key)
    if (copyTimer.current) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopiedKey(null), 1600)
  }

  const handleUseToken = () => {
    if (!snapped) return
    setSelectedVar(snapped.varName)
    setRawInput(snapped.hex)
    setCopiedKey("used-token")
    if (copyTimer.current) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopiedKey(null), 1600)
  }

  const handleSelectToken = (token: ResolvedToken) => {
    setSelectedVar(token.varName)
    if (token.hex.startsWith("#")) setRawInput(token.hex)
  }

  const transition =
    "transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"

  return (
    <div ref={rootRef} className="grid gap-6" aria-label="Color studio">
      <p className="max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
        Values resolve live against the active theme —{" "}
        <span className="font-dotmatrix text-xs text-foreground">{themeLabel}</span>.
        Dark is the default; switch the app theme and every swatch, hex and
        distance re-resolves. Enter any hex or{" "}
        <span className="font-dotmatrix text-xs text-foreground">rgb()</span>{" "}
        colour and it snaps to the nearest Kumi token in OKLab.
      </p>

      {/* Swatch palette — ColorSnap's card fan, flattened to real tokens */}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" role="list">
        {TOKEN_DEFS.map((def) => {
          const token = tokens.find((t) => t.varName === def.varName) ?? null
          const isSelected = selectedVar === def.varName
          const isSnapped = snapped?.varName === def.varName
          return (
            <li key={def.varName}>
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={`Select ${def.label}, ${token?.hex ?? def.varName}`}
                onClick={() => token && handleSelectToken(token)}
                className={cn(
                  "group flex min-h-11 w-full flex-col gap-2.5 rounded-xl border bg-card p-3 text-left outline-none hover:-translate-y-px focus-visible:ring-3 focus-visible:ring-ring/50",
                  isSelected
                    ? "border-foreground/40"
                    : "border-border/35 hover:border-border/60",
                  transition
                )}
              >
                <span
                  aria-hidden
                  className="block h-10 w-full rounded-lg border border-border/35 transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  style={{ backgroundColor: `var(${def.varName})` }}
                />
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="text-sm leading-none font-normal text-foreground">
                    {def.label}
                  </span>
                  {isSelected ? (
                    <Check
                      weight="light"
                      aria-hidden
                      className="size-4 shrink-0 text-muted-foreground"
                    />
                  ) : isSnapped ? (
                    <span
                      aria-hidden
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: `var(${def.varName})` }}
                    />
                  ) : null}
                </span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {token?.hex ?? "resolving…"}
                </span>
                <span className="text-xs leading-none font-normal text-muted-foreground">
                  {def.role}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {/* Picked colour + input */}
      <div className="grid gap-4 rounded-2xl border border-border/35 bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          <label
            htmlFor="color-studio-input"
            className="text-sm font-normal text-foreground"
          >
            Colour to snap
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-0 flex-1 basis-56">
              <Input
                id="color-studio-input"
                value={rawInput}
                onChange={(event) => setRawInput(event.target.value)}
                placeholder="#F43F5E or rgb(244, 63, 94)"
                aria-invalid={pickedInvalid || undefined}
                aria-describedby="color-studio-hint color-studio-error"
                className="min-h-11 font-dotmatrix"
                autoComplete="off"
                spellCheck={false}
              />
            </div>
            <input
              type="color"
              aria-label="Pick a colour"
              value={picked ? formatHex(picked.rgb) : "#F43F5E"}
              onChange={(event) => setRawInput(event.target.value)}
              className="h-11 w-14 shrink-0 cursor-pointer rounded-lg border border-border/40 bg-card p-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          </div>
          <p
            id="color-studio-hint"
            className="text-sm leading-relaxed font-normal text-muted-foreground"
          >
            Hex or rgb() — for example{" "}
            <span className="font-dotmatrix text-xs text-foreground">#F43F5E</span>{" "}
            (ColorSnap&apos;s Neon Rose).
          </p>
          {pickedInvalid ? (
            <p
              id="color-studio-error"
              role="alert"
              className="text-sm font-normal text-destructive"
            >
              Not a recognisable colour — try a hex value or rgb().
            </p>
          ) : (
            <span id="color-studio-error" className="sr-only" />
          )}
        </div>

        {/* Picked vs snapped */}
        <div className="grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
          <div className="grid gap-2 rounded-xl border border-border/35 bg-background/60 p-3">
            <span
              aria-hidden
              className="block h-14 w-full rounded-lg border border-border/35 transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
              style={{
                backgroundColor: picked ? formatHex(picked.rgb) : "var(--muted)",
              }}
            />
            <span className="text-sm font-normal text-foreground">Picked</span>
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {picked
                ? `${formatHex(picked.rgb)} · rgb(${picked.rgb.r}, ${picked.rgb.g}, ${picked.rgb.b})`
                : "—"}
            </span>
          </div>

          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <ArrowRight
              weight="light"
              aria-hidden
              className="size-4 rotate-90 sm:rotate-0"
            />
            <span className="font-dotmatrix text-xs tabular-nums sm:sr-only">
              {delta !== null ? `Δ ${delta.toFixed(3)}` : "Δ —"}
            </span>
          </div>

          <div className="grid gap-2 rounded-xl border border-border/35 bg-background/60 p-3">
            <span
              aria-hidden
              className="block h-14 w-full rounded-lg border border-border/35 transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
              style={{
                backgroundColor: snapped
                  ? `var(${snapped.varName})`
                  : "var(--muted)",
              }}
            />
            <span className="text-sm font-normal text-foreground">
              Snapped{snapped ? ` · ${snapped.label}` : ""}
            </span>
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {snapped
                ? `${snapped.hex} · var(${snapped.varName})`
                : "resolving tokens…"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            ΔE OKLab{" "}
            <span className="text-foreground">
              {delta !== null ? delta.toFixed(3) : "—"}
            </span>
          </span>
          <span className="text-xs font-normal text-muted-foreground">
            Nearest of {TOKEN_DEFS.length} semantic tokens
          </span>
          <span className="ml-auto flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={!snapped}
              onClick={handleUseToken}
              className="min-h-11 px-3"
            >
              {copiedKey === "used-token" ? (
                <Check weight="light" aria-hidden />
              ) : null}
              Use token
            </Button>
          </span>
        </div>
      </div>

      {/* Auditor HUD + preview strip — indicator-only hue */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div
          aria-label="Contrast auditor"
          className="grid content-start gap-3 rounded-2xl border border-border/35 bg-card p-4 sm:p-5"
        >
          <p className="text-sm font-normal text-foreground">
            Contrast auditor
          </p>
          <dl className="grid gap-2.5">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-sm font-normal text-muted-foreground">Token</dt>
              <dd className="flex items-center gap-2 font-dotmatrix text-xs text-foreground tabular-nums">
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 rounded-sm border border-border/40"
                  style={{
                    backgroundColor: snapped
                      ? `var(${snapped.varName})`
                      : "var(--muted)",
                  }}
                />
                {snapped ? `${snapped.varName} · ${snapped.hex}` : "—"}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-sm font-normal text-muted-foreground">
                On background
              </dt>
              <dd className="font-dotmatrix text-xs text-foreground tabular-nums">
                {auditor
                  ? `${auditor.onBackground.toFixed(2)}:1 · ${contrastGrade(auditor.onBackground)}`
                  : "—"}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-sm font-normal text-muted-foreground">
                Background ink on token
              </dt>
              <dd className="font-dotmatrix text-xs text-foreground tabular-nums">
                {auditor ? `${auditor.backgroundInkOnToken.toFixed(2)}:1` : "—"}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-sm font-normal text-muted-foreground">
                Foreground ink on token
              </dt>
              <dd className="font-dotmatrix text-xs text-foreground tabular-nums">
                {auditor ? `${auditor.foregroundInkOnToken.toFixed(2)}:1` : "—"}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-sm font-normal text-muted-foreground">Selected</dt>
              <dd className="font-dotmatrix text-xs text-foreground tabular-nums">
                {selectedToken
                  ? `${selectedToken.varName} · ${selectedToken.hex}`
                  : "—"}
              </dd>
            </div>
          </dl>

          <div className="mt-1 flex flex-wrap gap-2 border-t border-border/40 pt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!snapped}
              onClick={() =>
                snapped &&
                handleCopy("copy-var", `var(${snapped.varName})`)
              }
              className="min-h-11 px-3"
              aria-label={
                snapped ? `Copy var(${snapped.varName})` : "Copy token variable"
              }
            >
              {copiedKey === "copy-var" ? (
                <Check weight="light" aria-hidden />
              ) : (
                <Copy weight="light" aria-hidden />
              )}
              <span className="font-dotmatrix text-xs">
                {copiedKey === "copy-var"
                  ? "Copied"
                  : snapped
                    ? `var(${snapped.varName})`
                    : "var(--…)"}
              </span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!snapped}
              onClick={() => snapped && handleCopy("copy-hex", snapped.hex)}
              className="min-h-11 px-3"
              aria-label={snapped ? `Copy ${snapped.hex}` : "Copy token hex"}
            >
              {copiedKey === "copy-hex" ? (
                <Check weight="light" aria-hidden />
              ) : (
                <Copy weight="light" aria-hidden />
              )}
              <span className="font-dotmatrix text-xs">
                {copiedKey === "copy-hex"
                  ? "Copied"
                  : (snapped?.hex ?? "#…")}
              </span>
            </Button>
          </div>
          <span aria-live="polite" className="sr-only">
            {copiedKey === "copy-var" || copiedKey === "copy-hex"
              ? "Copied to clipboard"
              : copiedKey === "used-token"
                ? `Using ${snapped?.varName ?? "token"}`
                : ""}
          </span>
        </div>

        <div className="grid content-start gap-4 rounded-2xl border border-border/35 bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-normal text-foreground">Live preview</p>
            <Badge variant="secondary" className="min-h-6 gap-1.5">
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                style={{
                  backgroundColor: snapped
                    ? `var(${snapped.varName})`
                    : "var(--muted)",
                }}
              />
              <span className="font-dotmatrix text-xs">
                {snapped?.varName ?? "—"}
              </span>
            </Badge>
          </div>

          <Alert className="rounded-xl border border-border/35 bg-muted/50 px-4 py-3">
            <AlertTitle className="flex items-center gap-2">
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-full transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                style={{
                  backgroundColor: snapped
                    ? `var(${snapped.varName})`
                    : "var(--muted)",
                }}
              />
              <span>
                Snapped to{" "}
                <span className="font-dotmatrix text-xs">
                  {snapped?.varName ?? "—"}
                </span>
              </span>
            </AlertTitle>
            <AlertDescription>
              Indicator-only: the dot, badge and bar carry the hue. Text and
              chrome stay neutral.
            </AlertDescription>
          </Alert>

          <div className="grid gap-2">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-normal text-muted-foreground">
                Closeness
              </span>
              <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                {delta !== null ? `${closeness}%` : "—"}
              </span>
            </div>
            <div
              aria-hidden
              className="h-2 w-full overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full transition-[width,background-color] duration-250 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                style={{
                  width: `${closeness}%`,
                  backgroundColor: snapped
                    ? `var(${snapped.varName})`
                    : "var(--muted)",
                }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={!snapped}
              onClick={handleUseToken}
              className="min-h-11 gap-2 px-3"
            >
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-full transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                style={{
                  backgroundColor: snapped
                    ? `var(${snapped.varName})`
                    : "var(--muted)",
                }}
              />
              {copiedKey === "used-token" ? "Using token" : "Use token"}
            </Button>
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {snapped ? snapped.hex : "—"}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
