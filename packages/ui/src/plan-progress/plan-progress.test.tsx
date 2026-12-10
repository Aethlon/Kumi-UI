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

  it("carries tone on the indicator, rolls the percent, and eases the fill", () => {
    const { container } = render(<PlanProgress title="Refactor" done={2} total={4} />)
    const section = container.querySelector('[data-slot="plan-progress"]')
    expect(section?.getAttribute("data-tone")).toBe("running")
    expect(section?.className).toContain("s02-list-in")
    expect(container.querySelector(".bg-rx-sky")).toBeTruthy()
    expect(screen.getByText("2/4 · 50%").className).toContain("s02-pop-in")
    const progress = container.querySelector('[data-slot="progress"]')
    expect(progress?.className).toContain("[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]")
    expect(progress?.className).toContain("motion-reduce:[&_[data-slot=progress-indicator]]:transition-none")
  })
})
