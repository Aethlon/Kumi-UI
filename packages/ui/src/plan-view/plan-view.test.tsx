import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PlanView } from "./plan-view"
import Example from "./examples/plan-view"

const steps = [
  { id: "a", label: "Scan repo", state: "done" as const },
  { id: "b", label: "Write code", state: "pending" as const },
]

describe("plan-view", () => {
  it("renders title, telemetry id, status, and progress counts", () => {
    render(<PlanView title="Checkout refactor" planId="#P-1042" steps={steps} />)
    expect(screen.getByText("Checkout refactor")).toBeTruthy()
    expect(screen.getByText("#P-1042")).toBeTruthy()
    expect(screen.getByText("1 / 2")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50")
  })

  it("shows an empty state when there are no steps", () => {
    render(<PlanView title="Empty plan" steps={[]} />)
    expect(screen.getByText("No steps yet.")).toBeTruthy()
    expect(screen.queryByRole("progressbar")).toBeNull()
  })

  it("reports step toggles by id", () => {
    const onStepToggle = vi.fn()
    render(<PlanView title="Plan" steps={steps} onStepToggle={onStepToggle} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Write code" }))
    expect(onStepToggle).toHaveBeenCalledWith("b", true)
  })

  it("example: checking a step advances the progress readout", () => {
    render(<Example />)
    expect(screen.getByText("2 / 5")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("40")
    fireEvent.click(screen.getByRole("checkbox", { name: "Implement changes" }))
    expect(screen.getByText("3 / 5")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("60")
  })

  it("colors status indicators with intent and stages the meta line", () => {
    const { container } = render(
      <PlanView title="Plan" planId="#P-1" subtitle="Run" status="running" steps={steps} meta="ETA 09:41" />,
    )
    const section = container.querySelector('[data-slot="plan-view"]')
    expect(section?.getAttribute("data-status")).toBe("running")
    expect(section?.className).toContain("s02-list-in")
    expect(section?.className).toContain("[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]")
    expect(container.querySelector(".bg-rx-sky")).toBeTruthy()
    expect(screen.getByText("ETA 09:41").className).toContain("s02-pop-in")
  })
})
