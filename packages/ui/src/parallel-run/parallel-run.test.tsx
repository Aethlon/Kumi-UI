import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ParallelRun } from "./parallel-run"
import type { ParallelRunTask } from "./parallel-run.types"

const PROMPT = "Which e-bike under $2,000 suits a 15 km hilly commute?"

const WORKING_TASKS: ParallelRunTask[] = [
  {
    id: "torque",
    label: "Search torque tests",
    elapsed: "0.6s",
    steps: [
      { id: "s1", label: "Searching mid-drive torque tests", icon: "search", state: "settled" },
      { id: "s2", label: "Reading 6 reviews", icon: "read", state: "active" },
    ],
  },
  {
    id: "prices",
    label: "Compare prices & warranty",
    elapsed: "1.2s",
    steps: [
      { id: "s3", label: "Rate limited, retrying", icon: "retry", tone: "warning", state: "active" },
    ],
  },
]

const DONE_TASKS: ParallelRunTask[] = [
  {
    id: "torque",
    label: "Search torque tests",
    elapsed: "1.9s",
    done: true,
    result: "3 bikes over 80 Nm",
    steps: [
      { id: "s1", label: "Searching mid-drive torque tests", icon: "search", state: "settled" },
    ],
  },
  {
    id: "prices",
    label: "Compare prices & warranty",
    elapsed: "2.6s",
    done: true,
    result: "Best price $1,849",
    steps: [{ id: "s3", label: "Comparing prices", icon: "price", state: "settled" }],
  },
]

describe("ParallelRun", () => {
  it("renders the prompt, derived split note, tasks, sub-steps and elapsed times", () => {
    render(<ParallelRun prompt={PROMPT} tasks={WORKING_TASKS} />)
    expect(screen.getByText(PROMPT)).toBeTruthy()
    expect(screen.getByText("Split into 2 parallel tasks")).toBeTruthy()
    expect(screen.getByText("Research run")).toBeTruthy()
    expect(screen.getByText("2 agents in parallel")).toBeTruthy()
    expect(screen.getByText("Search torque tests")).toBeTruthy()
    expect(screen.getByText("Searching mid-drive torque tests")).toBeTruthy()
    expect(screen.getByText("0.6s")).toBeTruthy()
  })

  it("shows the working count in the pill while branches run", () => {
    render(<ParallelRun tasks={WORKING_TASKS} />)
    expect(screen.getByText("2 working")).toBeTruthy()
  })

  it("blurs the active sub-step and tones the warning step rose", () => {
    render(<ParallelRun tasks={WORKING_TASKS} />)
    expect(screen.getByText("Reading 6 reviews").className).toContain("blur-[0.6px]")
    expect(screen.getByText("Searching mid-drive torque tests").className).not.toContain(
      "blur-[0.6px]",
    )
    expect(screen.getByText("Rate limited, retrying").className).toContain("text-rx-rose")
  })

  it("turns the pill Done and paints results green when every task finishes", () => {
    const { container } = render(<ParallelRun tasks={DONE_TASKS} />)
    expect(screen.getByText("Done")).toBeTruthy()
    const result = screen.getByText("3 bikes over 80 Nm")
    expect(result.className).toContain("text-rx-emerald")
    expect(screen.getByText("Best price $1,849").className).toContain("text-rx-emerald")
    expect(container.querySelectorAll('[data-task-state="done"]').length).toBe(2)
    expect(screen.getByRole("button", { name: "Reset" })).toBeTruthy()
  })

  it("renders the writing answer with numbered citation lines", () => {
    render(
      <ParallelRun
        tasks={DONE_TASKS}
        phase="writing"
        answer={{
          heading: "The Vela Trail fits best:",
          lines: ["Its 85 Nm mid-drive handles the climbs"],
        }}
      />,
    )
    expect(screen.getByText("Writing")).toBeTruthy()
    expect(screen.getByText("The Vela Trail fits best:")).toBeTruthy()
    expect(screen.getByText("Its 85 Nm mid-drive handles the climbs")).toBeTruthy()
    expect(screen.getByText("1")).toBeTruthy()
  })

  it("renders the stats row with compact token formatting", () => {
    render(
      <ParallelRun
        tasks={WORKING_TASKS}
        stats={{ time: "1.9s", sources: 6, tokens: 16200 }}
      />,
    )
    expect(screen.getByText("Time")).toBeTruthy()
    expect(screen.getByText("1.9s")).toBeTruthy()
    expect(screen.getByText("Sources")).toBeTruthy()
    expect(screen.getByText("6")).toBeTruthy()
    expect(screen.getByText("Tokens")).toBeTruthy()
    expect(screen.getByText("16.2k")).toBeTruthy()
  })

  it("formats sub-thousand tokens without a suffix", () => {
    render(<ParallelRun tasks={WORKING_TASKS} stats={{ time: "0.4s", sources: 0, tokens: 685 }} />)
    expect(screen.getByText("685")).toBeTruthy()
  })

  it("fires onStop from the Stop button", () => {
    const onStop = vi.fn()
    render(<ParallelRun tasks={WORKING_TASKS} onStop={onStop} />)
    fireEvent.click(screen.getByRole("button", { name: "Stop" }))
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it("shows the Stopped pill and a Reset button when stopped", () => {
    render(<ParallelRun tasks={WORKING_TASKS} phase="stopped" />)
    expect(screen.getByText("Stopped")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Reset" })).toBeTruthy()
  })

  it("renders the prompt only when there are no tasks yet", () => {
    const { container } = render(<ParallelRun prompt={PROMPT} tasks={[]} />)
    expect(screen.getByText(PROMPT)).toBeTruthy()
    expect(container.querySelector('[data-slot="parallel-run"]')).toBeTruthy()
    expect(screen.queryByText(/parallel tasks/)).toBeNull()
    expect(screen.queryByText(/agents in parallel/)).toBeNull()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<ParallelRun tasks={WORKING_TASKS} />)
    expect(container.querySelector('[data-slot="parallel-run"]')).toBeTruthy()
  })
})
