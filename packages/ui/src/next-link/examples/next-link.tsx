import * as React from "react"

import { NextLink } from "@kumi/ui/next-link"

const ARTICLES = [
  {
    href: "#/telemetry",
    meta: "NEXT - ARTICLE 02",
    description: "Streaming values from active relay channels.",
    label: "Telemetry deep dive",
  },
  {
    href: "#/sessions",
    meta: "NEXT - ARTICLE 03",
    description: "Sessions, replay and windowed history.",
    label: "Sessions and replay",
  },
  {
    href: "#/usage",
    meta: "NEXT - ARTICLE 04",
    description: "Tokens and spend by workspace.",
    label: "Usage and limits",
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
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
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

export default function NextLinkExample() {
  const [index, setIndex] = React.useState(0)
  const article = ARTICLES[index]
  const loop = useLivingLoop(() => {
    setIndex((value) => (value + 1) % ARTICLES.length)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <div key={article.label} className="s02-reveal" style={{ animationDuration: "250ms" }}>
        <NextLink href={article.href} meta={article.meta} description={article.description}>
          {article.label}
        </NextLink>
      </div>
      <NextLink variant="quiet" href="#/sessions" meta="NEXT - ARTICLE 03">
        Sessions and replay
      </NextLink>
    </div>
  )
}

export { NextLinkExample }
