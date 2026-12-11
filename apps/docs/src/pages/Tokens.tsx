import { useEffect, useState, type CSSProperties } from "react"

import { SegmentedControl } from "@kumi/ui/segmented-control"
import { useTheme } from "@kumi/ui/theme"

/*
 * Design tokens — a reference, not a wall of rows. Three layers, in the same
 * skeleton as every documentation page: primitives as visual ramps, the
 * semantic contract as grouped swatches whose values are read from the live
 * CSSOM (so they change with the theme), system tokens as small instruments.
 */

const THEME_OPTIONS = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
] as const

const SEMANTIC_GROUPS = [
  {
    title: "Surfaces",
    note: "Backgrounds and fills. Depth is brightness, never a border.",
    tokens: [
      "--background",
      "--card",
      "--popover",
      "--muted",
      "--accent",
      "--secondary",
      "--primary",
      "--overlay",
    ],
  },
  {
    title: "Content",
    note: "Text and emphasis drawn on those surfaces.",
    tokens: [
      "--foreground",
      "--muted-foreground",
      "--destructive",
      "--primary-foreground",
      "--secondary-foreground",
      "--accent-foreground",
      "--card-foreground",
      "--popover-foreground",
      "--brand",
      "--brand-foreground",
    ],
  },
  {
    title: "Structure",
    note: "Hairlines and focus only — a border must be doing semantic work.",
    tokens: ["--border", "--input", "--ring"],
    structure: true,
  },
  {
    title: "Data",
    note: "Chart series. Series two is the brand hue.",
    tokens: ["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5"],
  },
] as const

const NEUTRAL_RAMP = [
  ["abyss", "--s02-abyss", "#09090b"],
  ["ash", "--s02-ash", "#141416"],
  ["charcoal", "--s02-charcoal", "#1d1d22"],
  ["graphite", "--s02-graphite", "#26262c"],
  ["smoke", "--s02-smoke", "#a1a1aa"],
  ["ghost", "--s02-ghost", "#f4f4f5"],
  ["paper", "--s02-paper", "#fafaf8"],
  ["white", "--s02-white", "#ffffff"],
  ["haze", "--s02-haze", "#f1f1ee"],
  ["mist", "--s02-mist", "#eaeae5"],
  ["slate", "--s02-slate", "#3f3f46"],
  ["ink", "--s02-ink", "#0a0a0c"],
] as const

const BRAND_HUES = [
  ["teal", "--s02-teal", "#2dd4bf"],
  ["teal deep", "--s02-teal-deep", "#0d9488"],
  ["teal ink", "--s02-teal-ink", "#08312c"],
] as const

const SOFT_HUES = [
  ["sky", "--s02-sky", "#7dd3fc"],
  ["flamingo", "--s02-flamingo", "#f472b6"],
  ["blush", "--s02-blush", "#fbcfe8"],
  ["sage", "--s02-sage", "#9fd0b2"],
] as const

const RX_HUES = [
  ["teal", "--s02-rx-teal", "#2dd4bf"],
  ["sky", "--s02-rx-sky", "#38bdf8"],
  ["emerald", "--s02-rx-emerald", "#34d399"],
  ["lime", "--s02-rx-lime", "#a3e635"],
  ["amber", "--s02-rx-amber", "#fbbf24"],
  ["orange", "--s02-rx-orange", "#fb923c"],
  ["rose", "--s02-rx-rose", "#fb7185"],
  ["cyan", "--s02-rx-cyan", "#22d3ee"],
  ["violet", "--s02-rx-violet", "#a78bfa"],
] as const

const RADIUS_STEPS = [
  ["sm", "0.6×", "rounded-sm"],
  ["md", "0.8×", "rounded-md"],
  ["lg", "1×", "rounded-lg"],
  ["xl", "1.4×", "rounded-xl"],
  ["2xl", "1.8×", "rounded-2xl"],
  ["3xl", "2.2×", "rounded-3xl"],
] as const

const EASES = [
  { name: "Snappy", token: "--ease-snappy", duration: "250ms", use: "Micro-interactions" },
  { name: "Smooth", token: "--ease-smooth", duration: "550ms", use: "Entrances" },
  { name: "Spring", token: "--ease-spring", duration: "320ms", use: "Menus and popovers" },
  { name: "Exit", token: "--ease-exit", duration: "320ms", use: "Exits" },
] as const

const ALL_SEMANTIC = SEMANTIC_GROUPS.flatMap((group) => [...group.tokens])
const SEMANTIC_KEY = ALL_SEMANTIC.join(",")

function useResolvedTokens() {
  const { theme } = useTheme()
  const [values, setValues] = useState<Record<string, string>>({})

  useEffect(() => {
    let frame = 0
    const read = () => {
      const style = getComputedStyle(document.documentElement)
      const next: Record<string, string> = {}
      for (const token of SEMANTIC_KEY.split(",")) {
        next[token] = style.getPropertyValue(token).trim()
      }
      setValues(next)
    }
    read()
    frame = window.requestAnimationFrame(read)
    return () => window.cancelAnimationFrame(frame)
  }, [theme])

  return values
}

function DocHeader({
  eyebrow,
  title,
  description,
  meta,
}: {
  eyebrow: string
  title: string
  description: string
  meta: string
}) {
  return (
    <header>
      <p className="text-micro">{eyebrow}</p>
      <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-foreground sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-[62ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
        {description}
      </p>
      <p className="mt-6 font-dotmatrix text-xs tracking-wide text-muted-foreground">{meta}</p>
      <div aria-hidden className="mt-10 h-px w-full bg-border/40" />
    </header>
  )
}

function DocSection({
  index,
  title,
  description,
  children,
}: {
  index: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section>
      <div className="flex items-baseline gap-4">
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{index}</span>
        <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
        <span aria-hidden className="hidden h-px flex-1 bg-border/40 sm:block" />
      </div>
      <p className="mt-3 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
        {description}
      </p>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function SubHeading({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <h3 className="text-sm font-normal text-foreground">{children}</h3>
      {note ? <p className="text-xs text-muted-foreground">{note}</p> : null}
    </div>
  )
}

function HueTile({ token, hex, label }: { token: string; hex: string; label: string }) {
  return (
    <div className="min-w-0">
      <span
        aria-hidden
        className="block h-11 rounded-md"
        style={{ backgroundColor: hex }}
        title={token}
      />
      <p className="mt-2 truncate text-xs font-normal text-foreground">{label}</p>
      <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground">{hex}</p>
    </div>
  )
}

function SemanticTile({
  token,
  value,
  structure,
}: {
  token: string
  value: string
  structure?: boolean
}) {
  return (
    <div className="min-w-0">
      <span
        aria-hidden
        className="block h-11 rounded-md bg-card"
        style={
          structure
            ? ({ boxShadow: `inset 0 0 0 1px var(${token})` } as CSSProperties)
            : { backgroundColor: `var(${token})` }
        }
      />
      <p className="mt-2 truncate font-dotmatrix text-[0.7rem] text-foreground" title={token}>
        {token}
      </p>
      <p
        className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground"
        title={value || undefined}
      >
        {value || "—"}
      </p>
    </div>
  )
}

export function Tokens() {
  const { theme, setTheme } = useTheme()
  const values = useResolvedTokens()

  return (
    <article className="pb-24">
      <DocHeader
        eyebrow="Foundations"
        title="Design tokens"
        description="Three layers: fixed primitives, the semantic contract components read, and system tokens for shape, elevation and motion."
        meta="primitives → semantics → system · live values"
      />

      <div className="mt-20 flex flex-col gap-20 sm:mt-24 sm:gap-24">
        <DocSection
          index="01"
          title="Theme"
          description="Dark and light remap semantics only — primitives never change. Every value on this page is read from the live CSSOM, so it updates with the toggle."
        >
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-border/40 py-5">
            <SegmentedControl
              size="sm"
              value={theme}
              onValueChange={(value) => setTheme(value === "light" ? value : "dark")}
              options={[...THEME_OPTIONS]}
            />
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden
                className="size-3.5 rounded-full"
                style={{ backgroundColor: "var(--brand)" }}
              />
              <span className="font-dotmatrix text-xs text-muted-foreground">
                --brand · the only accent hue
              </span>
            </div>
          </div>
        </DocSection>

        <DocSection
          index="02"
          title="Layer 1 · primitives"
          description="Raw values with no theme awareness. They define the neutral ends, the single brand hue, the remaining soft hues and the reactive families — and never reach a component."
        >
          <div className="grid gap-10">
            <div>
              <SubHeading note="Dark end to light end">Neutral ramp</SubHeading>
              <div
                className="mt-4 flex h-10 overflow-hidden rounded-md"
                role="img"
                aria-label="Neutral ramp from abyss to ink"
              >
                {NEUTRAL_RAMP.map(([name, , hex]) => (
                  <span key={name} className="flex-1" style={{ backgroundColor: hex }} />
                ))}
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {NEUTRAL_RAMP.map(([name, token, hex]) => (
                  <li key={name} className="font-dotmatrix text-[0.65rem] whitespace-nowrap">
                    <span className="text-foreground">{name}</span>{" "}
                    <span className="text-muted-foreground">{hex}</span>
                    <span className="sr-only">{token}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <SubHeading note="Fixed in both themes">Brand</SubHeading>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {BRAND_HUES.map(([label, token, hex]) => (
                    <HueTile key={token} token={token} hex={hex} label={label} />
                  ))}
                </div>
              </div>
              <div>
                <SubHeading note="Library primitives · flat chips only">Soft hues</SubHeading>
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {SOFT_HUES.map(([label, token, hex]) => (
                    <HueTile key={token} token={token} hex={hex} label={label} />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <SubHeading note="One hue per action family">Reactive</SubHeading>
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
                {RX_HUES.map(([label, token, hex]) => (
                  <HueTile key={token} token={token} hex={hex} label={label} />
                ))}
              </div>
            </div>
          </div>
        </DocSection>

        <DocSection
          index="03"
          title="Layer 2 · semantics"
          description="The contract components are written against. A surface token names the fill; its -foreground partner names the content on it."
        >
          <div className="grid gap-12">
            {SEMANTIC_GROUPS.map((group) => (
              <div key={group.title}>
                <SubHeading note={group.note}>{group.title}</SubHeading>
                <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
                  {group.tokens.map((token) => (
                    <SemanticTile
                      key={token}
                      token={token}
                      value={values[token] ?? ""}
                      structure={"structure" in group && group.structure}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DocSection>

        <DocSection
          index="04"
          title="Layer 3 · system"
          description="Shape, depth and motion. Every corner and shadow derives from one token, so a single change moves the whole scale."
        >
          <div className="grid gap-12">
            <div>
              <SubHeading note="Derived from --radius">Radius</SubHeading>
              <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-6">
                {RADIUS_STEPS.map(([step, multiplier, radiusClass]) => (
                  <div key={step} className="min-w-0">
                    <span aria-hidden className={`block size-12 bg-muted ${radiusClass}`} />
                    <p className="mt-2 font-dotmatrix text-[0.7rem] text-foreground">
                      --radius-{step}
                    </p>
                    <p className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                      {multiplier}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SubHeading note="Shadows, never blur on a surface">Elevation</SubHeading>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    ["--shadow-surface", "shadow-[var(--shadow-surface)]"],
                    ["--shadow-card", "shadow-[var(--shadow-card)]"],
                    ["--shadow-modal", "shadow-[var(--shadow-modal)]"],
                  ] as const
                ).map(([token, shadow]) => (
                  <div key={token} className="min-w-0">
                    <div
                      className={`flex h-20 items-center justify-center rounded-lg bg-card ${shadow}`}
                    >
                      <span className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                        {token.replace("--shadow-", "")}
                      </span>
                    </div>
                    <p className="mt-2 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {token}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SubHeading note="Eased tweens only · hover a track">Motion</SubHeading>
              <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {EASES.map((ease) => (
                  <div key={ease.token} className="group min-w-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-normal text-foreground">{ease.name}</p>
                      <p className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                        {ease.duration}
                      </p>
                    </div>
                    <div className="relative mt-3 h-1 overflow-hidden rounded-full bg-muted">
                      <span
                        className="absolute top-1/2 left-0 size-2.5 -translate-y-1/2 rounded-full bg-foreground transition-[left] group-hover:left-[calc(100%-0.625rem)]"
                        style={{
                          transitionTimingFunction: `var(${ease.token})`,
                          transitionDuration: ease.duration,
                        }}
                      />
                    </div>
                    <p className="mt-2 font-dotmatrix text-[0.6rem] text-muted-foreground">
                      {ease.token} · {ease.use}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SubHeading note="One sans face, one data face">Typography</SubHeading>
              <div className="mt-4 divide-y divide-border/40 border-t border-border/40">
                <div className="grid gap-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                  <code className="font-dotmatrix text-xs text-muted-foreground">--font-sans</code>
                  <p className="text-lg leading-snug text-foreground">
                    Inter carries language — body, labels and headings.
                  </p>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                  <code className="font-dotmatrix text-xs text-muted-foreground">
                    --font-dotmatrix
                  </code>
                  <p className="font-dotmatrix text-sm text-foreground">
                    00:04:12 · 128 online · 37.77° N · #A013F
                  </p>
                </div>
                <div className="grid gap-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                  <code className="font-dotmatrix text-xs text-muted-foreground">font-emphasis</code>
                  <p className="text-lg text-foreground">
                    One or two <span className="font-emphasis">italic</span> words, never body copy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </DocSection>
      </div>
    </article>
  )
}
