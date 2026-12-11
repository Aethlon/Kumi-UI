import { useState, type KeyboardEvent } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRightIcon as ArrowRight, ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"

import { ApprovalGates } from "@kumi/ui/approval-gates"
import { CitedAnswer } from "@kumi/ui/cited-answer"
import { LatencyRange } from "@kumi/ui/latency-range"
import { LatticeLoader } from "@kumi/ui/lattice-loader"
import { NodeCanvas } from "@kumi/ui/node-canvas"
import { Button } from "@kumi/ui/button"
import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

import { DEMOS, demosByCategory } from "../../demos"
import { navigate } from "../../route"
import {
  HERO_APPROVAL_GATES,
  HERO_CITED_SOURCES,
  HERO_CITED_TEXT,
  HERO_LATENCY_BUCKETS,
  HERO_WORKFLOW_EDGES,
  HERO_WORKFLOW_NODES,
} from "./landingData"
import { CopyCommand, LANDING_CONTAINER } from "./shared"

const STAGE_DOTS = {
  backgroundImage:
    "radial-gradient(color-mix(in srgb, var(--foreground) 12%, transparent) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
} as const

const STAGE_VIEWS = [
  {
    id: "canvas",
    label: "01 · Canvas",
    caption: "Drag nodes, wire ports, run the wave",
    slug: "components/node-canvas",
  },
  {
    id: "citations",
    label: "02 · Cited answer",
    caption: "Hover a source to focus its exact claim",
    slug: "components/cited-answer",
  },
  {
    id: "approvals",
    label: "03 · Approvals",
    caption: "Operator gates with live argument edits",
    slug: "components/approval-gates",
  },
  {
    id: "telemetry",
    label: "04 · Latency",
    caption: "p50–p95 ranges against an SLA line",
    slug: "components/latency-range",
  },
] as const

type StageView = (typeof STAGE_VIEWS)[number]["id"]

const componentCount = DEMOS.length.toLocaleString("en-US")
const familyCount = demosByCategory().length

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  const [stageView, setStageView] = useState<StageView>("canvas")

  const currentStage = STAGE_VIEWS.find((view) => view.id === stageView) ?? STAGE_VIEWS[0]

  function onStageKeys(event: KeyboardEvent<HTMLDivElement>) {
    const index = STAGE_VIEWS.findIndex((view) => view.id === stageView)
    let nextIndex: number
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % STAGE_VIEWS.length
        break
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + STAGE_VIEWS.length) % STAGE_VIEWS.length
        break
      case "Home":
        nextIndex = 0
        break
      case "End":
        nextIndex = STAGE_VIEWS.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    const next = STAGE_VIEWS[nextIndex]
    setStageView(next.id)
    document.getElementById(`stage-tab-${next.id}`)?.focus()
  }

  return (
    <section aria-label="Hero" className="border-b border-border/30 bg-background">
      <div className={cn(LANDING_CONTAINER, "pt-14 pb-16 lg:pt-20 lg:pb-20")}>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={easeSmooth}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
            <LatticeLoader grid={3} size="sm" pattern="diagonal" tone="sky" />
            <span>Kumi · React component library</span>
          </div>

          <h1 className="mt-6 text-5xl leading-[0.98] font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-7xl">
            The interface layer for{" "}
            <span className="font-emphasis text-foreground">agentic software</span>.
          </h1>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
            {componentCount} matte, obsidian components for agent consoles, node canvases,
            approval gates and telemetry readouts. Semantic tokens, eased motion and
            keyboard-first primitives throughout.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={() => navigate("components")} className="min-h-11 gap-2 px-5">
              Browse components
              <ArrowRight size={15} weight="light" aria-hidden />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate("installation")}
              className="min-h-11 gap-2 px-5"
            >
              Quickstart
              <ArrowUpRight size={15} weight="light" aria-hidden />
            </Button>
          </div>

          <div className="mt-5 max-w-md">
            <CopyCommand command="npm install @aethlon/kumi-ui" label="Install Kumi from npm" />
          </div>

          <p className="mt-6 font-dotmatrix text-xs tracking-wider text-muted-foreground tabular-nums uppercase">
            {componentCount} components · {familyCount} families · MIT · now on npm
          </p>
        </motion.div>

        {/* Live interactive instrument stage */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...easeSmooth, delay: 0.08 }}
          className="mt-12 overflow-hidden rounded-2xl border border-border/35 bg-card"
        >
          <div className="flex flex-col gap-3 border-b border-border/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div
              role="tablist"
              aria-label="Live component stage"
              onKeyDown={onStageKeys}
              className="flex flex-wrap gap-1.5"
            >
              {STAGE_VIEWS.map((tab) => {
                const active = stageView === tab.id
                return (
                  <button
                    key={tab.id}
                    id={`stage-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`stage-panel-${tab.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setStageView(tab.id)}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-md px-3 font-dotmatrix text-xs tracking-wider uppercase transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none sm:min-h-9",
                      active
                        ? "bg-foreground text-background"
                        : "bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <a
              href={`/${currentStage.slug}`}
              onClick={(event) => {
                event.preventDefault()
                navigate(currentStage.slug)
              }}
              className="inline-flex min-h-11 items-center gap-1.5 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-9"
            >
              <span>{currentStage.caption}</span>
              <ArrowUpRight size={12} weight="light" aria-hidden />
            </a>
          </div>

          <div className="relative bg-background p-4 sm:p-6">
            <div aria-hidden className="pointer-events-none absolute inset-0" style={STAGE_DOTS} />
            <div
              key={stageView}
              id={`stage-panel-${stageView}`}
              role="tabpanel"
              aria-labelledby={`stage-tab-${stageView}`}
              className="s02-list-in relative"
            >
              {stageView === "canvas" ? (
                <NodeCanvas
                  title="Live triage graph"
                  subtitle="Drag nodes or click Execute to watch topological wave playback"
                  defaultNodes={HERO_WORKFLOW_NODES}
                  defaultEdges={HERO_WORKFLOW_EDGES}
                  showInspector={false}
                  height={360}
                  className="max-w-none shadow-none [&_*]:shadow-none"
                />
              ) : stageView === "citations" ? (
                <div className="grid items-center gap-8 py-2 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <CitedAnswer
                      text={HERO_CITED_TEXT}
                      sources={HERO_CITED_SOURCES}
                      className="max-w-none"
                    />
                  </div>
                  <div className="lg:col-span-4">
                    <p className="text-sm font-normal text-foreground">Lattice loaders</p>
                    <p className="mt-1.5 text-xs leading-relaxed font-normal text-muted-foreground">
                      Programmable 3×3, 4×4 and 5×5 dot waves — diagonal, spiral, ripple
                      and snake patterns for calm loading states.
                    </p>
                    <div className="mt-5 flex items-start gap-8">
                      <div className="flex flex-col items-center gap-2">
                        <LatticeLoader grid={3} pattern="diagonal" tone="sky" />
                        <span className="font-dotmatrix text-xs text-muted-foreground">3×3</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <LatticeLoader grid={4} pattern="spiral" tone="emerald" />
                        <span className="font-dotmatrix text-xs text-muted-foreground">4×4</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <LatticeLoader grid={5} pattern="ripple" tone="spectrum" />
                        <span className="font-dotmatrix text-xs text-muted-foreground">5×5</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : stageView === "approvals" ? (
                <div className="flex justify-center py-4">
                  <ApprovalGates title="Operator gates" gates={HERO_APPROVAL_GATES} className="max-w-xl" />
                </div>
              ) : (
                <div className="flex justify-center py-6">
                  <LatencyRange
                    title="Edge ingress latency"
                    buckets={HERO_LATENCY_BUCKETS}
                    targetP95={800}
                    className="max-w-2xl"
                  />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
