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

  it("derives the aggregate status from the steps", () => {
    const { container, rerender } = render(
      <PlannerCard steps={[{ id: "s1", title: "One", status: "running" }]} />,
    )
    expect(container.querySelector('[data-status="running"]')).toBeTruthy()
    rerender(<PlannerCard steps={[{ id: "s1", title: "One", status: "failed" }]} />)
    expect(container.querySelector('[data-status="failed"]')).toBeTruthy()
  })

  it("staggers the step dots and keeps a touch-sized advance target", () => {
    const { container } = render(
      <PlannerCard
        steps={[{ id: "s1", title: "One", status: "running" }]}
        onAdvanceStep={() => {}}
      />,
    )
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    const dot = container.querySelector(".s02-list-in [data-status]") as HTMLElement
    expect(dot.className).toContain("transition-[background-color,transform,opacity]")
    expect(screen.getByRole("button", { name: "Advance next step" }).className).toContain(
      "max-sm:min-h-11",
    )
  })

  it("advances the running step from the interactive example", () => {
    render(<PlannerCardExample />)
    expect(screen.getByText("1/4")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Advance next step" }))
    expect(screen.getByText("2/4")).toBeTruthy()
  })
})
