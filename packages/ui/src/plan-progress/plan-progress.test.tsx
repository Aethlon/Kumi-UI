import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PlanProgress } from "./plan-progress"
import Example from "./examples/plan-progress"

describe("plan-progress", () => {
  it("renders clamped counts, percent, tone, and current step", () => {
    render(
      <PlanProgress title="Refactor" done={7} total={5} currentStep="Write code" />,
    )
    expect(screen.getByText("5/5 · 100%")).toBeTruthy()
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByText("Write code")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100")
  })

  it("renders 0% for an empty plan and honours an explicit tone label", () => {
    render(<PlanProgress title="Empty" done={0} total={0} tone="blocked" statusLabel="Paused" />)
    expect(screen.getByText("0/0 · 0%")).toBeTruthy()
    expect(screen.getByText("Paused")).toBeTruthy()
  })

  it("example: advancing a step moves the readout", () => {
    render(<Example />)
    expect(screen.getByText("2/5 · 40%")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Advance step" }))
    expect(screen.getByText("3/5 · 60%")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Reset" }))
    expect(screen.getByText("0/5 · 0%")).toBeTruthy()
  })
})
