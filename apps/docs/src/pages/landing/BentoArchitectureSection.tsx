import { useState } from "react"
import { ArrowUpRight } from "@phosphor-icons/react"

import { AgentCheckpoints } from "@kumi/ui/agent-checkpoints"
import { AgentPlan } from "@kumi/ui/agent-plan"
import { LatticeLoader } from "@kumi/ui/lattice-loader"
import { CheckIcon } from "@kumi/icons"

import { navigate } from "../../route"
import { BENTO_PLAN_STEPS, LANDING_PRINCIPLES, TOKEN_SPECIMENS } from "./landingData"

export function BentoArchitectureSection() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

  function copyToken(token: string) {
    navigator.clipboard?.writeText(`var(${token})`).catch(() => {})
    setCopiedToken(token)
    window.setTimeout(() => setCopiedToken((curr) => (curr === token ? null : curr)), 1200)
  }

  return (
    <section
      aria-label="Architecture bento grid"
      className="border-b border-border/30 bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 font-dotmatrix text-xs text-muted-foreground uppercase">
            <span className="text-foreground">02</span>
            <span aria-hidden className="h-px w-5 bg-border/60" />
            <span>Architectural anatomy</span>
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Every surface shares one strict contract.
          </h2>
          <p className="mt-3 max-w-[56ch] text-base leading-relaxed font-normal text-muted-foreground">
            Borderless matte hierarchy, OpenMono telemetry strips, deterministic
            sigils, and pure tween motion curves across every primitive.
          </p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {/* 7-col primary card: Live AgentPlan showcase */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border/35 bg-card p-5 sm:p-6 lg:col-span-7">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-micro">Live instrument anatomy</p>
                <p className="mt-1.5 text-lg font-normal text-foreground">
                  Plan authoring, inline step editing & stopwatch execution
                </p>
              </div>
              <a
                href="/components/agent-plan"
                onClick={(e) => {
                  e.preventDefault()
                  navigate("components/agent-plan")
                }}
                className="inline-flex shrink-0 items-center gap-1 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase hover:text-foreground"
              >
                agent-plan
                <ArrowUpRight size={12} weight="light" aria-hidden />
              </a>
            </div>
            <AgentPlan
              title="Release pipeline"
              steps={BENTO_PLAN_STEPS}
              className="max-w-none bg-background/55"
            />
          </div>

          {/* 5-col token matrix card */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border/35 bg-card p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-micro">Surface &amp; signal tokens</p>
                <p className="mt-1.5 text-lg font-normal text-foreground">
                  Ash-black base with purposeful telemetry hues
                </p>
              </div>
              <a
                href="/tokens"
                onClick={(e) => {
                  e.preventDefault()
                  navigate("tokens")
                }}
                className="inline-flex shrink-0 items-center gap-1 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                tokens
                <ArrowUpRight size={12} weight="light" aria-hidden />
              </a>
            </div>

            <ul className="grid gap-2 sm:grid-cols-2">
              {TOKEN_SPECIMENS.map((item) => {
                const copied = copiedToken === item.token
                return (
                  <li key={item.token}>
                    <button
                      type="button"
                      onClick={() => copyToken(item.token)}
                      className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl bg-muted/35 px-3 py-2 text-left transition-colors hover:bg-muted/55 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="size-6 rounded-md border border-border/50"
                          style={{ backgroundColor: `var(${item.token})` }}
                        />
                        <span>
                          <span className="block font-dotmatrix text-xs text-foreground">
                            {item.token}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {item.label}
                          </span>
                        </span>
                      </span>
                      <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                        {copied ? <CheckIcon className="size-3.5 text-foreground" /> : item.value}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            {/* LatticeLoader specimen strip */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-border/25 bg-background/60 px-3.5 py-2.5">
              <div className="flex items-center gap-3.5">
                <LatticeLoader grid={3} size="sm" pattern="diagonal" tone="sky" />
                <LatticeLoader grid={4} size="sm" pattern="wave" tone="emerald" />
                <LatticeLoader grid={5} size="sm" pattern="ripple" tone="spectrum" />
              </div>
              <a
                href="/components/lattice-loader"
                onClick={(e) => {
                  e.preventDefault()
                  navigate("components/lattice-loader")
                }}
                className="inline-flex items-center gap-1 font-dotmatrix text-[0.62rem] text-muted-foreground uppercase transition-colors hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                lattice-loader
                <ArrowUpRight size={11} weight="light" aria-hidden />
              </a>
            </div>
          </div>

          {/* 5-col checkpoints card */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border/35 bg-card p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-micro">State rewind</p>
                <p className="mt-1.5 text-lg font-normal text-foreground">
                  Deterministic checkpoints
                </p>
              </div>
              <a
                href="/components/agent-checkpoints"
                onClick={(e) => {
                  e.preventDefault()
                  navigate("components/agent-checkpoints")
                }}
                className="inline-flex shrink-0 items-center gap-1 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase hover:text-foreground"
              >
                checkpoints
                <ArrowUpRight size={12} weight="light" aria-hidden />
              </a>
            </div>
            <AgentCheckpoints
              title="Run #A013F"
              showTelemetry={false}
              checkpoints={[
                { id: "c1", label: "Plan signed", time: "00:01:08", note: "4 steps approved" },
                { id: "c2", label: "Tokens calibrated", time: "00:02:44", note: "--radius 0.5rem locked" },
                { id: "c3", label: "Graph deployed", time: "00:04:19", note: "6 nodes online" },
              ]}
              className="max-w-none bg-background/55"
            />
          </div>

          {/* 7-col engineering principles matrix */}
          <div className="grid gap-4 rounded-2xl border border-border/35 bg-card p-5 sm:grid-cols-2 sm:p-6 lg:col-span-7">
            {LANDING_PRINCIPLES.map((item) => (
              <div
                key={item.code}
                className="flex flex-col justify-between gap-3 rounded-xl bg-muted/30 p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-dotmatrix text-xs text-muted-foreground">
                    {item.code}
                  </span>
                  <span aria-hidden className="size-1.5 rounded-full bg-foreground/60" />
                </div>
                <div>
                  <h3 className="text-base font-normal text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
