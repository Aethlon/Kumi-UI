import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StepNav } from "./step-nav"

const steps = [
  { id: "account", label: "Account", description: "Name and email" },
  { id: "profile", label: "Profile" },
  { id: "review", label: "Review" },
]

describe("StepNav", () => {
  it("derives complete/current/upcoming states from current", () => {
    const { container } = render(<StepNav steps={steps} current={1} />)
    const nodes = container.querySelectorAll('[data-slot="step-nav-step"]')
    expect(nodes[0]).toHaveAttribute("data-state", "complete")
    expect(nodes[1]).toHaveAttribute("data-state", "current")
    expect(nodes[1]).toHaveAttribute("aria-current", "step")
    expect(nodes[2]).toHaveAttribute("data-state", "upcoming")
  })

  it("calls onStepClick for completed steps but not upcoming steps", () => {
    const onStepClick = vi.fn()
    render(<StepNav steps={steps} current={1} onStepClick={onStepClick} />)
    fireEvent.click(screen.getByRole("button", { name: /account, completed/i }))
    expect(onStepClick).toHaveBeenCalledTimes(1)
    expect(onStepClick.mock.calls[0][0]).toBe(0)
    // Upcoming steps render as inert spans.
    expect(screen.queryByRole("button", { name: /review/i })).toBeNull()
  })

  it("renders error and disabled states without activation", () => {
    render(
      <StepNav
        steps={[
          { id: "a", label: "Billing", state: "error" },
          { id: "b", label: "Locked", state: "disabled" },
        ]}
        current={0}
      />,
    )
    expect(screen.getByRole("img", { name: /billing, needs attention/i })).toBeTruthy()
    expect(screen.getByRole("img", { name: /locked/i })).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("hides labels in compact mode", () => {
    const { container } = render(<StepNav steps={steps} current={0} showLabels={false} />)
    expect(container.querySelector('[data-slot="step-nav-label"]')).toBeNull()
    expect(container.querySelectorAll('[data-slot="step-nav-step"]')).toHaveLength(3)
  })
})
