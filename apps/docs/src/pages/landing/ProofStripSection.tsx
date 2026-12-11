import { CodeIcon as Code, KeyboardIcon as Keyboard, PaletteIcon as Palette } from "@kumi/icons"

import { cn } from "@kumi/utils"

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

export function ProofStripSection() {
  return (
    <section aria-label="Install from the registry" className={LANDING_SECTION}>
      <div className={cn(LANDING_CONTAINER, LANDING_PAD)}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-5">
            <h2 className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
              Copy it into your app
            </h2>
            <div className="mt-4">
              <CopyCommand command={REGISTRY_COMMAND} label="Registry install command" />
            </div>
            <p className="mt-3 max-w-[46ch] text-sm leading-relaxed font-normal text-muted-foreground">
              Every component ships through the same registry as this one — swap the slug
              and the command stays identical.
            </p>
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
      </div>
    </section>
  )
}
