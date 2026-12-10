import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentRunTimeline } from "./agent-run-timeline"
import Example from "./examples/agent-run-timeline"

const EVENTS = [
  { time: "00:00:04", title: "Plan approved" },
  {
    time: "00:00:31",
    title: "Searched the repository",
    tool: { name: "search_files", status: "complete" as const, duration: "0.8s" },
  },
  {
    time: "00:01:12",
    title: "Running the test suite",
    tool: { name: "run_tests", status: "running" as const, duration: "12s" },
  },
]

describe("agent-run-timeline", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("pauses, resumes and cancels the run through the stage state", () => {
    const onPause = vi.fn()
    const onCancel = vi.fn()
    const { container } = render(
      <AgentRunTimeline
        runId="RUN-8F31K2"
        progress={{ done: 1, total: 3 }}
        events={EVENTS}
        onPause={onPause}
        onCancel={onCancel}
      />,
    )
    const root = container.querySelector('[data-slot="agent-run-timeline"]')
    expect(root?.getAttribute("data-state")).toBe("running")

    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(onPause).toHaveBeenCalledTimes(1)
    expect(root?.getAttribute("data-state")).toBe("paused")
    expect(screen.getByText("paused")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Resume" }))
    expect(root?.getAttribute("data-state")).toBe("running")

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(root?.getAttribute("data-state")).toBe("cancelled")
  })

  it("staggers timeline rows once on mount and marks running markers", () => {
    const { container } = render(
      <AgentRunTimeline runId="RUN-1" progress={{ done: 0, total: 2 }} events={EVENTS} />,
    )
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(container.querySelectorAll("[data-running]").length).toBeGreaterThanOrEqual(1)
    expect(container.querySelectorAll("[data-complete]").length).toBeGreaterThanOrEqual(1)
  })

  it("animates the empty state instead of snapping it in", () => {
    const { container } = render(
      <AgentRunTimeline runId="RUN-0" progress={{ done: 0, total: 0 }} events={[]} />,
    )
    const empty = screen.getByText("No events yet.")
    // Staged entrance on the empty state itself, never a snapped-in swap.
    expect(empty.className).toContain("s02-pop-in")
    // No timeline list is mounted for an empty run. Scope this to the
    // timeline slot: the header status word legitimately carries its own
    // s02-list-in swap animation, so a container-wide query matches that.
    expect(container.querySelector('[data-slot="timeline"]')).toBeNull()
    // Reduced motion (stubbed true in tests/setup): the final empty state
    // renders statically in the document, never gated behind the entrance.
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    expect(empty).toBeInTheDocument()
    expect(empty.textContent).toBe("No events yet.")
  })
})
