import * as React from "react"
import { cn } from "@kumi/utils"

import { SectionBlock } from "@kumi/ui/section-block"

type Align = "start" | "center"
type Surface = "default" | "muted" | "accent"

const toggleClassName = (active: boolean) =>
  cn(
    "inline-flex min-h-8 items-center rounded-md border border-border/35 px-3 text-sm font-normal transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
    active
      ? "bg-accent text-accent-foreground"
      : "bg-background text-muted-foreground hover:bg-accent/70 hover:text-foreground",
  )

export function SectionBlockExample() {
  const [align, setAlign] = React.useState<Align>("start")
  const [surface, setSurface] = React.useState<Surface>("default")

  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Section alignment">
        <span className="font-dotmatrix text-xs text-muted-foreground uppercase">Align</span>
        <button
          type="button"
          aria-pressed={align === "start"}
          onClick={() => setAlign("start")}
          className={toggleClassName(align === "start")}
        >
          Start
        </button>
        <button
          type="button"
          aria-pressed={align === "center"}
          onClick={() => setAlign("center")}
          className={toggleClassName(align === "center")}
        >
          Center
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Section surface">
        <span className="font-dotmatrix text-xs text-muted-foreground uppercase">Surface</span>
        <button
          type="button"
          aria-pressed={surface === "default"}
          onClick={() => setSurface("default")}
          className={toggleClassName(surface === "default")}
        >
          Default
        </button>
        <button
          type="button"
          aria-pressed={surface === "muted"}
          onClick={() => setSurface("muted")}
          className={toggleClassName(surface === "muted")}
        >
          Muted
        </button>
        <button
          type="button"
          aria-pressed={surface === "accent"}
          onClick={() => setSurface("accent")}
          className={toggleClassName(surface === "accent")}
        >
          Accent
        </button>
      </div>
      <SectionBlock
        id="section-block-example"
        eyebrow="Overview"
        sectionId="01"
        heading="A page section, composed"
        description="Eyebrow, heading, and description form the header; anything placed here becomes the section content."
        align={align}
        surface={surface}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {["Alpha", "Beta", "Gamma"].map((label) => (
            <div
              key={label}
              className="rounded-lg border border-border/35 bg-card px-4 py-3 text-sm font-normal text-foreground"
            >
              {label} content block
            </div>
          ))}
        </div>
      </SectionBlock>
    </div>
  )
}

export default SectionBlockExample
