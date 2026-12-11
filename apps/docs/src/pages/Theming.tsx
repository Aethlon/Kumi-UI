import type { ReactNode } from "react"

import { ArrowRightIcon as ArrowRight } from "@kumi/icons"

import { useTheme } from "@kumi/ui/theme"
import { cn } from "@kumi/utils"

import { CodeBlock } from "../CodeBlock"
import { ColorStudio } from "./ColorStudio"
import { navigate } from "../route"

/*
 * Theming — same skeleton as every documentation page. One code sample
 * (the provider), two real theme miniatures, and the token contract that
 * the Design tokens page expands.
 */

const PROVIDER_SAMPLE = `import "@kumi/ui/styles.css"
import { ThemeProvider, useTheme } from "@kumi/ui/theme"

export function Root() {
  return (
    <ThemeProvider defaultTheme="dark">
      <App />
    </ThemeProvider>
  )
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button onClick={toggleTheme}>
      Switch to {theme === "dark" ? "light" : "dark"}
    </button>
  )
}`

const BEHAVIOUR = [
  {
    term: ".light",
    detail: "A class on <html>. Every semantic token remaps through the light block; no component changes.",
  },
  {
    term: "data-theme",
    detail: "Set to light or dark on the same element, so CSS and third-party code can target either.",
  },
  {
    term: "kumi-theme",
    detail: "The choice persists in localStorage. A first visit reads prefers-color-scheme, then falls back to dark.",
  },
] as const

const PAIRS = [
  ["--background", "bg-background", "Page surface"],
  ["--card", "bg-card", "Elevated panel"],
  ["--muted-foreground", "text-muted-foreground", "Secondary copy"],
  ["--border", "border-border/40", "Hairline only"],
  ["--brand", "text-brand", "Live and data emphasis"],
] as const

/* Display values only — hex strings render as caption text, never as styles.
   Every swatch below resolves through var(<token>) inside its scoped panel. */
const DARK_LADDER = [
  ["--background", "Background", "#101012"],
  ["--card", "Card", "#17171a"],
  ["--popover", "Popover", "#1a1a1e"],
  ["--muted", "Muted", "#212126"],
  ["--accent", "Accent", "#26262c"],
  ["--border", "Border", "oklch(1 0 0 / 12%)"],
  ["--foreground", "Foreground", "#f4f4f5"],
] as const

const LIGHT_LADDER = [
  ["--background", "Background", "#fafaf8"],
  ["--card", "Card", "#ffffff"],
  ["--popover", "Popover", "#ffffff"],
  ["--muted", "Muted", "#f1f1ee"],
  ["--accent", "Accent", "#eaeae5"],
  ["--border", "Border", "oklch(0 0 0 / 14%)"],
  ["--foreground", "Foreground", "#0a0a0c"],
] as const

const CUSTOM_STEPS = [
  "Declare the token in :root with a dark primitive, then override it in .light with a light one.",
  "Register it in the @theme inline bridge as --color-<name>, so Tailwind generates the utilities.",
  "Use bg-<name> and text-<name>-foreground in components — never the primitive underneath.",
] as const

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
  description?: string
  children: ReactNode
}) {
  return (
    <section>
      <div className="flex items-baseline gap-4">
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{index}</span>
        <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
        <span aria-hidden className="hidden h-px flex-1 bg-border/40 sm:block" />
      </div>
      {description ? (
        <p className="mt-3 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
          {description}
        </p>
      ) : null}
      <div className="mt-8">{children}</div>
    </section>
  )
}

/* A real miniature: a pressable token surface forced into its own theme, so
   every token inside resolves against that theme instead of the page. Dark is
   forced with [data-stage-theme="dark"] (even on a light page); light carries
   both the .light class and [data-stage-theme="light"]. The active miniature
   carries a brand ring and aria-pressed; clicking either one calls setTheme. */
function ThemeMiniature({
  mode,
  active,
  onSelect,
}: {
  mode: "dark" | "light"
  active: boolean
  onSelect: (mode: "dark" | "light") => void
}) {
  const label = mode === "dark" ? "Dark" : "Light"
  const backgroundHex = mode === "dark" ? "#101012" : "#fafaf8"
  const ladderTokens = [
    "--background",
    "--card",
    "--popover",
    "--muted",
    "--accent",
    "--foreground",
  ] as const

  return (
    <button
      type="button"
      onClick={() => onSelect(mode)}
      aria-pressed={active}
      aria-label={`Use ${label} theme (background ${backgroundHex})`}
      data-stage-theme={mode}
      className={cn(
        "block w-full rounded-xl border border-border p-4 text-left outline-none transition-[transform,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
        mode === "light" && "light",
        active ? "ring-2 ring-brand" : "hover:ring-1 hover:ring-ring/40",
      )}
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div aria-hidden className="grid gap-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm leading-none font-normal">Aa</span>
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: "var(--brand)" }}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {ladderTokens.map((token) => (
            <span
              key={token}
              className="flex h-10 items-center rounded-lg px-2.5"
              style={{
                backgroundColor: `var(${token})`,
                boxShadow: "inset 0 0 0 1px var(--border)",
              }}
            >
              <span
                className="font-dotmatrix text-[0.65rem]"
                style={{
                  color:
                    token === "--foreground"
                      ? "var(--background)"
                      : "var(--foreground)",
                }}
              >
                {token}
              </span>
            </span>
          ))}
        </div>
        <span
          className="flex h-10 items-center gap-2 rounded-lg px-2.5"
          style={{ boxShadow: "inset 0 0 0 1px var(--border)" }}
        >
          <span
            className="h-px flex-1"
            style={{ backgroundColor: "var(--border)" }}
          />
          <span
            className="font-dotmatrix text-[0.65rem]"
            style={{ color: "var(--foreground)" }}
          >
            --border
          </span>
          <span
            className="h-px flex-1"
            style={{ backgroundColor: "var(--border)" }}
          />
        </span>
      </div>
    </button>
  )
}

export function Theming() {
  const { theme, setTheme } = useTheme()

  return (
    <article className="pb-24">
      <DocHeader
        eyebrow="Foundations"
        title="Theming"
        description="One provider and one set of semantic tokens. Dark is the default; light is the same names remapped."
        meta="dark :root · light .light / [data-theme=light] / [data-stage-theme=light] · one brand hue"
      />

      <div className="mt-20 flex flex-col gap-20 sm:mt-24 sm:gap-24">
        <DocSection
          index="01"
          title="Dark and light"
          description="Both miniatures below are real token surfaces. Nothing in a component knows which theme is active — only the token values change. Click a miniature to make it the page theme."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <figure>
              <ThemeMiniature mode="dark" active={theme === "dark"} onSelect={setTheme} />
              <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                <span className="text-sm font-normal text-foreground">Dark</span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  #101012
                </span>
              </figcaption>
              <p className="mt-1 text-sm leading-relaxed font-normal text-muted-foreground">
                Graphite surfaces, ghost text. The :root default block already carries these
                values; the miniature forces them with [data-stage-theme="dark"] so it stays
                dark even on a light page.
              </p>
              <ul
                data-stage-theme="dark"
                aria-label="Dark graphite ladder"
                className="mt-4 flex flex-wrap gap-x-4 gap-y-2 rounded-lg p-3"
                style={{
                  backgroundColor: "var(--background)",
                  color: "var(--foreground)",
                  boxShadow: "inset 0 0 0 1px var(--border)",
                }}
              >
                {DARK_LADDER.map(([token, label, value]) => (
                  <li key={token} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="size-4 rounded-sm"
                      style={{
                        backgroundColor: `var(${token})`,
                        boxShadow: "inset 0 0 0 1px var(--border)",
                      }}
                    />
                    <span className="text-sm font-normal text-foreground">{label}</span>
                    <span className="font-dotmatrix text-xs text-muted-foreground">{value}</span>
                  </li>
                ))}
              </ul>
            </figure>
            <figure>
              <ThemeMiniature mode="light" active={theme === "light"} onSelect={setTheme} />
              <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                <span className="text-sm font-normal text-foreground">Light</span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  #fafaf8
                </span>
              </figcaption>
              <p className="mt-1 text-sm leading-relaxed font-normal text-muted-foreground">
                Crisp paper-white surfaces — warm paper canvas, pure-white cards, a visible haze
                ladder and graphite hairlines strong enough to read at 1px. The same token names,
                remapped through .light / [data-stage-theme="light"]; the blue brand hue stays
                fixed.
              </p>
              <ul
                data-stage-theme="light"
                aria-label="Light paper ladder"
                className="light mt-4 flex flex-wrap gap-x-4 gap-y-2 rounded-lg p-3"
                style={{
                  backgroundColor: "var(--background)",
                  color: "var(--foreground)",
                  boxShadow: "inset 0 0 0 1px var(--border)",
                }}
              >
                {LIGHT_LADDER.map(([token, label, value]) => (
                  <li key={token} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="size-4 rounded-sm"
                      style={{
                        backgroundColor: `var(${token})`,
                        boxShadow: "inset 0 0 0 1px var(--border)",
                      }}
                    />
                    <span className="text-sm font-normal text-foreground">{label}</span>
                    <span className="font-dotmatrix text-xs text-muted-foreground">{value}</span>
                  </li>
                ))}
              </ul>
            </figure>
          </div>
        </DocSection>

        <DocSection
          index="02"
          title="The provider"
          description="ThemeProvider owns the class, the attribute and persistence. Place it once, above the app."
        >
          <div className="grid gap-6">
            <CodeBlock label="tsx" code={PROVIDER_SAMPLE} />
            <dl className="divide-y divide-border/40 border-t border-border/40">
              {BEHAVIOUR.map((item) => (
                <div
                  key={item.term}
                  className="grid gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8"
                >
                  <dt className="font-dotmatrix text-xs text-foreground sm:pt-0.5">{item.term}</dt>
                  <dd className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </DocSection>

        <DocSection
          index="03"
          title="The token contract"
          description="Components are written against semantic names only. A surface token names the fill; its -foreground partner names the content drawn on it."
        >
          <div className="grid gap-8">
            <ul className="divide-y divide-border/40 border-t border-border/40">
              {PAIRS.map(([token, utility, use]) => (
                <li key={token} className="grid gap-1 py-3.5 sm:grid-cols-[13rem_13rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                  <code className="font-dotmatrix text-xs text-foreground">{token}</code>
                  <code className="font-dotmatrix text-xs text-muted-foreground">{utility}</code>
                  <span className="text-sm leading-relaxed text-muted-foreground">{use}</span>
                </li>
              ))}
            </ul>
            <p className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
              Primitives (<code className="font-dotmatrix text-xs text-foreground">--s02-*</code>)
              sit underneath and never reach a component. The brand hue is the single exception to
              the monochrome rule, and it is reserved for live, agentic and data emphasis — never a
              button fill or a large surface.
            </p>
          </div>
        </DocSection>

        <DocSection
          index="04"
          title="Color studio"
          description="ColorSnap, flattened into the token system: pick any colour and it snaps to the nearest semantic token, with a live preview and copy-ready values. Swatches resolve against the active theme — dark by default."
        >
          <ColorStudio />
        </DocSection>

        <DocSection
          index="05"
          title="Adding a custom token"
          description="Three steps, in this order. Skip the bridge and the token exists but no utility is generated."
        >
          <ol className="grid gap-4">
            {CUSTOM_STEPS.map((step, i) => (
              <li key={step} className="grid gap-3 sm:grid-cols-[2rem_minmax(0,1fr)] sm:gap-6">
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums sm:pt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground">{step}</p>
              </li>
            ))}
          </ol>
        </DocSection>

        <section className="border-t border-border/40 pt-8">
          <button
            type="button"
            onClick={() => navigate("tokens")}
            className="group flex items-baseline gap-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="text-sm font-normal text-foreground underline decoration-border/60 underline-offset-4 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:decoration-foreground">
              Every token, grouped by layer
            </span>
            <ArrowRight
              weight="light"
              aria-hidden
              className="size-4 translate-y-0.5 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:translate-x-1"
            />
          </button>
        </section>
      </div>
    </article>
  )
}
