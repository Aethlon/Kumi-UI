import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react"
import {
  ArrowRightIcon as ArrowRight,
  ArrowUpRightIcon as ArrowUpRight,
  ArrowsOutSimpleIcon as ArrowsOutSimple,
  PlainListIcon as List,
  SearchIcon as MagnifyingGlass,
  LayoutGridIcon as SquaresFour,
  XIcon as X,
} from "@kumi/icons"
import { useReducedMotion } from "motion/react"

import { AgentActivityLog } from "@kumi/ui/agent-activity-log"
import { AgentActivityStream } from "@kumi/ui/agent-activity-stream"
import { AgentBoard } from "@kumi/ui/agent-board"
import { AgentBranches } from "@kumi/ui/agent-branches"
import { AgentCrew } from "@kumi/ui/agent-crew"
import { AgentFleet } from "@kumi/ui/agent-fleet"
import { AgentGraph } from "@kumi/ui/agent-graph"
import { AgentLanes } from "@kumi/ui/agent-lanes"
import { AgentOrgChart } from "@kumi/ui/agent-org-chart"
import { AgentQueue } from "@kumi/ui/agent-queue"
import { AgentTrail } from "@kumi/ui/agent-trail"
import { AgentTree } from "@kumi/ui/agent-tree"
import { AiAnswer } from "@kumi/ui/ai-answer"
import { ApprovalCard } from "@kumi/ui/approval-card"
import { ApprovalQueue } from "@kumi/ui/approval-queue"
import { Badge } from "@kumi/ui/badge"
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
import { Input } from "@kumi/ui/input"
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
import { ExpandDialog } from "./agent-gallery/expand-dialog"
import { FitStage } from "./agent-gallery/fit-stage"
import { STAGE_DOTS } from "./agent-gallery/stage"

/*
 * Dedicated gallery for the agent / AI components. Every demo below is the
 * real component from @kumi/ui, rendered live on a dotted stage — no
 * screenshots. The page reads as an editorial index: dotmatrix header with a
 * live demo count, a filterable chip bar that tracks the active section, then
 * numbered sections of uniform stage cards.
 *
 * Wide node demos (tree, branches, graph, org chart, lanes) are fitted to the
 * card width by FitStage instead of scrolling horizontally inside the card;
 * the Expand affordance opens any demo at 100% in a dialog.
 *
 * Performance: the section data (and every demo element) is module-level and
 * stable, cards/sections are memoized, offscreen sections use
 * content-visibility, fit measurement is one rAF-coalesced ResizeObserver per
 * card, and card entrances are one-shot IntersectionObserver reveals that
 * render statically under reduced motion.
 */

type StageSize = "compact" | "standard" | "tall"

/* No arbitrary min-heights: a stage is exactly as tall as its fitted demo,
   and rows equalize through the grid's auto-rows-fr instead. */
const STAGE_SIZE: Record<StageSize, string> = {
  compact: "items-center p-4 sm:p-5",
  standard: "items-center p-5 sm:p-6",
  tall: "items-center p-5 sm:p-6",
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
  /** Short label for the sticky chip bar. */
  navLabel: string
  description: string
  cards: AgentCardSpec[]
}

const noop = () => undefined

const SECTIONS: AgentSectionSpec[] = [
  {
    id: "orchestration",
    index: "01",
    title: "Orchestration",
    navLabel: "Orchestration",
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
    id: "node-systems",
    index: "02",
    title: "Node systems",
    navLabel: "Nodes",
    description:
      "Branches, graphs, org charts and lanes — the shapes a multi-agent run takes when work forks, joins and reports.",
    cards: [
      {
        slug: "agent-branches",
        stage: "tall",
        demo: (
          <AgentBranches
            title="Execution branches"
            subtitle="Run #A013F · fork & join"
            lanes={[
              {
                id: "lead",
                agent: "Orchestrator",
                nodes: [
                  { id: "n1", label: "Plan DAG", status: "done", duration: "1.2s", detail: "Partitioned the checkout audit into parallel lanes", contextKept: "Full seed" },
                  { id: "n2", label: "Fork 2×", status: "done", duration: "0.4s", detail: "Spawned Researcher and Patcher worktrees" },
                  { id: "n3", label: "2/2 join", status: "waiting", detail: "Merge gate held until unit specs settle" },
                  { id: "n4", label: "Publish", status: "waiting", detail: "Ready to tag build #420" },
                ],
              },
              {
                id: "res",
                agent: "Researcher",
                forkAfter: 1,
                rejoinsAt: 3,
                nodes: [
                  { id: "r1", label: "Scan spans", status: "done", duration: "3.1s", detail: "312 trace events across eu-west", contextKept: "Trimmed logs" },
                  { id: "r2", label: "Root cause", status: "running", duration: "1.9s", detail: "Confirming an unbounded backoff retry storm" },
                ],
              },
              {
                id: "pat",
                agent: "Patcher",
                forkAfter: 1,
                rejoinsAt: 3,
                nodes: [
                  { id: "p1", label: "Edit retry", status: "done", duration: "2.4s", detail: "Added a 5s cap + jitter in retry.ts", contextKept: "Full diff" },
                  { id: "p2", label: "Vitest 42", status: "running", duration: "4.8s", detail: "Unit suite running (38 / 42 green)" },
                ],
              },
            ]}
          />
        ),
      },
      {
        slug: "agent-graph",
        stage: "tall",
        demo: (
          <AgentGraph
            title="Agent mesh"
            subtitle="Run #A013F topology"
            nodes={[
              { id: "lead", label: "Orchestrator", kind: "agent", status: "running", calls: 12, cost: "$0.14", detail: "Coordinating patch & canary checks" },
              { id: "qa", label: "Verifier", kind: "agent", status: "attention", calls: 5, cost: "$0.06", detail: "Awaiting prod canary gate approval" },
              { id: "sec", label: "Auditor", kind: "agent", status: "done", calls: 3, cost: "$0.04", detail: "Cleared security static scan" },
              { id: "git", label: "git.diff", kind: "tool", status: "done", calls: 8, detail: "3 modified files indexed" },
              { id: "db", label: "sql.query", kind: "tool", status: "running", calls: 6, detail: "Streaming span latency histogram" },
              { id: "vitest", label: "vitest.run", kind: "tool", status: "attention", calls: 2, detail: "Suite passed · needs review sign-off" },
              { id: "op", label: "Operator", kind: "user", status: "attention", detail: "Human-in-the-loop approver" },
            ]}
            edges={[
              { from: "lead", to: "qa" },
              { from: "lead", to: "sec" },
              { from: "lead", to: "git" },
              { from: "lead", to: "db", active: true },
              { from: "qa", to: "vitest" },
              { from: "qa", to: "op" },
              { from: "sec", to: "git" },
            ]}
          />
        ),
      },
      {
        slug: "agent-org-chart",
        stage: "tall",
        demo: (
          <AgentOrgChart
            title="Operations"
            subtitle="Escalation routing"
            nodes={[
              { id: "maya", name: "Maya Chen", kind: "person" },
              { id: "atlas", name: "Atlas", kind: "agent", reportsTo: "maya" },
              { id: "scout", name: "Scout", kind: "agent", reportsTo: "atlas" },
              { id: "relay", name: "Relay", kind: "agent", reportsTo: "atlas" },
              { id: "priya", name: "Priya Nair", kind: "person", reportsTo: "atlas" },
            ]}
            escalation={{ from: "relay", to: "maya", reason: "Broke the heartbeat test twice in one run" }}
          />
        ),
      },
      {
        slug: "agent-lanes",
        stage: "tall",
        demo: (
          <AgentLanes
            title="Run #A013F — live lanes"
            ruler={["0s", "30s", "1m", "1m 30s", "2m", "2m 30s", "now"]}
            agents={[
              {
                name: "Orchestrator",
                role: "Plans and delegates",
                events: [
                  { start: 0, duration: 0.06, label: "Plan run", status: "done" },
                  { start: 0.06, duration: 0.04, label: "Dispatch researcher", status: "done" },
                  { start: 0.62, duration: 0.08, label: "Review coder output", status: "done" },
                  { start: 0.82, duration: 0.18, label: "Await reviewer", status: "blocked" },
                ],
              },
              {
                name: "Researcher",
                role: "Repository analysis",
                events: [
                  { start: 0.08, duration: 0.22, label: "Retrieve relay contracts", status: "done" },
                  { start: 0.32, duration: 0.14, label: "Summarise findings", status: "done" },
                ],
              },
              {
                name: "Coder",
                role: "Implementation",
                events: [
                  { start: 0.4, duration: 0.3, label: "Apply heartbeat patch", status: "done" },
                  { start: 0.72, duration: 0.26, label: "Run test suite", status: "running" },
                ],
              },
              {
                name: "Reviewer",
                role: "Checks the diff",
                events: [
                  { start: 0.86, duration: 0.12, label: "Queue diff review", status: "pending" },
                ],
              },
            ]}
          />
        ),
      },
    ],
  },
  {
    id: "approvals",
    index: "03",
    title: "Approvals & decisions",
    navLabel: "Approvals",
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
    index: "04",
    title: "Execution",
    navLabel: "Execution",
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
    index: "05",
    title: "Conversation & answers",
    navLabel: "Conversation",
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
    index: "06",
    title: "Observability",
    navLabel: "Observability",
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

/*
 * Scroll entrance, modeled on the landing Reveal: content rises once when it
 * enters the viewport. Under reduced motion (or no IntersectionObserver) it
 * renders in its final state immediately — motion never gates content.
 */
function Reveal({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (reduceMotion) {
      setVisible(true)
      return
    }
    const node = ref.current
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduceMotion])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={cn(
        "transition-[opacity,transform] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
        visible || reduceMotion
          ? "translate-y-0 opacity-100"
          : "motion-safe:translate-y-4 motion-safe:opacity-0",
        className,
      )}
    >
      {children}
    </div>
  )
}

type Density = "grid" | "list"

const DemoCard = memo(function DemoCard({
  card,
  density,
  onExpand,
}: {
  card: AgentCardSpec
  density: Density
  onExpand: (slug: string) => void
}) {
  const demo = DEMO_BY_SLUG.get(card.slug)
  const title = demo?.title ?? card.slug
  const category = demo?.category ?? "Agents"
  const stage = card.stage ?? "standard"
  const list = density === "list"
  const expandRef = useRef<HTMLButtonElement>(null)

  const expand = useCallback(() => {
    /* Focus the affordance first: Base UI restores focus to the element
       focused before the dialog opened, so a card click still lands the
       caret back on this button when the dialog closes. */
    expandRef.current?.focus({ preventScroll: true })
    onExpand(card.slug)
  }, [card.slug, onExpand])

  const onCardClick = useCallback(
    (event: ReactMouseEvent<HTMLElement>) => {
      const target = event.target as HTMLElement | null
      /* Interactive demo surfaces keep their own clicks; the card only
         expands from empty stage chrome or metadata. */
      if (
        target?.closest(
          'a, button, input, select, textarea, label, [role="button"], [role="tab"], [role="option"], [draggable="true"], [contenteditable="true"]',
        )
      ) {
        return
      }
      expand()
    },
    [expand],
  )

  return (
    <article
      onClick={onCardClick}
      className={cn(
        "group/card flex h-full flex-col overflow-hidden rounded-2xl border border-border/35 bg-card transition-[border-color] duration-200 ease-[var(--ease-snappy)] hover:border-border/60 focus-within:border-border/60 motion-reduce:transition-none",
        list && "md:flex-row",
      )}
    >
      <div className={cn("relative flex-1 overflow-hidden bg-background", list && "md:min-w-0")}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={STAGE_DOTS}
        />
        <div
          className={cn(
            "relative flex h-full w-full justify-center",
            STAGE_SIZE[stage],
          )}
        >
          <FitStage>{card.demo}</FitStage>
        </div>
      </div>

      <div
        className={cn(
          "flex items-center justify-between gap-3 border-t border-border/25 px-5 py-3 sm:px-6",
          list &&
            "md:w-64 md:shrink-0 md:flex-col md:items-stretch md:justify-between md:border-t-0 md:border-l md:py-4",
        )}
      >
        <div className="min-w-0">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="mt-1 flex min-w-0 items-center gap-2">
            <span className="truncate font-dotmatrix text-xs text-muted-foreground">
              {card.slug}
            </span>
            <Badge
              variant="outline"
              className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wider uppercase"
            >
              {category}
            </Badge>
          </p>
        </div>
        <div className={cn("flex shrink-0 items-center gap-1", list && "md:justify-between")}>
          <button
            ref={expandRef}
            type="button"
            onClick={expand}
            aria-label={`Expand ${title} at full size`}
            title="Expand demo"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-muted-foreground outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none sm:min-h-9 sm:min-w-9"
          >
            <ArrowsOutSimple size={14} weight="light" aria-hidden />
          </button>
          <a
            href={`/components/${card.slug}`}
            aria-label={`Open ${title}`}
            onClick={(event) => {
              event.preventDefault()
              navigate(`components/${card.slug}`)
            }}
            className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-9"
          >
            Open page
            <span
              aria-hidden
              className="inline-flex transition-transform duration-200 ease-[var(--ease-snappy)] group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/card:translate-x-0 motion-reduce:group-hover/card:translate-y-0"
            >
              <ArrowUpRight size={12} weight="light" />
            </span>
          </a>
        </div>
      </div>
    </article>
  )
})

const AgentSection = memo(function AgentSection({
  section,
  density,
  filtering,
  total,
  onExpand,
}: {
  section: AgentSectionSpec
  density: Density
  filtering: boolean
  total: number
  onExpand: (slug: string) => void
}) {
  const list = density === "list"
  const count = String(section.cards.length).padStart(2, "0")

  return (
    <section
      id={section.id}
      aria-labelledby={`agents-${section.id}`}
      className="scroll-mt-36 border-t border-border/30 py-10 first:border-t-0 sm:py-14 [content-visibility:auto] [contain-intrinsic-size:auto_1100px]"
    >
      <div className="flex items-center gap-4">
        <span className="font-dotmatrix text-xs text-foreground tabular-nums">
          {section.index}
        </span>
        <h2
          id={`agents-${section.id}`}
          className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          {section.title}
        </h2>
        <span aria-hidden className="hidden h-px flex-1 bg-border/35 sm:block" />
        <span className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase tabular-nums">
          {filtering
            ? `${count} / ${String(total).padStart(2, "0")} demos`
            : `${count} demos`}
        </span>
      </div>
      <p className="mt-3 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
        {section.description}
      </p>

      <div
        className={cn(
          "mt-8 grid auto-rows-fr grid-cols-1 items-stretch gap-5 xl:gap-6",
          !list && "xl:grid-cols-2",
        )}
      >
        {section.cards.map((card, index) => (
          <Reveal
            key={card.slug}
            className={cn("h-full", !list && card.wide && "xl:col-span-2")}
            delayMs={Math.min(index % 4, 3) * 60}
          >
            <DemoCard card={card} density={density} onExpand={onExpand} />
          </Reveal>
        ))}
      </div>
    </section>
  )
})

const CLOSING_LINKS = [
  { label: "Browse all components", href: "/components" },
  { label: "Documentation index", href: "/docs" },
] as const

/* Lowercased haystacks for the filter: title, slug and category per card. */
const SEARCH_INDEX = new Map(
  SECTIONS.flatMap((section) =>
    section.cards.map((card) => {
      const demo = DEMO_BY_SLUG.get(card.slug)
      const haystack = [
        demo?.title ?? card.slug,
        card.slug,
        demo?.category ?? "agents",
      ]
        .join(" ")
        .toLowerCase()
      return [card.slug, haystack] as const
    }),
  ),
)

const CARD_BY_SLUG = new Map(
  SECTIONS.flatMap((section) => section.cards.map((card) => [card.slug, card] as const)),
)

const SECTION_TOTALS = new Map(
  SECTIONS.map((section) => [section.id, section.cards.length] as const),
)

function matchesQuery(slug: string, query: string) {
  return !query || (SEARCH_INDEX.get(slug)?.includes(query) ?? false)
}

export function AgentGallery() {
  const reduceMotion = useReducedMotion()
  const [query, setQuery] = useState("")
  const [density, setDensity] = useState<Density>("grid")
  /* The last opened card stays mounted while the dialog exits, so the
     closing animation never plays against empty content. */
  const [dialog, setDialog] = useState<{ slug: string; open: boolean } | null>(null)
  const [activeId, setActiveId] = useState(SECTIONS[0]?.id ?? "")
  const chipRefs = useRef(new Map<string, HTMLAnchorElement>())

  const normalizedQuery = query.trim().toLowerCase()
  const filtering = normalizedQuery.length > 0

  const visibleSections = useMemo(() => {
    if (!filtering) return SECTIONS
    return SECTIONS.map((section) => ({
      ...section,
      cards: section.cards.filter((card) => matchesQuery(card.slug, normalizedQuery)),
    })).filter((section) => section.cards.length > 0)
  }, [filtering, normalizedQuery])

  const visibleCount = useMemo(
    () => visibleSections.reduce((count, section) => count + section.cards.length, 0),
    [visibleSections],
  )

  const visibleSectionIds = useMemo(
    () => visibleSections.map((section) => section.id),
    [visibleSections],
  )

  /*
   * Track the section crossing the upper-middle band of the viewport so the
   * sticky chip bar always names where the reader is. The band (not a plain
   * threshold) keeps a tall section active for its whole read. Re-observes
   * whenever filtering changes which sections exist.
   */
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    )
    for (const id of visibleSectionIds) {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    }
    return () => observer.disconnect()
  }, [visibleSectionIds])

  /* A filter can hide the active section: fall back to the first visible one
     so the chip bar never highlights a section that is not on the page. */
  useEffect(() => {
    if (visibleSectionIds.length === 0) return
    setActiveId((current) =>
      visibleSectionIds.includes(current) ? current : visibleSectionIds[0],
    )
  }, [visibleSectionIds])

  /* Keep the active chip in view inside the horizontally scrolling bar.
     The first run is skipped so the bar opens resting on its first chip. */
  const chipScrollReady = useRef(false)
  useEffect(() => {
    if (!chipScrollReady.current) {
      chipScrollReady.current = true
      return
    }
    chipRefs.current.get(activeId)?.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }, [activeId, reduceMotion])

  const scrollToSection = useCallback(
    (id: string) => {
      setActiveId(id)
      document.getElementById(id)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      })
    },
    [reduceMotion],
  )

  const openCard = useCallback((slug: string) => {
    setDialog({ slug, open: true })
  }, [])

  const handleDialogOpenChange = useCallback((open: boolean) => {
    setDialog((current) => (current ? { ...current, open } : current))
  }, [])

  const clearFilter = useCallback(() => setQuery(""), [])

  const dialogDemo = dialog ? DEMO_BY_SLUG.get(dialog.slug) : undefined
  const dialogCard = dialog ? CARD_BY_SLUG.get(dialog.slug) : undefined

  const densityOptions = [
    { id: "grid" as const, label: "Grid layout", Icon: SquaresFour },
    { id: "list" as const, label: "List layout", Icon: List },
  ]

  return (
    <article>
      <header className="pt-2 sm:pt-4">
        <div className="flex items-center gap-3 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
          <LatticeLoader grid={3} size="sm" pattern="diagonal" tone="sky" />
          <span>Kumi · Agent interface index</span>
        </div>
        <h1 className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-pretty text-foreground sm:text-5xl">
          Agent gallery
        </h1>
        <p className="mt-5 max-w-[62ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
          Orchestration, node systems, approvals, execution, answers and observability — every
          agent component rendered live on a dotted stage, styled only with design tokens.
        </p>
        <p className="mt-6 font-dotmatrix text-xs tracking-wider text-muted-foreground tabular-nums uppercase">
          {`${FEATURED_COUNT} live demos · ${SECTIONS.length} sections · MIT · tokens only`}
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <MagnifyingGlass
            aria-hidden
            size={16}
            weight="light"
            className="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.stopPropagation()
                setQuery("")
              }
            }}
            placeholder="Filter demos by name, slug or category…"
            aria-label="Filter agent demos"
            className="pr-10 pl-9"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear filter"
              onClick={clearFilter}
              className="absolute top-1/2 right-1 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-8"
            >
              <X size={14} weight="light" aria-hidden />
            </button>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <div
            role="group"
            aria-label="Card density"
            className="flex shrink-0 items-center gap-0.5 rounded-lg border border-border/35 bg-muted/25 p-0.5"
          >
            {densityOptions.map(({ id, label, Icon }) => {
              const selected = density === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  aria-label={label}
                  title={label}
                  onClick={() => setDensity(id)}
                  className={cn(
                    "inline-flex size-11 items-center justify-center rounded-md outline-none transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none sm:size-9",
                    selected
                      ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon size={16} weight="light" aria-hidden />
                </button>
              )
            })}
          </div>
          <p
            role="status"
            aria-live="polite"
            className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase tabular-nums"
          >
            {filtering ? `${visibleCount} / ${FEATURED_COUNT} demos` : `${FEATURED_COUNT} demos`}
          </p>
        </div>
      </div>

      {visibleSections.length > 0 ? (
        <nav
          aria-label="Agent gallery sections"
          className="sticky top-14 z-10 mt-6 -mx-5 border-b border-border/35 bg-background px-5 sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14"
        >
          <div className="flex items-center gap-4">
            <div className="-mx-1 flex flex-1 items-center gap-1.5 overflow-x-auto px-1 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {visibleSections.map((section) => {
                const active = section.id === activeId
                return (
                  <a
                    key={section.id}
                    ref={(node) => {
                      if (node) chipRefs.current.set(section.id, node)
                      else chipRefs.current.delete(section.id)
                    }}
                    href={`#${section.id}`}
                    aria-current={active ? "true" : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      scrollToSection(section.id)
                    }}
                    className={cn(
                      "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-3 font-dotmatrix text-xs tracking-wider uppercase transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none sm:min-h-9",
                      active
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    <span className="tabular-nums">{section.index}</span>
                    <span>{section.navLabel}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "tabular-nums",
                        active ? "text-background/60" : "text-muted-foreground/70",
                      )}
                    >
                      {String(section.cards.length).padStart(2, "0")}
                    </span>
                  </a>
                )
              })}
            </div>
            <p
              aria-hidden
              className="hidden shrink-0 font-dotmatrix text-xs tracking-wider text-muted-foreground tabular-nums uppercase lg:block"
            >
              {`${visibleCount} live demos`}
            </p>
          </div>
        </nav>
      ) : null}

      <div>
        {visibleSections.length > 0 ? (
          visibleSections.map((section) => (
            <AgentSection
              key={section.id}
              section={section}
              density={density}
              filtering={filtering}
              total={SECTION_TOTALS.get(section.id) ?? section.cards.length}
              onExpand={openCard}
            />
          ))
        ) : (
          <div className="flex flex-col items-center gap-4 border-t border-border/30 py-24 text-center">
            <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
              00 matches
            </p>
            <p className="max-w-md text-sm font-normal text-muted-foreground">
              {`Nothing matches “${query.trim()}”. Try a component name, slug or category like “graph” or “approvals”.`}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilter}
              className="mt-2 min-h-11 sm:min-h-9"
            >
              Clear filter
            </Button>
          </div>
        )}
      </div>

      <ExpandDialog
        open={dialog?.open ?? false}
        onOpenChange={handleDialogOpenChange}
        title={dialogDemo?.title ?? dialog?.slug ?? ""}
        slug={dialog?.slug ?? ""}
        category={dialogDemo?.category ?? "Agents"}
        demo={dialogCard?.demo ?? null}
      />

      <section className="flex flex-col gap-4 border-t border-border/30 py-10 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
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
