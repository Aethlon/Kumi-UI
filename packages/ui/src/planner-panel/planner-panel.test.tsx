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

  it("staggers the step list and keeps a touch-sized advance target", () => {
    const { container } = render(
      <PlannerPanel
        steps={[{ id: "s1", title: "Patch rounding", status: "pending" }]}
        onAdvanceStep={() => {}}
      />,
    )
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
    const row = container.querySelector("li[data-status]") as HTMLElement
    expect(row.className).toContain("min-h-11")
    const pill = row.querySelector('[data-slot="agent-status-pill"]')?.parentElement as HTMLElement
    expect(pill.className).toContain("[animation:s02-item-in_200ms_var(--ease-snappy)_both]")
    expect(screen.getByRole("button", { name: /Advance step/ }).className).toContain(
      "max-sm:size-11",
    )
  })

  it("advances a step status from the interactive example", () => {
    render(<PlannerPanelExample />)
    fireEvent.click(screen.getByRole("button", { name: "Advance step Draft the release note" }))
    expect(screen.getAllByText("Running").length).toBeGreaterThan(1)
  })
})
