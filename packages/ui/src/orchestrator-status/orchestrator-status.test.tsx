import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { OrchestratorStatus } from "./orchestrator-status"
import { OrchestratorStatusExample } from "./examples/orchestrator-status"

describe("OrchestratorStatus", () => {
  it("renders delegation counts and exposes a data-slot", () => {
    const { container } = render(
      <OrchestratorStatus
        name="Orchestrator"
        status="running"
        activeDelegations={2}
        completedDelegations={3}
        queuedDelegations={2}
      />,
    )
    expect(container.querySelector('[data-slot="orchestrator-status"]')).toBeTruthy()
    expect(screen.getByText("Orchestrator")).toBeTruthy()
    expect(screen.getByText("43%")).toBeTruthy()
  })

  it("honours an explicit progress override", () => {
    render(
      <OrchestratorStatus
        status="done"
        activeDelegations={0}
        completedDelegations={1}
        queuedDelegations={0}
        progress={100}
      />,
    )
    expect(screen.getByText("100%")).toBeTruthy()
  })

  it("advances counts from the interactive example", () => {
    render(<OrchestratorStatusExample />)
    expect(screen.getByText("43%")).toBeTruthy()
    // Two queued delegations activate first; the third advance completes one.
    fireEvent.click(screen.getByRole("button", { name: "Advance run" }))
    fireEvent.click(screen.getByRole("button", { name: "Advance run" }))
    fireEvent.click(screen.getByRole("button", { name: "Advance run" }))
    expect(screen.getByText("57%")).toBeTruthy()
  })

  it("rolls changed numbers and smooths the progress fill", () => {
    const { container } = render(
      <OrchestratorStatus
        name="Orchestrator"
        status="running"
        activeDelegations={2}
        completedDelegations={3}
        queuedDelegations={2}
      />,
    )
    expect(screen.getByText("43%").className).toContain("s02-pop-in")
    const progress = container.querySelector('[data-slot="progress"]')
    expect(progress?.className).toContain("[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]")
    expect(progress?.className).toContain("motion-reduce:[&_[data-slot=progress-indicator]]:transition-none")
    expect(
      container.querySelector('[data-slot="agent-status-pill"]')?.className,
    ).toContain("transition-colors")
  })
})
