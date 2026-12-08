import type { ReactNode } from "react"

import { SegmentedControl } from "@/components/ui/segmented-control"
import { ACCENTS, useTheme, type Accent } from "@/lib/theme"
import { cn } from "@/lib/utils"

const SURFACE_TOKENS = [
  ["--background", "Background"],
  ["--card", "Card"],
  ["--popover", "Popover"],
  ["--muted", "Muted"],
  ["--accent", "Accent"],
  ["--secondary", "Secondary"],
  ["--primary", "Primary"],
] as const

const TEXT_TOKENS = [
  ["--foreground", "Foreground"],
  ["--muted-foreground", "Muted foreground"],
  ["--destructive", "Destructive"],
  ["--brand", "Brand"],
] as const

const STRUCTURE_TOKENS = [
  ["--border", "Border"],
  ["--input", "Input"],
  ["--ring", "Ring"],
] as const

const RX_TOKENS = [
  ["--rx-teal", "Teal"],
  ["--rx-sky", "Sky"],
  ["--rx-emerald", "Emerald"],
  ["--rx-lime", "Lime"],
  ["--rx-amber", "Amber"],
  ["--rx-orange", "Orange"],
  ["--rx-rose", "Rose"],
  ["--rx-cyan", "Cyan"],
] as const

const EASES = [
  {
    name: "Snappy",
    token: "--ease-snappy",
    curve: "cubic-bezier(0.25, 1, 0.5, 1)",
    duration: "250ms",
    use: "Micro-interactions",
  },
  {
    name: "Smooth",
    token: "--ease-smooth",
    curve: "cubic-bezier(0.22, 1, 0.36, 1)",
    duration: "550ms",
    use: "Entrances",
  },
  {
    name: "Spring",
    token: "--ease-spring",
    curve: "cubic-bezier(0.34, 1.4, 0.64, 1)",
    duration: "320ms",
    use: "Menus & popovers",
  },
  {
    name: "Exit",
    token: "--ease-exit",
    curve: "cubic-bezier(0.55, 0, 1, 0.45)",
    duration: "320ms",
    use: "Exits",
  },
] as const

function TokenSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl font-normal text-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
      <div className="mt-6">{children}</div>
    </section>
  )
}

function ColorSwatch({ token, label }: { token: string; label: string }) {
  return (
    <div className="grid min-w-0 gap-2">
      <span
        className="h-14 rounded-xl ring-1 ring-border/30"
        style={{ background: `var(${token})` }}
      />
      <div className="min-w-0">
        <p className="truncate text-xs font-normal text-foreground">{label}</p>
        <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground">
          {token}
        </p>
      </div>
    </div>
  )
}

function StructureSwatch({ token, label }: { token: string; label: string }) {
  return (
    <div className="grid min-w-0 gap-2">
      <span
        className="h-14 rounded-xl bg-card"
        style={{ boxShadow: `inset 0 0 0 1px var(${token})` }}
      />
      <div className="min-w-0">
        <p className="truncate text-xs font-normal text-foreground">{label}</p>
        <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground">
          {token}
        </p>
      </div>
    </div>
  )
}

export function Tokens() {
  const { theme, setTheme, accent, setAccent } = useTheme()

  return (
    <div className="pb-16">
      <p className="text-micro">Foundations</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Design tokens
      </h1>
      <p className="mt-4 max-w-2xl text-base font-normal text-muted-foreground">
        Three layers: primitives (<code className="font-dotmatrix text-sm">--s02-*</code>),
        the theme-aware semantic contract, and system tokens for shape,
        elevation and motion. Toggle the theme or accent to watch the semantic
        layer remap.
      </p>

      <TokenSection
        title="Theme & accent"
        description="Dark and light remap semantics only. Accent swaps the single live hue — everything else stays monochrome."
      >
        <div className="grid gap-5 rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center gap-4">
            <SegmentedControl
              size="sm"
              value={theme}
              onValueChange={(value) =>
                setTheme(value === "light" ? value : "dark")
              }
              options={[
                { value: "dark", label: "Dark" },
                { value: "light", label: "Light" },
              ]}
            />
            <div className="flex items-center gap-2" role="radiogroup" aria-label="Accent">
              {ACCENTS.map((option: Accent) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={accent === option}
                  aria-label={`${option} accent`}
                  onClick={() => setAccent(option)}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full outline-none transition-transform duration-200 ease-[var(--ease-snappy)] hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50",
                    accent === option && "ring-2 ring-ring ring-offset-2 ring-offset-card",
                  )}
                  style={{ background: `var(--s02-${option === "teal" ? "teal" : option === "azure" ? "azure" : option === "violet" ? "violet" : option === "rose" ? "rose-brand" : "amber-brand"})` }}
                />
              ))}
              <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
                {accent}
              </span>
            </div>
          </div>
          <p className="text-sm font-normal text-muted-foreground">
            <span className="text-brand">Live systems</span> stay the loudest
            thing on screen — whichever accent you pick.
          </p>
        </div>
      </TokenSection>

      <TokenSection
        title="Surfaces"
        description="The quiet end of the system. Cards lift off the page through brightness, never borders."
      >
        <div className="grid grid-cols-3 gap-5 sm:grid-cols-4 md:grid-cols-7">
          {SURFACE_TOKENS.map(([token, label]) => (
            <ColorSwatch key={token} token={token} label={label} />
          ))}
        </div>
      </TokenSection>

      <TokenSection
        title="Text & accent"
        description="One brand hue, reserved for live, agentic and data emphasis. Everything else is monochrome."
      >
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {TEXT_TOKENS.map(([token, label]) => (
            <ColorSwatch key={token} token={token} label={label} />
          ))}
        </div>
      </TokenSection>

      <TokenSection
        title="Structure"
        description="Hairlines only. A border must be doing semantic work."
      >
        <div className="grid grid-cols-3 gap-5 sm:max-w-md">
          {STRUCTURE_TOKENS.map(([token, label]) => (
            <StructureSwatch key={token} token={token} label={label} />
          ))}
        </div>
      </TokenSection>

      <TokenSection
        title="Reactive hues"
        description="One hue per reactive action family. Brand-adjacent, never decorative."
      >
        <div className="grid grid-cols-4 gap-5 sm:grid-cols-8">
          {RX_TOKENS.map(([token, label]) => (
            <ColorSwatch key={token} token={token} label={label} />
          ))}
        </div>
      </TokenSection>

      <TokenSection
        title="Aurora"
        description="The only gradient in the system. Backgrounds and hero accent words only."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="h-20 rounded-xl bg-[linear-gradient(100deg,var(--aurora-sky),var(--aurora-flamingo)_42%,var(--aurora-blush)_68%,var(--aurora-sage))]" />
          <div className="flex items-center rounded-xl bg-card px-6 shadow-[var(--shadow-card)]">
            <p className="text-2xl font-semibold tracking-tight">
              <span className="font-emphasis text-aurora">Agentic</span>{" "}
              gradients
            </p>
          </div>
        </div>
      </TokenSection>

      <TokenSection
        title="Elevation"
        description="Depth via shadow, never blur on a surface."
      >
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            ["Surface", "shadow-[var(--shadow-surface)]"],
            ["Card", "shadow-[var(--shadow-card)]"],
            ["Modal", "shadow-[var(--shadow-modal)]"],
          ].map(([label, shadow]) => (
            <div
              key={label}
              className={`flex h-24 items-center justify-center rounded-2xl bg-card font-dotmatrix text-xs text-muted-foreground ${shadow}`}
            >
              {label}
            </div>
          ))}
        </div>
      </TokenSection>

      <TokenSection
        title="Typography"
        description="One sans face for language (Inter), OpenMono for data — IDs, timestamps and counters always set in mono."
      >
        <div className="grid gap-5 rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
          <p className="text-5xl font-semibold tracking-tighter">
            Display · semibold
          </p>
          <p className="text-3xl font-semibold tracking-tight">
            Heading 1 · semibold
          </p>
          <p className="text-2xl font-semibold">Heading 2 · semibold</p>
          <p className="text-lg font-normal">Body lead · light</p>
          <p className="text-sm font-normal">Body · normal</p>
          <p className="text-micro">Micro · label</p>
          <p className="font-dotmatrix text-sm">
            00:04:12 · 128 online · 37.77° N
          </p>
          <p className="font-emphasis text-2xl">Italic emphasis</p>
        </div>
      </TokenSection>

      <TokenSection
        title="Motion"
        description="Eased tweens only. Hover a track to feel the curve."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EASES.map((ease) => (
            <div
              key={ease.token}
              className="group grid gap-3 rounded-2xl bg-card p-5 shadow-[var(--shadow-surface)]"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-normal text-foreground">
                  {ease.name}
                </p>
                <p className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                  {ease.duration}
                </p>
              </div>
              <div className="relative h-5 overflow-hidden rounded-full bg-muted">
                <span
                  className="absolute top-1/2 left-0 size-2.5 -translate-y-1/2 rounded-full bg-brand transition-[left] group-hover:left-[calc(100%-0.625rem)]"
                  style={{
                    transitionTimingFunction: `var(${ease.token})`,
                    transitionDuration: ease.duration,
                  }}
                />
              </div>
              <div>
                <p className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                  {ease.token}
                </p>
                <p className="mt-1 font-normal text-xs text-muted-foreground">
                  {ease.use}
                </p>
              </div>
            </div>
          ))}
        </div>
      </TokenSection>
    </div>
  )
}
