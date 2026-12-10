import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PlanSteps } from "./plan-steps"
import Example from "./examples/plan-steps"

const steps = [
  { id: "a", label: "Scan repo", state: "done" as const, detail: "0.4s" },
  { id: "b", label: "Write code", state: "pending" as const },
  { id: "c", label: "Ship it", state: "blocked" as const },
]

describe("plan-steps", () => {
  it("renders each step with its written-out status", () => {
    render(<PlanSteps steps={steps} />)
    expect(screen.getByText("Scan repo")).toBeTruthy()
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByText("Pending")).toBeTruthy()
    expect(screen.getByText("Blocked")).toBeTruthy()
    expect(screen.getByText("0.4s")).toBeTruthy()
  })

  it("shows an empty state when there are no steps", () => {
    render(<PlanSteps steps={[]} />)
    expect(screen.getByText("No steps yet.")).toBeTruthy()
  })

  it("reports step toggles by id and keeps boxes read-only without a handler", () => {
    const onStepToggle = vi.fn()
    const { unmount } = render(<PlanSteps steps={steps} onStepToggle={onStepToggle} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Write code" }))
    expect(onStepToggle).toHaveBeenCalledWith("b", true)
    unmount()
    render(<PlanSteps steps={steps} />)
    expect(
      screen.getByRole("checkbox", { name: "Write code" }).hasAttribute("data-disabled"),
    ).toBe(true)
  })

  it("example: checking a step advances the paired plan-progress readout", () => {
    render(<Example />)
    expect(screen.getByText("2/5 · 40%")).toBeTruthy()
    fireEvent.click(screen.getByRole("checkbox", { name: "Implement changes" }))
    expect(screen.getByText("3/5 · 60%")).toBeTruthy()
  })
})
