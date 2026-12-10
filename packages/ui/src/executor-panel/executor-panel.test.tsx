import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ExecutorPanel } from "./executor-panel"
import { ExecutorPanelExample } from "./examples/executor-panel"

describe("ExecutorPanel", () => {
  it("renders tool runs with exit codes and exposes a data-slot", () => {
    const { container } = render(
      <ExecutorPanel
        runs={[
          { id: "e1", tool: "git.diff", summary: "Inspect the diff", status: "done", duration: "0.4s" },
          { id: "e2", tool: "vitest.run", status: "failed", duration: "2.4s", exitCode: 1 },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="executor-panel"]')).toBeTruthy()
    expect(screen.getByText("vitest.run")).toBeTruthy()
    expect(screen.getByText("EXIT 1")).toBeTruthy()
    // "Succeeded" appears both as the telemetry label and the status pill.
    expect(screen.getAllByText("Succeeded").length).toBeGreaterThanOrEqual(2)
  })

  it("shows an empty state when there are no runs", () => {
    render(<ExecutorPanel runs={[]} />)
    expect(screen.getByText("No tool executions yet.")).toBeTruthy()
  })

  it("advances a run status from the interactive example", () => {
    render(<ExecutorPanelExample />)
    fireEvent.click(screen.getByRole("button", { name: "Advance run notes.write" }))
    expect(screen.getAllByText("Running").length).toBeGreaterThan(1)
  })

  it("prints the success percentage and animates status changes", () => {
    const runs = [
      { id: "e1", tool: "git.diff", status: "done" as const, duration: "0.4s" },
      { id: "e2", tool: "vitest.run", status: "failed" as const, duration: "2.4s", exitCode: 1 },
    ]
    const { container, rerender } = render(<ExecutorPanel runs={runs} />)
    expect(screen.getByText("50%")).toBeTruthy()
    expect(container.querySelector('[data-status="failed"]')).toBeTruthy()
    expect(container.querySelector("span.s02-check-pop")).toBeTruthy()
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
    expect(container.querySelector(".bg-rx-rose")).toBeTruthy()
    expect(screen.getByText("EXIT 1").className).toContain("bg-rx-rose/12")

    rerender(<ExecutorPanel runs={[{ ...runs[0]!, status: "running" }, runs[1]!]} />)
    expect(container.querySelector('[data-status="running"]')).toBeTruthy()
    expect(screen.getByText("0%")).toBeTruthy()
  })

  it("keeps 44px advance targets on touch screens", () => {
    render(
      <ExecutorPanel
        runs={[{ id: "e1", tool: "git.diff", status: "done" }]}
        onAdvanceRun={() => undefined}
      />,
    )
    const advance = screen.getByRole("button", { name: "Advance run git.diff" })
    expect(advance.className).toContain("min-h-11")
    expect(advance.className).toContain("min-w-11")
  })
})
