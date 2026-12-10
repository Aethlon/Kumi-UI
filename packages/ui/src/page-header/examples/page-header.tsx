import * as React from "react"

import { PageHeader } from "@kumi/ui/page-header"
import { Button } from "@kumi/ui/button"
import { ChevronRightIcon } from "@kumi/icons"

const TABS = ["Overview", "Live", "Done", "Failed"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function PageHeaderExample() {
  const [align, setAlign] = React.useState<"start" | "center">("start")
  const [surface, setSurface] = React.useState<"default" | "muted" | "borderless">("default")
  const [tab, setTab] = React.useState("Overview")
  const loop = useLivingLoop(() => {
    setTab((current) => TABS[(TABS.indexOf(current) + 1) % TABS.length])
  })

  return (
    <div {...loop} className="grid w-full gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant={align === "start" ? "default" : "outline"}
          aria-pressed={align === "start"}
          onClick={() => setAlign("start")}
          className="min-h-11 sm:min-h-7"
        >
          Start
        </Button>
        <Button
          size="sm"
          variant={align === "center" ? "default" : "outline"}
          aria-pressed={align === "center"}
          onClick={() => setAlign("center")}
          className="min-h-11 sm:min-h-7"
        >
          Center
        </Button>
        <Button
          size="sm"
          variant="ghost"
          aria-pressed={surface === "muted"}
          onClick={() => setSurface(surface === "muted" ? "default" : "muted")}
          className="min-h-11 sm:min-h-7"
        >
          Toggle muted surface
        </Button>
      </div>
      <PageHeader
        align={align}
        surface={surface}
        eyebrow="Workspace / Runs"
        title="Agent runs"
        description="Live runs, completed work, and anything that needs your attention."
        meta="LAST UPDATED 08:42 - 12 RUNNING"
        breadcrumbs={
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1 text-sm font-normal text-muted-foreground"
          >
            <a
              href="#runs"
              onClick={(event) => event.preventDefault()}
              className="rounded-sm underline-offset-4 transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-70"
            >
              Workspace
            </a>
            <ChevronRightIcon aria-hidden />
            <span aria-current="page" className="text-foreground">
              Runs
            </span>
          </nav>
        }
        actions={
          <>
            <Button variant="outline" size="sm" className="min-h-11 sm:min-h-7">
              Export
            </Button>
            <Button size="sm" className="min-h-11 sm:min-h-7">
              New run
            </Button>
          </>
        }
      >
        <nav aria-label="Run views" className="flex flex-wrap gap-1">
          {TABS.map((name) => (
            <Button
              key={name}
              size="sm"
              variant={tab === name ? "default" : "ghost"}
              aria-pressed={tab === name}
              onClick={() => setTab(name)}
              className="min-h-11 sm:min-h-7"
            >
              {name}
            </Button>
          ))}
        </nav>
      </PageHeader>
      <p className="px-4 font-dotmatrix text-xs text-muted-foreground">
        ACTIVE TAB: {tab.toUpperCase()}
      </p>
    </div>
  )
}
