import * as React from "react"

import { Layout } from "@kumi/ui/layout"

type Arrangement = "stacked" | "sidebar" | "sidebar-right"

const ARRANGEMENTS: Arrangement[] = ["sidebar", "sidebar-right", "stacked"]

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

export default function LayoutExample() {
  const [arrangementIndex, setArrangementIndex] = React.useState(0)
  const loop = useLivingLoop(() =>
    setArrangementIndex((index) => (index + 1) % ARRANGEMENTS.length),
  )
  const arrangement = ARRANGEMENTS[arrangementIndex]

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3" {...loop}>
      <Layout
        arrangement={arrangement}
        variant="bordered"
        header={
          <>
            <span className="text-sm font-normal text-foreground">Workspace</span>
            <span className="ml-auto font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
              #A013F
            </span>
          </>
        }
        sidebar={
          <nav aria-label="Workspace" className="flex flex-col gap-2 text-sm font-normal">
            <span className="text-foreground">Overview</span>
            <span className="text-muted-foreground">Runs</span>
            <span className="text-muted-foreground">Settings</span>
          </nav>
        }
        aside={
          <p className="text-sm font-normal text-muted-foreground">
            Aside slot - detail that belongs beside the main column.
          </p>
        }
        footer={
          <span className="font-dotmatrix text-xs tracking-wider uppercase">
            Footer - region slots stay put while main scrolls
          </span>
        }
      >
        <div className="flex flex-col gap-2">
          <p className="text-sm font-normal text-foreground">Main column</p>
          <p className="text-sm font-normal text-muted-foreground">
            Header, sidebar, aside and footer are named slots. On narrow screens the
            side regions stack above the main column.
          </p>
        </div>
      </Layout>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Arrangement {arrangement} - sidebar on
      </p>
    </div>
  )
}
