import * as React from "react"

import { TestimonialBlock } from "@kumi/ui/testimonial-block"
import type { Testimonial } from "@kumi/ui/testimonial-block"
import { cn } from "@kumi/utils"

function svgDataUri(markup: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(markup)}`
}

const MAYA_AVATAR = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#1d1d22"/><circle cx="32" cy="25" r="12" fill="#f4f4f5"/><circle cx="32" cy="54" r="17" fill="#f4f4f5"/></svg>`,
)

const TESTIMONIALS: Testimonial[] = [
  {
    id: "maya",
    quote:
      "We replaced four status meetings with one shared board. The team finally sees the same run, in the same order, at the same time.",
    name: "Maya Chen",
    role: "Product Lead, Northwind",
    rating: 5,
    avatarSrc: MAYA_AVATAR,
    tag: "Verified",
  },
  {
    id: "jonas",
    quote:
      "Onboarding dropped from days to an afternoon. The first real run finishes before anyone has to ask where things stand.",
    name: "Jonas Weber",
    role: "Engineering Manager, Helix",
    rating: 5,
  },
  {
    id: "priya",
    quote:
      "The telemetry is calm rather than noisy. When a run needs attention, it says so plainly — and nothing else shouts.",
    name: "Priya Nair",
    role: "Platform Engineer, Orbit",
    rating: 4,
    tag: "Verified",
  },
]

type Layout = "grid" | "list"

function toggleClassName() {
  return cn(
    "rounded-lg border border-border/35 bg-card px-2.5 py-1 text-xs font-normal text-muted-foreground transition-[background-color,color,border-color] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-brand/60 aria-pressed:bg-muted aria-pressed:text-foreground",
  )
}

export default function TestimonialBlockExample() {
  const [layout, setLayout] = React.useState<Layout>("grid")
  const [highlightedId, setHighlightedId] = React.useState<string | undefined>("maya")

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="flex items-center gap-2">
          <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            Layout
          </span>
          <button
            type="button"
            aria-pressed={layout === "grid"}
            onClick={() => setLayout("grid")}
            className={toggleClassName()}
          >
            Grid
          </button>
          <button
            type="button"
            aria-pressed={layout === "list"}
            onClick={() => setLayout("list")}
            className={toggleClassName()}
          >
            List
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            Featured
          </span>
          {TESTIMONIALS.map((testimonial) => {
            const firstName = testimonial.name.split(" ")[0]
            const active = highlightedId === testimonial.id
            return (
              <button
                key={testimonial.id}
                type="button"
                aria-pressed={active}
                onClick={() => setHighlightedId(active ? undefined : testimonial.id)}
                className={toggleClassName()}
              >
                {firstName}
              </button>
            )
          })}
        </div>
      </div>

      <TestimonialBlock
        eyebrow="Customer stories"
        title="Teams that run calmer"
        description="Static quotes, star ratings, and the people behind them — no carousel, no marquee."
        testimonials={TESTIMONIALS}
        layout={layout}
        highlightedId={highlightedId}
      />
    </div>
  )
}
