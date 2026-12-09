import { useEffect, useState } from "react"

import { Button } from "@kumi/ui/button"
import { HeroBlock, type HeroBlockAlign } from "@kumi/ui/hero-block"
import { useDemoValues } from "@kumi/ui/playground"

export function HeroBlockExample() {
  const v = useDemoValues<{ align: HeroBlockAlign; accent: boolean }>("hero-block")
  const [align, setAlign] = useState<HeroBlockAlign>(v.align)
  const [emphasizeAccent, setEmphasizeAccent] = useState(v.accent)
  const [lastAction, setLastAction] = useState<string | null>(null)

  useEffect(() => {
    setAlign(v.align)
  }, [v.align])

  useEffect(() => {
    setEmphasizeAccent(v.accent)
  }, [v.accent])

  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Hero block controls">
        <Button
          type="button"
          size="sm"
          variant={align === "left" ? "default" : "secondary"}
          aria-pressed={align === "left"}
          onClick={() => setAlign("left")}
        >
          Align left
        </Button>
        <Button
          type="button"
          size="sm"
          variant={align === "center" ? "default" : "secondary"}
          aria-pressed={align === "center"}
          onClick={() => setAlign("center")}
        >
          Align center
        </Button>
        <Button
          type="button"
          size="sm"
          variant={emphasizeAccent ? "default" : "secondary"}
          aria-pressed={emphasizeAccent}
          onClick={() => setEmphasizeAccent((value) => !value)}
        >
          Accent word
        </Button>
      </div>

      <HeroBlock
        align={align}
        emphasizeAccent={emphasizeAccent}
        eyebrow="Generative · Landing hero"
        heading="Interfaces engineered for autonomous systems."
        accentWord="autonomous"
        description="A flat matte hero block composed from Button and Badge — eyebrow, one emphasized headline word, subcopy, dual CTAs, and a mono meta line. No gradients, no aurora."
        primaryAction={{
          label: "Get started",
          onClick: () => setLastAction("Primary CTA activated — wire onClick to your route."),
        }}
        secondaryAction={{
          label: "Read the docs",
          href: "#hero-block-docs",
          onClick: () => setLastAction("Secondary CTA activated — anchor rendered via Button."),
        }}
        meta="MIT open source · Base UI primitives · Matte tokens only"
      />

      {lastAction ? (
        <p role="status" className="font-dotmatrix text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
          {lastAction}
        </p>
      ) : null}
    </div>
  )
}

export function HeroBlockMinimalExample() {
  return (
    <HeroBlock
      align="left"
      heading="One heading, nothing else."
      accentWord="nothing"
      description={null}
      primaryAction={null}
      secondaryAction={null}
    />
  )
}

export default HeroBlockExample
