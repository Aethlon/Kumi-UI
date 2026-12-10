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
})
