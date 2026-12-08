import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { CheckIcon } from "@/lib/icons"
import { ACCENTS, type Accent } from "@/lib/theme"
import { cn } from "@/lib/utils"

import { CodeBlock } from "../CodeBlock"

/* Theme generator — a shadcn-preset-style playground. Every control is
   preview-local except the base font size (rem resolves against <html>,
   so that one honestly applies site-wide and says so). */

type BaseId = "neutral" | "stone" | "zinc" | "mauve" | "olive"

interface BasePalette {
  id: BaseId
  name: string
  hint: string
  dark: {
    abyss: string
    ash: string
    charcoal: string
    graphite: string
    smoke: string
    ghost: string
  }
  light: { paper: string; haze: string; mist: string; slate: string }
}

/* Mirrors the [data-basecolor] blocks appended to system02.css — keep in sync. */
const BASES: BasePalette[] = [
  {
    id: "neutral",
    name: "Neutral",
    hint: "current",
    dark: {
      abyss: "#09090b",
      ash: "#141416",
      charcoal: "#1d1d22",
      graphite: "#2f2f37",
      smoke: "#a1a1aa",
      ghost: "#f4f4f5",
    },
    light: { paper: "#f6f6f7", haze: "#efeff2", mist: "#e3e3e8", slate: "#3f3f46" },
  },
  {
    id: "stone",
    name: "Stone",
    hint: "warm",
    dark: {
      abyss: "#0c0a09",
      ash: "#1c1917",
      charcoal: "#292524",
      graphite: "#44403c",
      smoke: "#a8a29e",
      ghost: "#f5f5f4",
    },
    light: { paper: "#fafaf9", haze: "#f5f5f4", mist: "#e7e5e4", slate: "#57534e" },
  },
  {
    id: "zinc",
    name: "Zinc",
    hint: "cool blue-gray",
    dark: {
      abyss: "#020617",
      ash: "#0f172a",
      charcoal: "#1e293b",
      graphite: "#334155",
      smoke: "#94a3b8",
      ghost: "#f1f5f9",
    },
    light: { paper: "#f8fafc", haze: "#f1f5f9", mist: "#e2e8f0", slate: "#475569" },
  },
  {
    id: "mauve",
    name: "Mauve",
    hint: "purple-gray",
    dark: {
      abyss: "#0f0b14",
      ash: "#1a1420",
      charcoal: "#251d30",
      graphite: "#3d334d",
      smoke: "#aba0bb",
      ghost: "#f5f0f8",
    },
    light: { paper: "#faf8fb", haze: "#f2eef6", mist: "#e4ddef", slate: "#5a4f6d" },
  },
  {
    id: "olive",
    name: "Olive",
    hint: "green-gray",
    dark: {
      abyss: "#0b0d09",
      ash: "#151810",
      charcoal: "#21251a",
      graphite: "#39402d",
      smoke: "#a6b096",
      ghost: "#f3f6ec",
    },
    light: { paper: "#f7f9f3", haze: "#eef2e6", mist: "#dde4cf", slate: "#54604a" },
  },
]

const ACCENT_HEX: Record<Accent, string> = {
  teal: "#2dd4bf",
  azure: "#38bdf8",
  violet: "#a78bfa",
  rose: "#fb7185",
  amber: "#fbbf24",
}

/* --- palette generator math -------------------------------------------------
   One seed hex -> HSL. Hue held; lightness forced onto a fixed 50..950 ramp;
   saturation eased down toward both extremes (factor 1 - 0.45*|L-0.5|*2,
   so near-white/near-black steps desaturate instead of going neon). */
const RAMP_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const
const RAMP_LIGHTNESS = [
  0.985, 0.96, 0.93, 0.88, 0.8, 0.7, 0.58, 0.46, 0.35, 0.25, 0.16,
] as const

function normalizeHex(input: string): string | null {
  const t = input.trim().replace(/^#/, "")
  if (/^[0-9a-fA-F]{3}$/.test(t)) {
    return `#${t
      .split("")
      .map((c) => c + c)
      .join("")}`
      .toLowerCase()
  }
  if (/^[0-9a-fA-F]{6}$/.test(t)) return `#${t.toLowerCase()}`
  return null
}

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return { h: 0, s: 0, l }
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h = 0
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60
  else if (max === g) h = ((b - r) / d + 2) * 60
  else h = ((r - g) / d + 4) * 60
  return { h, s, l }
}

function hslToHex(h: number, s: number, l: number): string {
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x]
  const to = (v: number) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, "0")
  return `#${to(r)}${to(g)}${to(b)}`
}

function buildRamp(seedHex: string): { step: number; hex: string }[] {
  const { h, s } = hexToHsl(seedHex)
  return RAMP_STEPS.map((step, i) => {
    const l = RAMP_LIGHTNESS[i]
    const damp = 1 - 0.45 * Math.abs(l - 0.5) * 2
    return { step, hex: hslToHex(h, s * damp, l) }
  })
}

function brandForegroundFor(hex: string): string {
  return hexToHsl(hex).l >= 0.62 ? "#09090b" : "#ffffff"
}

function formatRem(value: number): string {
  return `${value.toFixed(3).replace(/\.?0+$/, "")}rem`
}

function ControlCard({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
      <p className="text-micro">{eyebrow}</p>
      <h2 className="mt-2 text-base font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 font-normal text-sm text-muted-foreground">{description}</p>
      ) : null}
      <div className="mt-4">{children}</div>
    </section>
  )
}

export function Create() {
  const [base, setBase] = useState<BaseId>("neutral")
  const [accent, setAccent] = useState<Accent>("teal")
  const [customBrand, setCustomBrand] = useState<string | null>(null)
  const [radius, setRadius] = useState(0.75)
  const [fontPercent, setFontPercent] = useState(112.5)
  const [seed, setSeed] = useState("#2dd4bf")
  const [hexText, setHexText] = useState("#2dd4bf")
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const [workspace, setWorkspace] = useState("Kumi HQ")
  const [liveUpdates, setLiveUpdates] = useState(true)

  const palette = BASES.find((b) => b.id === base) ?? BASES[0]
  const hexValid = normalizeHex(hexText) !== null
  const ramp = useMemo(() => buildRamp(seed), [seed])

  /* Site-wide by necessity (rem anchor) — restore the stylesheet default
     (112.5% in system02.css) when leaving the page. */
  useEffect(() => {
    return () => {
      document.documentElement.style.fontSize = ""
    }
  }, [])

  useEffect(() => {
    if (!copiedHex) return
    const timer = window.setTimeout(() => setCopiedHex(null), 1400)
    return () => window.clearTimeout(timer)
  }, [copiedHex])

  async function copyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
    } catch {
      /* clipboard unavailable */
    }
  }

  function applyFontPercent(value: number) {
    setFontPercent(value)
    document.documentElement.style.fontSize = `${value}%`
  }

  function resetFontPercent() {
    setFontPercent(112.5)
    document.documentElement.style.fontSize = ""
  }

  function onHexText(value: string) {
    setHexText(value)
    const normalized = normalizeHex(value)
    if (normalized) setSeed(normalized)
  }

  const customForeground = customBrand ? brandForegroundFor(customBrand) : null

  const previewStyle = {
    "--radius": formatRem(radius),
    ...(customBrand && customForeground
      ? { "--brand": customBrand, "--brand-foreground": customForeground }
      : null),
  } as CSSProperties

  const generatedCss = (() => {
    const selector = base === "neutral" ? ":root" : `[data-basecolor="${base}"]`
    const lines = [
      "/* Kumi theme — paste after system02.css */",
      "",
      ":root {",
      `  --radius: ${formatRem(radius)};`,
      "}",
      "",
      "html {",
      `  font-size: ${fontPercent}%;`,
      "}",
      "",
      customBrand
        ? `/* Custom accent (palette generator) */`
        : `/* Accent: ${accent} — set data-accent="${accent}" (default teal needs nothing) */`,
      ...(customBrand
        ? [
            ":root {",
            `  --brand: ${customBrand};`,
            `  --brand-foreground: ${customForeground};`,
            "}",
            "",
          ]
        : [""]),
      `/* Base palette: ${palette.name} (${palette.hint}) — scope with ${selector},`,
      "   or paste the same values into :root to apply them everywhere. */",
      `${selector} {`,
      "  /* dark end */",
      `  --s02-abyss: ${palette.dark.abyss};`,
      `  --s02-ash: ${palette.dark.ash};`,
      `  --s02-charcoal: ${palette.dark.charcoal};`,
      `  --s02-graphite: ${palette.dark.graphite};`,
      `  --s02-smoke: ${palette.dark.smoke};`,
      `  --s02-ghost: ${palette.dark.ghost};`,
      "  /* light end */",
      `  --s02-paper: ${palette.light.paper};`,
      `  --s02-haze: ${palette.light.haze};`,
      `  --s02-mist: ${palette.light.mist};`,
      `  --s02-slate: ${palette.light.slate};`,
      "}",
    ]
    return lines.join("\n")
  })()

  return (
    <div className="pb-16">
      <p className="text-micro">Foundations</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Theme generator
      </h1>
      <p className="mt-4 max-w-2xl text-base font-normal text-muted-foreground">
        Pick a base ramp, an accent, a radius and a type scale — the preview
        remaps live from the same tokens your app reads. Copy the generated
        CSS into your project and the whole system follows.
      </p>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
        {/* ------------------------------------------------ controls */}
        <div className="flex min-w-0 flex-col gap-4">
          <ControlCard
            eyebrow="01 · Base palette"
            title="Neutral ramp"
            description="Scoped to the preview stage only — the app theme is untouched. Paste the same block into :root to re-theme everywhere."
          >
            <fieldset>
              <legend className="sr-only">Base palette</legend>
              <div className="flex flex-col gap-2">
                {BASES.map((option) => (
                  <label key={option.id} className="block cursor-pointer">
                    <input
                      type="radio"
                      name="Kumi-basecolor"
                      value={option.id}
                      checked={base === option.id}
                      onChange={() => setBase(option.id)}
                      className="peer sr-only"
                    />
                    <span className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3 text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none peer-checked:bg-muted peer-checked:text-foreground peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50">
                      <span className="min-w-0">
                        <span className="block text-sm font-normal">
                          {option.name}
                        </span>
                        <span className="mt-0.5 block font-dotmatrix text-[0.6rem] tracking-widest uppercase">
                          {option.hint}
                        </span>
                      </span>
                      <span aria-hidden className="flex shrink-0 items-center gap-1.5">
                        {[
                          option.dark.abyss,
                          option.dark.graphite,
                          option.dark.smoke,
                          option.dark.ghost,
                        ].map((hex) => (
                          <span
                            key={hex}
                            className="size-4 rounded-full ring-1 ring-border/30"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </ControlCard>

          <ControlCard
            eyebrow="02 · Accent"
            title="One hue, held scarce"
            description="Preview-local via data-accent on the stage. The app accent (ThemeProvider) stays global."
          >
            <div className="flex flex-wrap items-center gap-3">
              {ACCENTS.map((option) => {
                const selected = !customBrand && accent === option
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    aria-label={`${option} accent`}
                    title={option}
                    onClick={() => {
                      setAccent(option)
                      setCustomBrand(null)
                    }}
                    className={cn(
                      "size-8 rounded-full outline-none transition-transform duration-200 ease-[var(--ease-snappy)] hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50",
                      selected &&
                        "ring-2 ring-foreground ring-offset-2 ring-offset-card",
                    )}
                    style={{ backgroundColor: ACCENT_HEX[option] }}
                  />
                )
              })}
              <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
                {customBrand ?? accent}
              </span>
            </div>
          </ControlCard>

          <ControlCard eyebrow="03 · Radius" title="Corner radius">
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={0.375}
                max={1.25}
                step={0.125}
                value={radius}
                aria-label="Base radius in rem"
                onChange={(e) => setRadius(Number(e.target.value))}
                className="min-w-0 flex-1 cursor-pointer"
                style={{ accentColor: "var(--brand)" }}
              />
              <span className="shrink-0 font-dotmatrix text-xs text-foreground">
                {formatRem(radius)}
              </span>
            </div>
          </ControlCard>

          <ControlCard
            eyebrow="04 · Type scale"
            title="Base font size (live, site-wide)"
            description="rem utilities resolve against the root element, so this slider scales the whole page — like the Gallery type toggle. Reset restores the 112.5% anchor."
          >
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={100}
                max={125}
                step={2.5}
                value={fontPercent}
                aria-label="Base font size percent, site-wide"
                onChange={(e) => applyFontPercent(Number(e.target.value))}
                className="min-w-0 flex-1 cursor-pointer"
                style={{ accentColor: "var(--brand)" }}
              />
              <span className="shrink-0 font-dotmatrix text-xs text-foreground">
                {fontPercent}%
              </span>
              <Button variant="ghost" size="xs" onClick={resetFontPercent}>
                Reset
              </Button>
            </div>
          </ControlCard>

          <ControlCard
            eyebrow="05 · Palette generator"
            title="One hex, eleven steps"
            description="Hue held, lightness on a fixed 50–950 ramp, saturation eased down at both extremes. Click a swatch to copy its hex."
          >
            <div className="flex items-center gap-3">
              <input
                type="color"
                aria-label="Seed color"
                value={seed}
                onChange={(e) => {
                  setSeed(e.target.value)
                  setHexText(e.target.value)
                }}
                className="h-9 w-14 shrink-0 cursor-pointer rounded-lg bg-muted"
              />
              <Input
                value={hexText}
                aria-label="Seed hex"
                aria-invalid={!hexValid}
                onChange={(e) => onHexText(e.target.value)}
                className="font-dotmatrix text-xs"
                spellCheck={false}
              />
            </div>
            {!hexValid ? (
              <p className="mt-2 font-normal text-xs text-muted-foreground">
                Enter a 3- or 6-digit hex, like #2dd4bf.
              </p>
            ) : null}
            <div className="mt-4 grid grid-cols-4 gap-2.5">
              {ramp.map(({ step, hex }) => {
                const copied = copiedHex === hex
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => copyHex(hex)}
                    aria-label={`Copy ${hex}`}
                    className="min-w-0 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <span
                      aria-hidden
                      className="block h-11 rounded-lg ring-1 ring-border/30"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="mt-1.5 block font-dotmatrix text-xs text-foreground">
                      {step}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 flex items-center gap-1 truncate font-dotmatrix text-[0.6rem]",
                        copied ? "text-brand" : "text-muted-foreground",
                      )}
                    >
                      {copied ? (
                        <>
                          <CheckIcon size={11} /> copied
                        </>
                      ) : (
                        hex
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCustomBrand(seed)}
              >
                Use as accent
              </Button>
              <span className="font-dotmatrix text-xs text-muted-foreground">
                {customBrand ? `--brand ${customBrand}` : "no custom accent"}
              </span>
            </div>
          </ControlCard>
        </div>

        {/* ------------------------------------------------ preview */}
        <div className="min-w-0 lg:sticky lg:top-20">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-micro">Live preview</p>
            <p className="font-dotmatrix text-[0.6rem] text-muted-foreground">
              {`${palette.name.toLowerCase()} · ${customBrand ?? accent} · r ${formatRem(radius)}`}
            </p>
          </div>

          <div
            data-basecolor={base === "neutral" ? undefined : base}
            data-accent={customBrand ? undefined : accent}
            style={previewStyle}
            className="mt-3 rounded-2xl bg-background p-5 text-foreground shadow-[var(--shadow-card)]"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-normal">Acme workspace</p>
              <Badge className="bg-brand/10 text-brand">
                <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand" />
                LIVE
              </Badge>
            </div>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Project settings</CardTitle>
                <CardDescription>
                  Surfaces, text and focus all read the same tokens — retint
                  the ramp and the card follows.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="create-workspace-name"
                      className="text-sm font-normal text-foreground"
                    >
                      Workspace name
                    </label>
                    <Input
                      id="create-workspace-name"
                      value={workspace}
                      onChange={(e) => setWorkspace(e.target.value)}
                      placeholder="Acme Inc."
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="create-live-updates"
                      className="text-sm font-normal text-foreground"
                    >
                      Live updates
                    </label>
                    <Switch
                      id="create-live-updates"
                      checked={liveUpdates}
                      onCheckedChange={(value) => setLiveUpdates(value === true)}
                    />
                  </div>
                  <Progress value={68} className="w-full">
                    <ProgressLabel className="font-normal">
                      Indexing assets
                    </ProgressLabel>
                    <ProgressValue className="font-dotmatrix">
                      {(_, value) => `${String(value ?? 0)}%`}
                    </ProgressValue>
                  </Progress>
                </div>
              </CardContent>
            </Card>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button size="sm">Save changes</Button>
              <Button variant="secondary" size="sm">
                Reset
              </Button>
              <Button variant="ghost" size="sm">
                Learn more
              </Button>
            </div>
          </div>

          <p className="mt-3 font-normal text-sm text-muted-foreground">
            The stage carries the scoped attributes —{" "}
            <code className="font-dotmatrix text-xs text-foreground">
              data-basecolor
            </code>
            ,{" "}
            <code className="font-dotmatrix text-xs text-foreground">
              data-accent
            </code>{" "}
            and an inline{" "}
            <code className="font-dotmatrix text-xs text-foreground">--radius</code>{" "}
            — so nothing here leaks into the rest of the page.
          </p>
        </div>
      </div>

      {/* ------------------------------------------------ export */}
      <section className="mt-14">
        <p className="text-micro">06 · Export</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
          Generated CSS
        </h2>
        <p className="mt-3 max-w-2xl font-normal text-sm text-muted-foreground">
          Computed from the controls above — radius, base font size, accent
          and the full chosen ramp. Paste it after{" "}
          <code className="font-dotmatrix text-xs">system02.css</code> in your
          own stylesheet.
        </p>
        <div className="mt-6 grid gap-4">
          <CodeBlock label="css" code={generatedCss} />
          <CodeBlock
            label="shell — registry"
            code="npx shadcn@latest add @kumi/system02  # token layer this theme builds on"
          />
        </div>
      </section>
    </div>
  )
}
