import type { ReactNode } from "react"
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react"

import { AgentActivityLog } from "@kumi/ui/agent-activity-log"
import { AgentActivityStream } from "@kumi/ui/agent-activity-stream"
import { AgentBoard } from "@kumi/ui/agent-board"
import { AgentCrew } from "@kumi/ui/agent-crew"
import { AgentFleet } from "@kumi/ui/agent-fleet"
import { AgentQueue } from "@kumi/ui/agent-queue"
import { AgentTrail } from "@kumi/ui/agent-trail"
import { AgentTree } from "@kumi/ui/agent-tree"
import { AiAnswer } from "@kumi/ui/ai-answer"
import { ApprovalCard } from "@kumi/ui/approval-card"
import { ApprovalQueue } from "@kumi/ui/approval-queue"
import { Button } from "@kumi/ui/button"
import { CitedAnswer } from "@kumi/ui/cited-answer"
import { ContextWindow } from "@kumi/ui/context-window"
import { CostTracker } from "@kumi/ui/cost-tracker"
import { CostWaterfall } from "@kumi/ui/cost-waterfall"
import { DecisionCard } from "@kumi/ui/decision-card"
import { ExecutionControls } from "@kumi/ui/execution-controls"
import { ExecutionSummary } from "@kumi/ui/execution-summary"
import { GuardrailFunnel } from "@kumi/ui/guardrail-funnel"
import { HumanInputRequest } from "@kumi/ui/human-input-request"
import { LatencyIndicator } from "@kumi/ui/latency-indicator"
import { LatticeLoader } from "@kumi/ui/lattice-loader"
import { MessageActions } from "@kumi/ui/message-actions"
import { PermissionRequest } from "@kumi/ui/permission-request"
import { ReasoningSummary } from "@kumi/ui/reasoning-summary"
import { StreamingText } from "@kumi/ui/streaming-text"
import { TaskChecklist } from "@kumi/ui/task-checklist"
import { TokenBudget } from "@kumi/ui/token-budget"
import { ToolCall } from "@kumi/ui/tool-call"
import { ToolResultCard } from "@kumi/ui/tool-result-card"
import { TraceWaterfall } from "@kumi/ui/trace-waterfall"
import { cn } from "@kumi/utils"

import { DEMO_BY_SLUG, DEMOS } from "../demos"
import { navigate } from "../route"

/*
 * Dedicated gallery for the agent / AI components. Every demo below is the
 * real component from @kumi/ui, rendered live on a dotted stage — no
 * screenshots. Headings follow the documentation skeleton; the demo cards are
 * the one thing that earns a filled surface.
 */

const HOVER_LIFT =
  "transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:border-border/65"

/*
 * Dotted field over the aurora wash removed with the hero: the gallery is now
 * an editorial index of live stages, not a landing page.
 */

/* Same dotted stage as DemoFrame (20px grid, crisp obsidian dots). */
const STAGE_DOTS = {
  backgroundImage:
    "radial-gradient(color-mix(in srgb, var(--foreground) 13%, transparent) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
} as const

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
        wide: true,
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
        slug: "agent-fleet",
        stage: "tall",
        wide: true,
        demo: (
          <AgentFleet
            title="Fleet"
            agents={[
              {
                name: "Launch lead",
                role: "Launch the new pricing page by Friday",
                status: "running",
                subagents: 4,
                cost: "$5.91",
                duration: "15m 42s",
                steps: [
                  { label: "Researcher", detail: "Compare five competitors", status: "complete" },
                  { label: "Writer", detail: "Draft copy for three plans", status: "running" },
                  { label: "Coder", detail: "Build page and wire checkout", status: "running" },
                  { label: "Tester", detail: "Run checkout tests", status: "running" },
                ],
              },
              {
                name: "Support lead",
                role: "Answer open tickets in the queue",
                status: "running",
                subagents: 4,
                cost: "$4.43",
                duration: "27m 42s",
              },
              {
                name: "Market analyst",
                role: "Write the weekly competitor report",
                status: "complete",
                subagents: 3,
                cost: "$0.82",
                duration: "42m 00s",
              },
            ]}
          />
        ),
      },
      {
        slug: "agent-activity-log",
        stage: "tall",
        wide: true,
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
      {
        slug: "agent-trail",
        stage: "tall",
        demo: (
          <AgentTrail
            title="Fix the checkout crash"
            steps={[
              { label: "Read the bug report", status: "done", time: "8s" },
              { label: "Reproduce the crash", status: "done", time: "34s" },
              {
                label: "Patch the checkout form",
                status: "running",
                substeps: [
                  { label: "Found the empty-cart case", status: "done" },
                  { label: "Added a guard and 2 tests", status: "running" },
                ],
              },
              { label: "Open a pull request", status: "approval" },
            ]}
          />
        ),
      },
      {
        slug: "lattice-loader",
        stage: "compact",
        demo: (
          <div className="flex items-center justify-center gap-6 py-4">
            <LatticeLoader grid={3} pattern="diagonal" tone="sky" label="3×3 diagonal" />
            <LatticeLoader grid={4} pattern="spiral" tone="emerald" label="4×4 spiral" />
            <LatticeLoader grid={5} pattern="ripple" tone="spectrum" label="5×5 ripple" />
          </div>
        ),
      },
      {
        slug: "agent-queue",
        stage: "tall",
        wide: true,
        demo: (
          <AgentQueue
            workers={[
              { id: "sonnet", name: "Sonnet 5.5", busy: true, job: "Score lead — Tailspin", progress: 68 },
              { id: "gpt", name: "GPT-6 Sol", busy: true, job: "Draft reply — Hooli", progress: 44 },
              { id: "gemini", name: "Gemini 3.8", busy: true, job: "Summarize #4964", progress: 82 },
              { id: "haiku", name: "Haiku 5", busy: false },
            ]}
            queue={[
              { id: "q1", label: "Nightly eval sweep", priority: "high" },
              { id: "q2", label: "Rebuild token theme", priority: "normal" },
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
      {
        slug: "cited-answer",
        stage: "tall",
        wide: true,
        demo: (
          <CitedAnswer
            text="Relays send a heartbeat every 30 seconds, and two consecutive misses mark a relay offline[1]. The dashboard flags stale connections from the last-seen timestamp stored per relay[2], while retries use exponential backoff capped at five attempts[3]."
            sources={[
              {
                title: "Relay telemetry handbook",
                host: "docs.kumi.example",
                snippet:
                  "Heartbeats arrive every 30 seconds; two misses mark a relay offline and raise a fleet alert for on-call.",
                url: "https://example.com/telemetry",
              },
              {
                title: "Fleet connection guide",
                host: "docs.kumi.example",
                snippet:
                  "Last-seen timestamps are recorded per relay at ingest time, so the dashboard can flag stale connections without polling the fleet.",
                url: "https://example.com/fleet-connections",
              },
              {
                title: "Retry policy reference",
                host: "handbook.example.com",
                snippet:
                  "Reconnect attempts back off exponentially — 1s, 2s, 4s, 8s, 16s — and stop after five attempts before surfacing an error to the operator.",
                url: "https://example.com/retry-policy",
              },
            ]}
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

function DemoCard({ card }: { card: AgentCardSpec }) {
  const title = DEMO_BY_SLUG.get(card.slug)?.title ?? card.slug
  const stage = card.stage ?? "standard"

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border border-border/35 bg-background/85",
        HOVER_LIFT,
        card.wide && "sm:col-span-2",
      )}
    >
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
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

      <div className="flex items-center justify-between gap-3 border-t border-border/25 bg-card/55 px-5 py-3.5 sm:px-6">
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
    </article>
  )
}

function AgentSection({ section }: { section: AgentSectionSpec }) {
  return (
    <section aria-labelledby={`agents-${section.id}`}>
      <div className="flex items-baseline gap-4">
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {section.index}
        </span>
        <h2
          id={`agents-${section.id}`}
          className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          {section.title}
        </h2>
        <span aria-hidden className="hidden h-px flex-1 bg-border/40 sm:block" />
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {String(section.cards.length).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-3 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
        {section.description}
      </p>

      <div className="mt-6 grid items-start gap-4 sm:grid-cols-2">
        {section.cards.map((card) => (
          <DemoCard key={card.slug} card={card} />
        ))}
      </div>
    </section>
  )
}

const CLOSING_LINKS = [
  { label: "Browse all components", href: "/components" },
  { label: "Documentation index", href: "/docs" },
] as const

export function AgentGallery() {
  return (
    <article className="pb-24">
      <header>
        <p className="text-micro">Agents</p>
        <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-foreground sm:text-5xl">
          Agent interfaces, <span className="font-emphasis">free.</span>
        </h1>
        <p className="mt-5 max-w-[62ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
          Orchestration, approvals, execution, answers and observability — every agent component
          rendered live, free under MIT and styled only with design tokens.
        </p>
        <p className="mt-6 font-dotmatrix text-xs tracking-wide text-muted-foreground">
          {`${FEATURED_COUNT} live demos · MIT · tokens only`}
        </p>
        <div aria-hidden className="mt-10 h-px w-full bg-border/40" />
      </header>

      <div className="mt-20 flex flex-col gap-20 sm:mt-24 sm:gap-24">
        {SECTIONS.map((section) => (
          <AgentSection key={section.id} section={section} />
        ))}
      </div>

      <section className="mt-24 flex flex-col gap-4 border-t border-border/40 pt-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <p className="max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
          {`The rest of the library runs to ${DEMOS.length} live demos — every foundation, core and form component included.`}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {CLOSING_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault()
                navigate(link.href)
              }}
              className="group inline-flex items-center gap-2 rounded-sm text-sm font-normal text-foreground outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {link.label}
              <ArrowRight
                weight="light"
                aria-hidden
                className="size-4 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:translate-x-1"
              />
            </a>
          ))}
        </div>
      </section>
    </article>
  )
}
