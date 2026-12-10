import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PlannerPanel } from "./planner-panel"
import { PlannerPanelExample } from "./examples/planner-panel"

describe("PlannerPanel", () => {
  it("renders steps with status pills and exposes a data-slot", () => {
    const { container } = render(
      <PlannerPanel
        title="Release plan"
        steps={[
          { id: "s1", title: "Inspect the diff", status: "done", owner: "Scout" },
          { id: "s2", title: "Patch rounding", status: "pending" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="planner-panel"]')).toBeTruthy()
    expect(screen.getByText("Inspect the diff")).toBeTruthy()
    expect(screen.getByText("Pending")).toBeTruthy()
  })

  it("shows an empty state when there are no steps", () => {
    render(<PlannerPanel steps={[]} />)
    expect(screen.getByText("No plan steps yet.")).toBeTruthy()
  })

  it("advances a step status from the interactive example", () => {
    render(<PlannerPanelExample />)
    fireEvent.click(screen.getByRole("button", { name: "Advance step Draft the release note" }))
    expect(screen.getAllByText("Running").length).toBeGreaterThan(1)
  })
})
