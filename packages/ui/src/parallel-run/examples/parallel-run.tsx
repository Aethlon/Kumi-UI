import * as React from "react"

import {
  ParallelRun,
  type ParallelRunAnswer,
  type ParallelRunPhase,
  type ParallelRunStats,
  type ParallelRunSubStep,
  type ParallelRunTask,
} from "@kumi/ui/parallel-run"

/*
 * Scripted engine: a 120ms tick advances a deterministic timeline.
 *
 *   ticks 0-6    planning — prompt only, then the split into 3 tasks
 *   ticks 7-31   working — sub-steps stagger in (blurred while active,
 *                sharp once settled), task 2 is rate-limited then retried,
 *                each branch finishes with a green result at its own pace
 *   ticks 32-64  writing — the answer streams in word-by-word, citation
 *                lines fade in one after another
 *   ticks 65-79  done — pill turns green, Stop becomes Reset, stats freeze
 *
 * Stats integrate per phase: tokens accrue slowly while planning, faster
 * while the agents work, fastest while the answer is written.
 */

const TICK_MS = 120
const LOOP_END = 79
const DONE_AT = 65
const WRITING_AT = 32

const HEADING = "The Vela Trail fits best:"
const ANSWER_LINES = [
  "Its 85 Nm mid-drive handles the climbs",
  "It clears a 15 km round-trip on one charge",
  "At $1,849 it is the best price under $2,000",
]
const LINE_STARTS = [38, 47, 57]

function fmtElapsed(ticks: number): string {
  return `${((ticks * TICK_MS) / 1000).toFixed(1)}s`
}

function tokensAt(tick: number): number {
  if (tick <= 6) return Math.round(tick * 18)
  if (tick <= WRITING_AT) return Math.round(6 * 18 + (tick - 6) * 235)
  return Math.round(6 * 18 + (WRITING_AT - 6) * 235 + (tick - WRITING_AT) * 305)
}

function sourcesAt(tick: number): number {
  if (tick < 7) return 0
  return Math.min(8, 1 + Math.floor((tick - 7) / 7))
}

function revealWords(text: string, tick: number, startTick: number): string {
  const words = text.split(" ")
  const shown = Math.min(words.length, Math.max(0, tick - startTick + 1))
  return words.slice(0, shown).join(" ")
}

function step(
  id: string,
  label: string,
  icon: ParallelRunSubStep["icon"],
  state: ParallelRunSubStep["state"],
  tone?: ParallelRunSubStep["tone"],
): ParallelRunSubStep {
  return { id, label, icon, state, tone }
}

function buildTasks(tick: number): ParallelRunTask[] {
  if (tick < 5) return []

  // Task 1 — torque search: starts tick 7, done tick 23.
  const torqueSteps: ParallelRunSubStep[] = []
  if (tick >= 7) {
    torqueSteps.push(
      step("tq-search", "Searching mid-drive torque tests", "search", tick < 15 ? "active" : "settled"),
    )
  }
  if (tick >= 15) {
    torqueSteps.push(step("tq-read", "Reading 6 reviews", "read", tick < 23 ? "active" : "settled"))
  }

  // Task 2 — prices: starts tick 9, rate-limited ticks 17-22, done tick 31.
  const priceSteps: ParallelRunSubStep[] = []
  if (tick >= 9) {
    priceSteps.push(
      step("pr-compare", "Comparing prices", "price", tick < 17 ? "active" : "settled"),
    )
  }
  if (tick >= 17 && tick < 23) {
    priceSteps.push(
      step("pr-limited", "Rate limited, retrying", "retry", "active", "warning"),
    )
  }
  if (tick >= 23) {
    priceSteps.push(
      step("pr-retried", "Retried after rate limit", "retry", "settled", "done"),
    )
  }
  if (tick >= 23) {
    priceSteps.push(
      step("pr-warranty", "Reading warranty terms", "gear", tick < 31 ? "active" : "settled"),
    )
  }

  // Task 3 — range: starts tick 11, done tick 27.
  const rangeSteps: ParallelRunSubStep[] = []
  if (tick >= 11) {
    rangeSteps.push(
      step("rg-read", "Reading range tests", "read", tick < 19 ? "active" : "settled"),
    )
  }
  if (tick >= 19) {
    rangeSteps.push(
      step("rg-hills", "Checking hill-climb reviews", "search", tick < 27 ? "active" : "settled"),
    )
  }

  return [
    {
      id: "torque",
      label: "Search torque tests",
      elapsed: fmtElapsed(Math.max(0, Math.min(tick, 23) - 7)),
      steps: torqueSteps,
      done: tick >= 23,
      result: tick >= 23 ? "3 bikes over 80 Nm" : undefined,
    },
    {
      id: "prices",
      label: "Compare prices & warranty",
      elapsed: fmtElapsed(Math.max(0, Math.min(tick, 31) - 9)),
      steps: priceSteps,
      done: tick >= 31,
      result: tick >= 31 ? "Best price $1,849" : undefined,
    },
    {
      id: "range",
      label: "Check range for the commute",
      elapsed: fmtElapsed(Math.max(0, Math.min(tick, 27) - 11)),
      steps: rangeSteps,
      done: tick >= 27,
      result: tick >= 27 ? "15 km round trip clear" : undefined,
    },
  ]
}

function buildAnswer(tick: number): ParallelRunAnswer | undefined {
  if (tick < WRITING_AT) return undefined
  const lines = ANSWER_LINES.flatMap((line, index) =>
    tick >= LINE_STARTS[index] ? [revealWords(line, tick, LINE_STARTS[index])] : [],
  )
  return { heading: revealWords(HEADING, tick, WRITING_AT), lines }
}

function buildPhase(tick: number): ParallelRunPhase {
  if (tick < 7) return "planning"
  if (tick < WRITING_AT) return "working"
  if (tick < DONE_AT) return "writing"
  return "done"
}

function buildStats(tick: number): ParallelRunStats {
  const active = Math.min(tick, DONE_AT)
  return {
    time: fmtElapsed(active),
    sources: sourcesAt(active),
    tokens: tokensAt(active),
  }
}

function prefersReducedMotion(): boolean {
  try {
    return (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
  } catch {
    return false
  }
}

function ParallelRunExample() {
  const [reduced] = React.useState(prefersReducedMotion)
  const [tick, setTick] = React.useState(reduced ? DONE_AT : 0)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (reduced || stopped) return
    const id = window.setInterval(() => {
      setTick((value) => (value >= LOOP_END ? 0 : value + 1))
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [reduced, stopped])

  function restart() {
    setStopped(false)
    setTick(0)
  }

  function handleStop() {
    if (stopped || buildPhase(tick) === "done") {
      restart()
      return
    }
    setStopped(true)
  }

  const phase: ParallelRunPhase = stopped ? "stopped" : buildPhase(tick)

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <ParallelRun
        prompt="Which e-bike under $2,000 suits a 15 km hilly commute?"
        tasks={buildTasks(tick)}
        phase={phase}
        answer={buildAnswer(tick)}
        stats={buildStats(tick)}
        onStop={handleStop}
      />
    </div>
  )
}

export default ParallelRunExample
