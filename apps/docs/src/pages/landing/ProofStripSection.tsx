import { CodeIcon as Code, KeyboardIcon as Keyboard, PaletteIcon as Palette } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { DEMOS, demosByCategory } from "../../demos"
import { REGISTRY_COMMAND } from "./landingData"
import {
  CopyCommand,
  LANDING_CONTAINER,
  LANDING_PAD,
  LANDING_SECTION,
  Reveal,
} from "./shared"

const PROOF_POINTS = [
  {
    Icon: Code,
    title: "You own the source",
    detail:
      "A registry add writes the component into your project as a plain file you can read, edit and diff.",
  },
  {
    Icon: Palette,
    title: "Tokens, not raw values",
    detail:
      "Semantic tokens only. Retheme dark to light without touching a line of component code.",
  },
  {
    Icon: Keyboard,
    title: "Keyboard and motion included",
    detail:
      "Base UI semantics, visible focus rings, and eased tweens that collapse under reduced motion.",
  },
] as const

const PROOF_STATS = [
  { value: DEMOS.length.toLocaleString("en-US"), label: "Components" },
  { value: String(demosByCategory().length), label: "Families" },
  { value: "8", label: "Files per component" },
  { value: "0", label: "Raw values in components" },
] as const

export function ProofStripSection() {
  return (
    <section aria-label="Install from the registry" className={LANDING_SECTION}>
      <div className={cn(LANDING_CONTAINER, LANDING_PAD)}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="flex items-center gap-3 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
              <span aria-hidden className="h-px w-8 bg-border/35" />
              <span>Registry</span>
            </p>
            <h2 className="mt-5 font-sans text-4xl leading-[1.1] font-medium tracking-[-0.025em] text-pretty text-foreground sm:text-[2.75rem]">
              Copy it into your app.
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed font-normal text-pretty text-muted-foreground sm:text-lg">
              Every component ships through the same registry as this one — swap the slug
              and the command stays identical.
            </p>
            <div className="mt-6">
              <CopyCommand command={REGISTRY_COMMAND} label="Registry install command" />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={80}>
            <ul className="grid gap-8 sm:grid-cols-3 sm:gap-6">
              {PROOF_POINTS.map((point) => {
                const Icon = point.Icon
                return (
                  <li key={point.title} className="border-t border-border/35 pt-4">
                    <Icon size={18} weight="light" className="text-muted-foreground" aria-hidden />
                    <h3 className="mt-3 text-base font-normal text-foreground">{point.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed font-normal text-muted-foreground">
                      {point.detail}
                    </p>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delayMs={120}>
          <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border/30 pt-8 lg:grid-cols-4">
            {PROOF_STATS.map((stat) => (
              <li key={stat.label}>
                <p className="font-sans text-3xl font-medium tracking-[-0.02em] text-foreground tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
