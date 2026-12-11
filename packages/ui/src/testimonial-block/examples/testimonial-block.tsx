import * as React from "react"

import { TestimonialBlock } from "@kumi/ui/testimonial-block"
import type { Testimonial } from "@kumi/ui/testimonial-block"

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

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function TestimonialBlockExample() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(
    () => setIndex((current) => (current + 1) % TESTIMONIALS.length),
  )
  const highlighted = TESTIMONIALS[index % TESTIMONIALS.length]

  return (
    <div {...loop.loopProps} className="flex w-full flex-col">
      <TestimonialBlock
        eyebrow="Customer stories"
        title="Teams that run calmer"
        description="Static quotes, star ratings, and the people behind them — no carousel, no marquee."
        testimonials={TESTIMONIALS}
        highlightedId={highlighted?.id}
      />
    </div>
  )
}
