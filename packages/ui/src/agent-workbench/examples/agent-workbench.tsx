import * as React from "react"

import { AgentWorkbench, type WorkbenchStep } from "@kumi/ui/agent-workbench"

const STEPS: WorkbenchStep[] = ["tools", "output", "files"]
const INTERVAL = 2600

/* Living example: the active column cycles on its own. Hover/focus pauses,
   clicking a column hands over for good, reduced motion stays on the first
   frame. */
function useLivingCycle(length: number, interval = INTERVAL) {
  const [phase, setPhase] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || held || reduced) return undefined
    const id = window.setInterval(() => setPhase((value) => (value + 1) % length), interval)
    return () => window.clearInterval(id)
  }, [paused, held, reduced, length, interval])

  const rootProps: React.HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number> = {
    "data-living-example": "",
    "data-phase": phase,
    "data-loop": held ? "held" : reduced ? "reduced" : paused ? "paused" : "playing",
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDown: () => setHeld(true),
    onKeyDown: (event) => {
      if (["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
        setHeld(true)
      }
    },
  }

  return { phase, held, rootProps }
}

export default function AgentWorkbenchDemo() {
  const { phase, held, rootProps } = useLivingCycle(STEPS.length)
  const [chosen, setChosen] = React.useState<WorkbenchStep | null>(null)
  const step = chosen ?? STEPS[phase]

  return (
    <div className="flex w-full flex-col gap-3" {...rootProps}>
      <AgentWorkbench
        requester={{ name: "Maya Chen", detail: "RUN #A013F / RELAY-0420" }}
        agent={{ name: "Coder", role: "Implementation" }}
        files={["checkout/retry.ts", "runbook-0420.md", "telemetry/export.csv"]}
        tools={[
          { name: "search_code", status: "done" },
          { name: "edit_file", status: "running" },
          { name: "run_tests", status: "idle" },
        ]}
        activeStep={step}
        onStepChange={(next) => {
          setChosen(next)
        }}
        output={{
          title: "Patch ready for review",
          body: "Caps retry backoff at 2s with jitter and stops the checkout retry storm behind RELAY-0420.",
          meta: "2 FILES / RUN #A013F",
        }}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Active column: {step}
        {held ? " - handed over" : ""}
      </p>
    </div>
  )
}
