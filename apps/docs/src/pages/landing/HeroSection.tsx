import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, ArrowUpRight, Copy, GithubLogo } from "@phosphor-icons/react"

import { ApprovalGates } from "@kumi/ui/approval-gates"
import { CitedAnswer } from "@kumi/ui/cited-answer"
import { LatencyRange } from "@kumi/ui/latency-range"
import { LatticeLoader } from "@kumi/ui/lattice-loader"
import { NodeCanvas } from "@kumi/ui/node-canvas"
import { Button } from "@kumi/ui/button"
import { easeSmooth } from "@kumi/ui/motion"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { DEMOS } from "../../demos"
import { navigate } from "../../route"
import {
  GITHUB_REPO_URL,
  HERO_APPROVAL_GATES,
  HERO_CITED_SOURCES,
  HERO_CITED_TEXT,
  HERO_LATENCY_BUCKETS,
  HERO_WORKFLOW_EDGES,
  HERO_WORKFLOW_NODES,
} from "./landingData"

const STAGE_DOTS = {
  backgroundImage:
    "radial-gradient(color-mix(in srgb, var(--foreground) 12%, transparent) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
} as const

const STAGE_VIEWS = [
  {
    id: "canvas",
    label: "01 · Node canvas",
    caption: "Pan, drag nodes, wire ports, and simulate waves",
    slug: "components/node-canvas",
  },
  {
    id: "citations",
    label: "02 · Cited answer & Lattice",
    caption: "Hover sources to focus exact claims alongside 3×3–5×5 lattice loaders",
    slug: "components/cited-answer",
  },
  {
    id: "approvals",
    label: "03 · Approval gates",
    caption: "Stacked operator decisions with live argument edits",
    slug: "components/approval-gates",
  },
  {
    id: "telemetry",
    label: "04 · Latency range",
    caption: "Scrubbable p50–p95 whiskers against SLA threshold",
    slug: "components/latency-range",
  },
] as const

type StageView = (typeof STAGE_VIEWS)[number]["id"]

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  const [stageView, setStageView] = useState<StageView>("canvas")
  const [copiedCli, setCopiedCli] = useState(false)

  const currentStage = STAGE_VIEWS.find((s) => s.id === stageView) ?? STAGE_VIEWS[0]

  function copyInstall() {
    navigator.clipboard?.writeText("npm i @kumi/ui").catch(() => {})
    setCopiedCli(true)
    window.setTimeout(() => setCopiedCli(false), 1600)
  }

  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden border-b border-border/30 bg-background"
    >
      {/* Subtle architectural micro-grid behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--foreground) 12%, transparent) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to bottom, black 35%, transparent 96%)",
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-5 pt-16 pb-20 sm:px-8 lg:px-12 lg:pt-24 lg:pb-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={easeSmooth}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border/35 bg-card px-3 py-1.5">
            <LatticeLoader grid={3} size="sm" pattern="diagonal" tone="sky" />
            <span className="font-dotmatrix text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
              KUMI SYSTEM · {DEMOS.length} PRIMITIVES · MIT OPEN SOURCE
            </span>
          </div>

          <h1 className="mt-7 text-4xl leading-[0.98] font-semibold tracking-tighter text-foreground sm:text-6xl lg:text-[4.35rem]">
            Interfaces engineered for{" "}
            <span className="font-emphasis font-semibold text-foreground/85">
              autonomous
            </span>{" "}
            systems.
          </h1>

          <p className="mt-6 max-w-[58ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
            A complete matte React component library built on Base UI — from
            pan-and-zoom node canvases and agent approval gates to latency
            waterfalls and pure monochrome typography.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              onClick={() => navigate("components")}
              className="min-h-11 gap-2 px-5"
            >
              Explore {DEMOS.length} components
              <ArrowRight size={15} weight="light" aria-hidden />
            </Button>

            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate("components/node-canvas")}
              className="min-h-11 gap-2 px-5"
            >
              Open Node Canvas
              <ArrowUpRight size={15} weight="light" aria-hidden />
            </Button>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border/35 bg-card px-4 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:border-border/65 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <GithubLogo size={16} weight="light" aria-hidden />
              GitHub
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                MIT
              </span>
              <ArrowUpRight size={13} weight="light" className="text-muted-foreground" aria-hidden />
            </a>

            <button
              type="button"
              onClick={copyInstall}
              aria-label="Copy install command: npm i @kumi/ui"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-lg border border-border/35 bg-card px-3.5 font-dotmatrix text-xs text-muted-foreground transition-colors hover:border-border/65 hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="text-foreground/60">$</span>
              <span className="text-foreground">npm i @kumi/ui</span>
              {copiedCli ? (
                <CheckIcon className="size-3.5 text-foreground" />
              ) : (
                <Copy size={13} weight="light" aria-hidden />
              )}
            </button>
          </div>
        </motion.div>

        {/* Live interactive instrument stage */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...easeSmooth, delay: 0.08 }}
          className="mt-14 overflow-hidden rounded-2xl border border-border/35 bg-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/30 px-4 py-3 sm:px-5">
            <div role="tablist" aria-label="Live component stage" className="flex flex-wrap gap-1.5">
              {STAGE_VIEWS.map((tab) => {
                const active = stageView === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStageView(tab.id)}
                    className={cn(
                      "min-h-8 rounded-md px-2.5 font-dotmatrix text-[0.65rem] uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      active
                        ? "bg-foreground text-background"
                        : "bg-muted/40 text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <a
              href={`/${currentStage.slug}`}
              onClick={(e) => {
                e.preventDefault()
                navigate(currentStage.slug)
              }}
              className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase transition-colors hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span>{currentStage.caption}</span>
              <ArrowUpRight size={12} weight="light" aria-hidden />
            </a>
          </div>

          <div className="relative bg-background/85 p-4 sm:p-6">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={STAGE_DOTS}
            />
            <div className="relative">
              {stageView === "canvas" ? (
                <NodeCanvas
                  title="Live triage graph"
                  subtitle="Drag nodes or click Execute to watch topological wave playback"
                  defaultNodes={HERO_WORKFLOW_NODES}
                  defaultEdges={HERO_WORKFLOW_EDGES}
                  showInspector={true}
                  height={360}
                  /* Flat stage: no stacked shadows in the landing hero. */
                  className="max-w-none shadow-none [&_*]:shadow-none"
                />
              ) : stageView === "citations" ? (
                <div className="grid items-center gap-6 py-2 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <CitedAnswer
                      text={HERO_CITED_TEXT}
                      sources={HERO_CITED_SOURCES}
                      className="max-w-none"
                    />
                  </div>
                  <div className="flex flex-col gap-3 rounded-xl border border-border/30 bg-card/85 p-4 lg:col-span-4">
                    <p className="text-micro">Lattice matrix</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Programmable 3×3, 4×4 &amp; 5×5 dot waves with diagonal, spiral, ripple &amp; snake modes.
                    </p>
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      <div className="flex flex-col items-center gap-2 rounded-lg border border-border/25 bg-background/70 py-3">
                        <LatticeLoader grid={3} pattern="diagonal" tone="sky" />
                        <span className="font-dotmatrix text-[0.6rem] text-muted-foreground">3×3</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 rounded-lg border border-border/25 bg-background/70 py-3">
                        <LatticeLoader grid={4} pattern="spiral" tone="emerald" />
                        <span className="font-dotmatrix text-[0.6rem] text-muted-foreground">4×4</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 rounded-lg border border-border/25 bg-background/70 py-3">
                        <LatticeLoader grid={5} pattern="ripple" tone="spectrum" />
                        <span className="font-dotmatrix text-[0.6rem] text-muted-foreground">5×5</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : stageView === "approvals" ? (
                <div className="flex justify-center py-4">
                  <ApprovalGates
                    title="Operator gates"
                    gates={HERO_APPROVAL_GATES}
                    className="max-w-xl"
                  />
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
