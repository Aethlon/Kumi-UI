import { useState } from "react"
import {
  ArrowRightIcon as ArrowRight,
  ArrowUpRightIcon as ArrowUpRight,
  CheckIcon as Check,
  CopyIcon as Copy,
} from "@kumi/icons"

import { AgentCheckpoints } from "@kumi/ui/agent-checkpoints"
import { AgentPlan } from "@kumi/ui/agent-plan"
import { LatticeLoader } from "@kumi/ui/lattice-loader"
import { cn } from "@kumi/utils"

import { navigate } from "../../route"
import { DEMOS } from "../../demos"
import { BENTO_PLAN_STEPS, LANDING_PRINCIPLES, TOKEN_SPECIMENS } from "./landingData"
import { LANDING_CONTAINER, LANDING_PAD, LANDING_SECTION, Reveal, SectionHeader } from "./shared"

const componentCount = DEMOS.length.toLocaleString("en-US")

const TOKEN_FLOW = ["primitives", "semantic tokens", "dark / light themes", "components"] as const

function PanelLink({
  href,
  route,
  children,
}: {
  href: string
  route: string
  children: string
}) {
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault()
        navigate(route)
      }}
      className="inline-flex min-h-11 shrink-0 items-center gap-1 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase transition-[color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-x-0.5 motion-reduce:transition-none sm:min-h-9"
    >
      {children}
      <ArrowUpRight size={12} weight="light" aria-hidden />
    </a>
  )
}

export function BentoArchitectureSection() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

  function copyToken(token: string) {
    navigator.clipboard?.writeText(`var(${token})`).catch(() => {})
    setCopiedToken(token)
    window.setTimeout(() => setCopiedToken((curr) => (curr === token ? null : curr)), 1400)
  }

  return (
    <section aria-label="Architecture" className={LANDING_SECTION}>
      <div className={cn(LANDING_CONTAINER, LANDING_PAD)}>
        <SectionHeader
          index="03"
          eyebrow="Architectural anatomy"
          title="One contract behind every surface."
          description={`Tokens flow in one direction, folders are enforced by test, and motion is three eased curves — the same rules at component one and component ${componentCount}.`}
        />

        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
            {TOKEN_FLOW.map((step, i) => (
              <span key={step} className="inline-flex items-center gap-3">
                <span className={i === TOKEN_FLOW.length - 1 ? "text-foreground" : undefined}>
                  {step}
                </span>
                {i < TOKEN_FLOW.length - 1 ? (
                  <ArrowRight size={12} weight="light" aria-hidden />
                ) : null}
              </span>
            ))}
            <span className="normal-case">— components never reference a raw value.</span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {/* Live AgentPlan stage */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-border/35 bg-card p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                    Live instrument
                  </p>
                  <p className="mt-2 text-lg font-normal text-foreground">
                    Plan authoring with inline step editing
                  </p>
                </div>
                <PanelLink href="/components/agent-plan" route="components/agent-plan">
                  agent-plan
                </PanelLink>
              </div>
              <AgentPlan title="Release pipeline" steps={BENTO_PLAN_STEPS} className="max-w-none" />
            </div>
          </Reveal>

          {/* Token matrix — click to copy var(--token), no raw values printed */}
          <Reveal className="lg:col-span-5" delayMs={80}>
            <div className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-border/35 bg-card p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                    Semantic tokens
                  </p>
                  <p className="mt-2 text-lg font-normal text-foreground">
                    Surface and signal, named by job
                  </p>
                </div>
                <PanelLink href="/tokens" route="tokens">
                  tokens
                </PanelLink>
              </div>

              <ul className="divide-y divide-border/30">
                {TOKEN_SPECIMENS.map((item) => {
                  const copied = copiedToken === item.token
                  return (
                    <li key={item.token}>
                      <button
                        type="button"
                        onClick={() => copyToken(item.token)}
                        aria-label={`Copy var(${item.token})`}
                        className="group inline-flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-2 py-1 text-left transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden
                            className="size-6 shrink-0 rounded-md border border-border/35"
                            style={{ backgroundColor: `var(${item.token})` }}
                          />
                          <span>
                            <span className="block font-dotmatrix text-xs text-foreground">
                              {item.token}
                            </span>
                            <span className="block text-xs font-normal text-muted-foreground">
                              {item.label}
                            </span>
                          </span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-foreground">
                          {copied ? (
                            <>
                              <Check size={13} weight="light" aria-hidden />
                              <span aria-live="polite">Copied</span>
                            </>
                          ) : (
                            <Copy size={13} weight="light" aria-hidden />
                          )}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div className="flex items-center justify-between gap-3 border-t border-border/30 pt-4">
                <div className="flex items-center gap-4" aria-hidden>
                  <LatticeLoader grid={3} size="sm" pattern="diagonal" tone="sky" />
                  <LatticeLoader grid={4} size="sm" pattern="wave" tone="emerald" />
                  <LatticeLoader grid={5} size="sm" pattern="ripple" tone="spectrum" />
                </div>
                <PanelLink href="/components/lattice-loader" route="components/lattice-loader">
                  lattice-loader
                </PanelLink>
              </div>
            </div>
          </Reveal>

          {/* Checkpoints stage */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-border/35 bg-card p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                    State rewind
                  </p>
                  <p className="mt-2 text-lg font-normal text-foreground">Deterministic checkpoints</p>
                </div>
                <PanelLink href="/components/agent-checkpoints" route="components/agent-checkpoints">
                  checkpoints
                </PanelLink>
              </div>
              <AgentCheckpoints
                title="Run #A013F"
                showTelemetry={false}
                checkpoints={[
                  { id: "c1", label: "Plan signed", time: "00:01:08", note: "4 steps approved" },
                  { id: "c2", label: "Tokens calibrated", time: "00:02:44", note: "--radius 0.5rem locked" },
                  { id: "c3", label: "Graph deployed", time: "00:04:19", note: "6 nodes online" },
                ]}
                className="max-w-none"
              />
            </div>
          </Reveal>

          {/* Contract facts — flat list, rules separated by hairlines only */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="h-full rounded-2xl border border-border/35 bg-card p-5 sm:p-6">
              <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                The contract, in four facts
              </p>
              <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {LANDING_PRINCIPLES.map((item) => (
                  <li key={item.code} className="border-t border-border/30 pt-4">
                    <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                      {item.code}
                    </span>
                    <h3 className="mt-2 text-base font-normal text-foreground">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed font-normal text-muted-foreground">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
