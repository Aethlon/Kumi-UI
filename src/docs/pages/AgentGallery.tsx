import type { ReactNode } from "react"
import { motion } from "motion/react"
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react"

import { AgentActivityLog } from "@/components/ui/agent-activity-log"
import { AgentActivityStream } from "@/components/ui/agent-activity-stream"
import { AgentBoard } from "@/components/ui/agent-board"
import { AgentCrew } from "@/components/ui/agent-crew"
import { AgentTree } from "@/components/ui/agent-tree"
import { AiAnswer } from "@/components/ui/ai-answer"
import { ApprovalCard } from "@/components/ui/approval-card"
import { ApprovalQueue } from "@/components/ui/approval-queue"
import { Button } from "@/components/ui/button"
import { ContextWindow } from "@/components/ui/context-window"
import { CostTracker } from "@/components/ui/cost-tracker"
import { CostWaterfall } from "@/components/ui/cost-waterfall"
import { DecisionCard } from "@/components/ui/decision-card"
import { ExecutionControls } from "@/components/ui/execution-controls"
import { ExecutionSummary } from "@/components/ui/execution-summary"
import { GuardrailFunnel } from "@/components/ui/guardrail-funnel"
import { HumanInputRequest } from "@/components/ui/human-input-request"
import { LatencyIndicator } from "@/components/ui/latency-indicator"
import { MessageActions } from "@/components/ui/message-actions"
import { PermissionRequest } from "@/components/ui/permission-request"
import { ReasoningSummary } from "@/components/ui/reasoning-summary"
import { StreamingText } from "@/components/ui/streaming-text"
import { TaskChecklist } from "@/components/ui/task-checklist"
import { TokenBudget } from "@/components/ui/token-budget"
import { ToolCall } from "@/components/ui/tool-call"
import { ToolResultCard } from "@/components/ui/tool-result-card"
import { TraceWaterfall } from "@/components/ui/trace-waterfall"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { cn } from "@/lib/utils"

import { DEMO_BY_SLUG, DEMOS } from "../demos"
import { navigate } from "../route"

/*
 * Dedicated gallery for the agent / AI components. Every demo below is the
 * real component from @/components/ui, rendered live on a dotted stage —
 * no screenshots. Props mirror src/docs/demos/<slug>.tsx.
 */

const HOVER_LIFT =
  "transition-[box-shadow,translate] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-modal)]"

const VIEWPORT = { once: true, margin: "-80px" } as const

/*
 * Dotted field over the aurora wash: 1px dots on a 24px grid in the border
 * token, faded by a mask at the call site. Pattern only — never a surface.
 */
const DOTTED_GRID =
  "[background-image:radial-gradient(circle,var(--border)_1px,transparent_1px)] [background-size:24px_24px]"

/* Same dotted stage as DemoFrame (22px grid, border token at 60%). */
const STAGE_DOTS = {
  backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
} as const

const CTA_ARROW =
  "group [&_svg]:transition-transform [&_svg]:duration-[var(--duration-layout)] [&_svg]:ease-[var(--ease-smooth)] group-hover:[&_svg]:translate-x-1 hover:[&_svg]:translate-x-1"

type StageSize = "compact" | "standard" | "tall"

const STAGE_SIZE: Record<StageSize, string> = {
  compact: "min-h-44 items-center",
  standard: "min-h-64 items-center",
  tall: "min-h-96 items-start",
}

interface AgentCardSpec {
  slug: string
  demo: ReactNode
  stage?: StageSize
  wide?: boolean
}

interface AgentSectionSpec {
  id: string
  index: string
  title: string
  description: string
  cards: AgentCardSpec[]
}

const noop = () => undefined

const SECTIONS: AgentSectionSpec[] = [
  {
    id: "orchestration",
    index: "01",
    title: "Orchestration",
    description:
      "Trees, crews, boards and logs for runs with more than one agent in them.",
    cards: [
      {
        slug: "agent-tree",
        stage: "tall",
        demo: (
          <AgentTree
            nodes={[
              {
                id: "orchestrator",
                name: "Orchestrator",
                role: "Plans and delegates the run",
                status: "running",
                cost: "$0.18",
                children: [
                  {
                    id: "explorer",
                    name: "Explorer",
                    role: "Repository analysis",
                    status: "complete",
                    cost: "$0.07",
                    children: [
                      {
                        id: "search",
                        name: "Search",
                        role: "Finds affected files",
                        status: "complete",
                        cost: "$0.02",
                      },
                      {
                        id: "reader",
                        name: "Reader",
                        role: "Summarises contracts",
                        status: "complete",
                        cost: "$0.03",
                      },
                    ],
                  },
                  {
                    id: "builder",
                    name: "Builder",
                    role: "Implementation",
                    status: "running",
                    cost: "$0.31",
                    children: [
                      {
                        id: "editor",
                        name: "Editor",
                        role: "Writes the patch",
                        status: "running",
                        cost: "$0.12",
                      },
                    ],
                  },
                  {
                    id: "reviewer",
                    name: "Reviewer",
                    role: "Checks the diff",
                    status: "idle",
                    cost: "$0.00",
                  },
                ],
              },
            ]}
          />
        ),
      },
      {
        slug: "agent-crew",
        stage: "tall",
        demo: (
          <AgentCrew
            lead={{
              name: "Atlas",
              role: "Crew lead",
              status: "running",
              task: "Coordinating the settings consolidation",
            }}
            members={[
              {
                name: "Explorer",
                role: "Repository analysis",
                status: "complete",
                task: "Identified 14 affected files",
              },
              {
                name: "Builder",
                role: "Implementation",
                status: "running",
                task: "Merging the settings panels",
              },
              {
                name: "Reviewer",
                role: "Quality checks",
                status: "idle",
                task: "Waiting on the Builder handoff",
              },
              {
                name: "Tester",
                role: "Verification",
                status: "paused",
                task: "CI queue is backed up",
              },
            ]}
          />
        ),
      },
      {
        slug: "agent-board",
        stage: "tall",
        wide: true,
        demo: (
          <AgentBoard
            tasks={[
              { id: "1", title: "Approve production deploy of RELAY-0420", agent: "Atlas", status: "needs", detail: "RELAY-0420 · 2 FILES" },
              { id: "2", title: "Confirm purge of 90-day telemetry", agent: "Scout", status: "needs", detail: "RETENTION · 1.2 GB" },
              { id: "3", title: "Index workspace search corpus", agent: "Relay", status: "running", detail: "1,284 CHUNKS · 62%" },
              { id: "4", title: "Flaky checkout test triage", agent: "Atlas", status: "running", detail: "RUN #4821 · STEP 3/5" },
              { id: "5", title: "Nightly eval sweep complete", agent: "Scout", status: "done", detail: "PASS 94% · 18 MIN" },
              { id: "6", title: "Token theme migration shipped", agent: "Relay", status: "done", detail: "SHIPPED · v2.4.0" },
            ]}
          />
        ),
      },
      {
        slug: "agent-activity-log",
        stage: "tall",
        demo: (
          <AgentActivityLog
            events={[
              { time: "09:02:14", kind: "step", actor: "Atlas", text: "Run started — playbook PB-09 compiled and assigned to the fleet." },
              { time: "09:02:31", kind: "tool", actor: "Scout", text: "Vector search returned 128 chunks for the workspace corpus." },
              { time: "09:03:08", kind: "tool", actor: "Relay", text: "fetch_telemetry completed for RELAY-0420 in 412 ms." },
              { time: "09:04:02", kind: "handoff", actor: "Atlas", text: "Handed the deploy brief to Relay with the approved window attached." },
              { time: "09:04:47", kind: "question", actor: "Relay", text: "Production window opens at 10:00 — should the deploy proceed now or wait?" },
              { time: "09:05:20", kind: "step", actor: "Relay", text: "Paused at the deploy gate and queued the question for the operator." },
            ]}
          />
        ),
      },
    ],
  },
  {
    id: "approvals",
    index: "02",
    title: "Approvals & decisions",
    description:
      "The moments a run stops and waits for a person — approve, deny, choose or answer.",
    cards: [
      {
        slug: "approval-card",
        demo: (
          <ApprovalCard
            title="Deploy to production?"
            description="RELAY-0420 will restart with the new configuration."
            command="kumi deploy --relay RELAY-0420 --env production"
            risk="high"
          />
        ),
      },
      {
        slug: "approval-queue",
        stage: "tall",
        demo: (
          <ApprovalQueue
            items={[
              { id: "1", title: "Edit src/settings.tsx", detail: "24 lines changed", risk: "medium" },
              { id: "2", title: "Deploy RELAY-0420", detail: "Production restart", risk: "high" },
              { id: "3", title: "Purge old telemetry", detail: "Older than 90 days", risk: "low" },
            ]}
          />
        ),
      },
      {
        slug: "decision-card",
        stage: "tall",
        demo: (
          <DecisionCard
            prompt="Ship the settings consolidation to production?"
            options={[
              {
                id: "ship",
                label: "Ship now",
                description: "Deploy RELAY-0420 with the new configuration",
              },
              {
                id: "canary",
                label: "Canary first",
                description: "Roll out to one relay, watch metrics for an hour",
              },
              {
                id: "hold",
                label: "Hold",
                description: "Wait for the Explorer review to finish",
              },
            ]}
            defaultSelectedId="canary"
            onSubmit={noop}
          />
        ),
      },
      {
        slug: "permission-request",
        demo: (
          <PermissionRequest
            tool="write_file"
            description="The agent wants to edit src/settings.tsx (24 lines changed)."
          />
        ),
      },
      {
        slug: "human-input-request",
        demo: (
          <HumanInputRequest
            prompt="The relay dropped twice. Restart it now, or wait for the next heartbeat window?"
            onSkip={noop}
          />
        ),
      },
    ],
  },
  {
    id: "execution",
    index: "03",
    title: "Execution",
    description:
      "Plans, controls, tool calls and summaries while the work is actually happening.",
    cards: [
      {
        slug: "task-checklist",
        demo: (
          <TaskChecklist
            steps={[
              { label: "Explore repository", state: "done", detail: "0.8s" },
              { label: "Identify affected files", state: "done", detail: "1.1s" },
              { label: "Generate implementation plan", state: "running" },
              { label: "Implement changes", state: "pending" },
              { label: "Validate and review", state: "pending" },
            ]}
          />
        ),
      },
      {
        slug: "execution-controls",
        stage: "compact",
        demo: (
          <ExecutionControls
            onPause={noop}
            onResume={noop}
            onCancel={noop}
            onRetry={noop}
          />
        ),
      },
      {
        slug: "agent-activity-stream",
        demo: (
          <AgentActivityStream
            events={[
              { time: "08:41:32", label: "Dispatch — playbook PB-09 compiled", actor: "ORCHESTRATOR" },
              { time: "08:41:40", label: "Vector search — 128 chunks retrieved", actor: "EXPLORER", live: true },
              { time: "08:41:43", label: "fetch_telemetry on RELAY-0420", actor: "BUILDER" },
            ]}
          />
        ),
      },
      {
        slug: "tool-call",
        demo: (
          <div className="grid gap-2">
            <ToolCall
              name="fetch_telemetry"
              status="complete"
              duration="0.4s"
              defaultOpen
              args='{\n  "relay": "RELAY-0420",\n  "window": "15m"\n}'
              result='{\n  "uptime": "99.2%",\n  "throttle": 62\n}'
            />
            <ToolCall name="vector_search" status="running" duration="1.2s" />
          </div>
        ),
      },
      {
        slug: "tool-result-card",
        demo: (
          <ToolResultCard
            title="fetch_telemetry"
            duration="0.4s"
            output={'{\n  "relay": "RELAY-0420",\n  "uptime": "99.2%",\n  "throttle": 62,\n  "frames": 128\n}'}
          />
        ),
      },
      {
        slug: "execution-summary",
        stage: "compact",
        demo: (
          <ExecutionSummary
            summary="Settings panels consolidated into one shell. Type checking and lint pass."
            metrics={[
              { label: "Duration", value: "2.4S" },
              { label: "Tokens", value: "68.4K" },
              { label: "Files", value: "14" },
            ]}
          />
        ),
      },
    ],
  },
  {
    id: "conversation",
    index: "04",
    title: "Conversation & answers",
    description:
      "Streaming replies, visible reasoning and the actions that follow every answer.",
    cards: [
      {
        slug: "ai-answer",
        stage: "tall",
        wide: true,
        demo: (
          <AiAnswer
            text="Heartbeats arrive every 30 seconds, and two consecutive misses mark a relay offline. Last-seen timestamps are stored per relay so the dashboard can flag stale connections without polling the fleet."
            reasoningSteps={[
              { label: "Checked the relay telemetry handbook", duration: "0.9s" },
              { label: "Cross-checked the heartbeat interval", duration: "0.6s" },
              { label: "Summarized the offline threshold", duration: "1.1s" },
            ]}
            reasoningDuration="2.6s"
            sources={[
              {
                title: "Relay telemetry handbook",
                url: "https://example.com/telemetry",
                snippet: "Heartbeats arrive every 30 seconds; two misses mark a relay offline.",
              },
              {
                title: "Fleet connection guide",
                url: "https://example.com/fleet-connections",
                snippet: "Last-seen timestamps are recorded per relay at ingest time.",
              },
            ]}
            onRegenerate={noop}
          />
        ),
      },
      {
        slug: "reasoning-summary",
        demo: (
          <ReasoningSummary
            defaultOpen
            totalDuration="3.2s"
            steps={[
              { label: "Analyzed the workspace", duration: "0.8s" },
              { label: "Identified affected files", duration: "1.1s" },
              { label: "Planned the consolidation", duration: "1.3s" },
            ]}
          />
        ),
      },
      {
        slug: "streaming-text",
        stage: "compact",
        demo: (
          <p className="max-w-md text-base font-normal text-foreground">
            <StreamingText text="I'll reuse the existing design tokens and consolidate the settings layout. Type checking passed on the first run." />
          </p>
        ),
      },
      {
        slug: "message-actions",
        stage: "compact",
        demo: (
          <MessageActions
            text="Indexing complete: 128 chunks scored and stored."
            onRegenerate={noop}
          />
        ),
      },
    ],
  },
  {
    id: "observability",
    index: "05",
    title: "Observability",
    description:
      "Context, cost, latency and guardrails — what a run spent, and whether it behaved.",
    cards: [
      {
        slug: "context-window",
        stage: "tall",
        wide: true,
        demo: (
          <ContextWindow
            total={200000}
            segments={[
              { id: "system", label: "System", tokens: 8000 },
              { id: "files", label: "Files", tokens: 45000 },
              { id: "conversation", label: "Conversation", tokens: 68000 },
              { id: "memory", label: "Memory", tokens: 18000 },
              { id: "tools", label: "Tools", tokens: 36000 },
            ]}
          />
        ),
      },
      {
        slug: "cost-waterfall",
        demo: (
          <CostWaterfall
            steps={[
              { label: "Planner", cost: 0.42, tokens: 18400 },
              { label: "Retrieval", cost: 0.18, tokens: 64200 },
              { label: "Tool calls", cost: 0.96, tokens: 38100 },
              { label: "Synthesis", cost: 1.24, tokens: 52900 },
              { label: "Guardrails", cost: 0.07, tokens: 8400 },
            ]}
          />
        ),
      },
      {
        slug: "token-budget",
        demo: (
          <TokenBudget
            limit={25000}
            runs={[
              { id: "run-1", tokens: 12400 },
              { id: "run-2", tokens: 9800 },
              { id: "run-3", tokens: 21300 },
              { id: "run-4", tokens: 31600 },
              { id: "run-5", tokens: 15200 },
              { id: "run-6", tokens: 27400 },
              { id: "run-7", tokens: 11800 },
              { id: "run-8", tokens: 19800 },
              { id: "run-9", tokens: 33100 },
              { id: "run-10", tokens: 14300 },
              { id: "run-11", tokens: 22600 },
              { id: "run-12", tokens: 16900 },
            ]}
          />
        ),
      },
      {
        slug: "guardrail-funnel",
        demo: (
          <GuardrailFunnel
            stages={[
              { label: "Incoming prompts", incoming: 12480, blocked: 312 },
              { label: "Policy checks", incoming: 12168, blocked: 148 },
              { label: "PII scan", incoming: 12020, blocked: 86 },
              { label: "Output filter", incoming: 11934, blocked: 204 },
              { label: "Delivered", incoming: 11730, blocked: 0 },
            ]}
          />
        ),
      },
      {
        slug: "trace-waterfall",
        demo: (
          <TraceWaterfall
            spans={[
              { label: "Retrieve context", start: 0, duration: 28, cost: "0.4S" },
              { label: "Planner", start: 18, duration: 34, depth: 1, cost: "0.9S" },
              { label: "Tool: relay_status", start: 32, duration: 22, depth: 2, cost: "$0.01" },
              { label: "Synthesize answer", start: 58, duration: 30, cost: "1.2S" },
            ]}
          />
        ),
      },
      {
        slug: "cost-tracker",
        stage: "compact",
        demo: <CostTracker totalCost={18.42} tokens={684000} runs={128} budget={25} />,
      },
      {
        slug: "latency-indicator",
        stage: "compact",
        demo: (
          <LatencyIndicator
            p50={182}
            p95={640}
            series={[140, 165, 150, 190, 175, 210, 168, 182, 195, 640, 172, 188, 160, 205, 176, 184]}
          />
        ),
      },
    ],
  },
]

const FEATURED_COUNT = SECTIONS.reduce((total, section) => total + section.cards.length, 0)

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-micro">{label}</p>
      <p className="mt-1.5 font-dotmatrix text-2xl text-foreground">{children}</p>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl px-6 pt-14 pb-12 sm:px-10 sm:pt-20 sm:pb-16">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="aurora-bg absolute inset-0 opacity-60">
          <div className="aurora-layer" />
        </div>
        <div
          className={cn(
            "absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,black,transparent)]",
            DOTTED_GRID,
          )}
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className="flex items-center justify-between gap-4">
          <p className="text-micro">Agents · Free MIT</p>
          <p className="hidden font-dotmatrix text-xs text-muted-foreground sm:block">
            V0.1.0 · BASE UI + REACT 19
          </p>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="mt-10 max-w-3xl text-4xl leading-[0.98] font-semibold tracking-tighter text-foreground min-[420px]:text-5xl sm:text-6xl"
        >
          Agent interfaces, <span className="font-emphasis">free.</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-xl text-lg leading-relaxed font-normal text-muted-foreground"
        >
          The agent and AI components from the library, gathered in one place.
          Every card below is a live demo — orchestration, approvals,
          execution, answers and observability, free under MIT and styled
          only with design tokens.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-12 grid max-w-xl grid-cols-3 gap-x-6 gap-y-8"
        >
          <Stat label="Featured">{FEATURED_COUNT}</Stat>
          <Stat label="License">MIT</Stat>
          <Stat label="Styling">Tokens only</Stat>
        </motion.div>
      </motion.div>
    </section>
  )
}

function DemoCard({ card }: { card: AgentCardSpec }) {
  const title = DEMO_BY_SLUG.get(card.slug)?.title ?? card.slug
  const stage = card.stage ?? "standard"

  return (
    <motion.article
      variants={fadeUp}
      className={cn(
        "group overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]",
        HOVER_LIFT,
        card.wide && "sm:col-span-2",
      )}
    >
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={STAGE_DOTS}
        />
        <div
          className={cn(
            "relative flex w-full justify-center p-5 sm:p-6",
            STAGE_SIZE[stage],
          )}
        >
          <div className="w-full min-w-0">{card.demo}</div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
            {card.slug}
          </p>
        </div>
        <Button
          size="sm"
          variant="secondary"
          className="shrink-0"
          onClick={() => navigate(`components/${card.slug}`)}
        >
          Open page
          <ArrowUpRight weight="light" />
        </Button>
      </div>
    </motion.article>
  )
}

function AgentSection({ section }: { section: AgentSectionSpec }) {
  return (
    <section className="mt-16 sm:mt-20" aria-labelledby={`agents-${section.id}`}>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        <div className="flex items-center gap-3">
          <span className="font-dotmatrix text-xs text-brand">{section.index}</span>
          <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
            —
          </span>
          <p className="text-micro">{section.title}</p>
          <span aria-hidden className="h-px flex-1 bg-border/40" />
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
            {String(section.cards.length).padStart(2, "0")}
          </span>
        </div>
        <h2
          id={`agents-${section.id}`}
          className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          {section.title}
        </h2>
        <p className="mt-2.5 max-w-2xl text-sm font-normal text-muted-foreground">
          {section.description}
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-6 grid items-start gap-4 sm:grid-cols-2"
      >
        {section.cards.map((card) => (
          <DemoCard key={card.slug} card={card} />
        ))}
      </motion.div>
    </section>
  )
}

function BottomCta() {
  return (
    <section className="mt-20 sm:mt-24">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className={cn(
          "rounded-3xl bg-card px-6 py-12 text-center shadow-[var(--shadow-card)] sm:px-10 sm:py-16",
          HOVER_LIFT,
        )}
      >
        <p className="text-micro">Keep browsing</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Every other component, <span className="font-emphasis">one click away.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base font-normal text-muted-foreground">
          The full catalog runs to {DEMOS.length} live demos — foundations,
          conversation, composer pieces and everything in between.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <Button
            data-icon="inline-end"
            className={CTA_ARROW}
            onClick={() => navigate("components/button")}
          >
            Browse all components
            <ArrowRight weight="light" />
          </Button>
          <Button variant="secondary" onClick={() => navigate("showcase")}>
            Full showcase
            <ArrowUpRight weight="light" />
          </Button>
        </div>
        <p className="mt-6 font-dotmatrix text-[0.65rem] text-muted-foreground">
          {FEATURED_COUNT} AGENT COMPONENTS · {DEMOS.length} TOTAL · MIT
        </p>
      </motion.div>
    </section>
  )
}

export function AgentGallery() {
  return (
    <div className="pb-10">
      <Hero />
      {SECTIONS.map((section) => (
        <AgentSection key={section.id} section={section} />
      ))}
      <BottomCta />
    </div>
  )
}
