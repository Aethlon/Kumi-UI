import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PlannerCard } from "./planner-card"
import { PlannerCardExample } from "./examples/planner-card"

describe("PlannerCard", () => {
  it("renders progress counts and exposes a data-slot", () => {
    const { container } = render(
      <PlannerCard
        title="Release plan"
        steps={[
          { id: "s1", title: "Inspect", status: "done" },
          { id: "s2", title: "Patch", status: "running" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="planner-card"]')).toBeTruthy()
    expect(screen.getByText("1/2")).toBeTruthy()
    expect(screen.getByText(/NEXT · PATCH/)).toBeTruthy()
  })

  it("shows an empty next-step line when there are no steps", () => {
    render(<PlannerCard steps={[]} />)
    expect(screen.getByText("NO STEPS YET")).toBeTruthy()
  })

  it("advances the running step from the interactive example", () => {
    render(<PlannerCardExample />)
    expect(screen.getByText("1/4")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Advance next step" }))
    expect(screen.getByText("2/4")).toBeTruthy()
  })
})
