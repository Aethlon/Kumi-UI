import * as React from "react"

import { HeroBlock, type HeroBlockAlign } from "@kumi/ui/hero-block"
import { useDemoValues } from "@kumi/ui/playground"

const SCENES: { align: HeroBlockAlign; accent: boolean }[] = [
  { align: "center", accent: true },
  { align: "left", accent: true },
  { align: "left", accent: false },
  { align: "center", accent: false },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function HeroBlockExample() {
  const v = useDemoValues<{ align: HeroBlockAlign; accent: boolean }>("hero-block")
  const [align, setAlign] = React.useState<HeroBlockAlign>(v.align)
  const [emphasizeAccent, setEmphasizeAccent] = React.useState(v.accent)
  const [lastAction, setLastAction] = React.useState<string | null>(null)
  const [, setScene] = React.useState(0)
  const sceneRef = React.useRef(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    setAlign(v.align)
  }, [v.align])

  React.useEffect(() => {
    setEmphasizeAccent(v.accent)
  }, [v.accent])

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      const next = (sceneRef.current + 1) % SCENES.length
      sceneRef.current = next
      setScene(next)
      const sceneNext = SCENES[next]
      if (sceneNext) {
        setAlign(sceneNext.align)
        setEmphasizeAccent(sceneNext.accent)
      }
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full max-w-3xl flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <HeroBlock
        align={align}
        emphasizeAccent={emphasizeAccent}
        eyebrow="Generative — Landing hero"
        heading="Interfaces engineered for autonomous systems."
        accentWord="autonomous"
        description="A flat matte hero block composed from Button and Badge — eyebrow, one emphasized headline word, subcopy, dual CTAs, and a mono meta line. No gradients, no aurora."
        primaryAction={{
          label: "Get started",
          onClick: () => {
            setStopped(true)
            setLastAction("Primary CTA activated — wire onClick to your route.")
          },
        }}
        secondaryAction={{
          label: "Read the docs",
          href: "#hero-block-docs",
          onClick: () => {
            setStopped(true)
            setLastAction("Secondary CTA activated — anchor rendered via Button.")
          },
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
