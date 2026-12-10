import * as React from "react"

import { AppFooter } from "@kumi/ui/app-footer"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

const columns = [
  { title: "Product", links: ["Runs", "Agents", "Tokens", "Pricing"] },
  { title: "Resources", links: ["Docs", "Changelog", "Status", "Support"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security"] },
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
    handOver,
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

export default function AppFooterExample() {
  const [surface, setSurface] = React.useState<"default" | "muted">("default")
  const [showStatus, setShowStatus] = React.useState(true)
  const loop = useLivingLoop(() => setShowStatus((value) => !value))

  return (
    <div {...loop.loopProps} className="grid w-full gap-3">
      <div className="flex flex-wrap items-center gap-2 px-1">
        <Button size="sm" variant={surface === "default" ? "default" : "outline"} aria-pressed={surface === "default"} onClick={() => setSurface("default")}>
          Default
        </Button>
        <Button size="sm" variant={surface === "muted" ? "default" : "outline"} aria-pressed={surface === "muted"} onClick={() => setSurface("muted")}>
          Muted
        </Button>
        <Button size="sm" variant="ghost" aria-pressed={showStatus} onClick={() => setShowStatus((value) => !value)}>
          Status: {showStatus ? "on" : "off"}
        </Button>
      </div>
      <AppFooter
        surface={surface}
        brand="Kumi"
        description="Obsidian matte surfaces for agentic software."
        status={
          showStatus ? (
            <>
              <Badge variant="outline" className="gap-1.5">
                <span aria-hidden className="size-1.5 rounded-full bg-rx-emerald" />
                All systems nominal
              </Badge>
              <span className="font-dotmatrix text-xs text-muted-foreground">EU-WEST-1</span>
            </>
          ) : undefined
        }
        copyright="Copyright 2026 Aethlon - MIT License"
        version="v0.1.0"
      >
        {columns.map((column) => (
          <div key={column.title} className="flex flex-col gap-2">
            <h3 className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">{column.title}</h3>
            {column.links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(event) => event.preventDefault()}
                className="w-fit text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:text-foreground motion-reduce:transition-none"
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </AppFooter>
    </div>
  )
}
