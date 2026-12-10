import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { OrchestratorPanel } from "./orchestrator-panel"
import { OrchestratorPanelExample } from "./examples/orchestrator-panel"

describe("OrchestratorPanel", () => {
  it("renders delegations with assignees and exposes a data-slot", () => {
    const { container } = render(
      <OrchestratorPanel
        delegations={[
          { id: "d1", title: "Patch rounding", assignee: "Builder", status: "running", dispatchedAt: "DSP-1041" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="orchestrator-panel"]')).toBeTruthy()
    expect(screen.getByText("Patch rounding")).toBeTruthy()
    expect(screen.getByText("Builder")).toBeTruthy()
  })

  it("shows an empty state when there are no delegations", () => {
    render(<OrchestratorPanel delegations={[]} />)
    expect(screen.getByText("No delegations yet.")).toBeTruthy()
  })

  it("advances a delegation from the interactive example", () => {
    const { container } = render(<OrchestratorPanelExample />)
    fireEvent.click(
      screen.getByRole("button", { name: "Advance delegation Patch currency rounding" }),
    )
    const pills = container.querySelectorAll('[data-slot="agent-status-pill"]')
    expect([...pills].filter((p) => p.getAttribute("data-status") === "waiting").length).toBeGreaterThan(1)
  })

  it("rolls counts, staggers rows, and smooths the progress fill", () => {
    const { container } = render(
      <OrchestratorPanel
        delegations={[
          { id: "d1", title: "Patch rounding", assignee: "Builder", status: "running" },
          { id: "d2", title: "Review patch", assignee: "Checker", status: "done" },
        ]}
      />,
    )
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(container.querySelectorAll(".s02-pop-in").length).toBeGreaterThanOrEqual(4)
    const progress = container.querySelector('[data-slot="progress"]')
    expect(progress?.className).toContain("[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]")
    expect(progress?.className).toContain("motion-reduce:[&_[data-slot=progress-indicator]]:transition-none")
    expect(
      container.querySelector('[data-slot="agent-status-pill"]')?.className,
    ).toContain("transition-colors")
  })
})
