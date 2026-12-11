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

  it("connects node centers in vertical orientation without end gaps", () => {
    const { container } = render(<StepNav steps={steps} current={1} orientation="vertical" />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(steps.length - 1)
    // No vertical margins: the rail touches the node bottom and the next node top.
    expect(rails[0]?.className).toContain("min-h-2")
    expect(rails[0]?.className).toContain("w-px")
    expect(rails[0]?.className).not.toContain("my-1")
  })

  it("centers the horizontal connector for every node size", () => {
    // Class math only (jsdom has no layout): connector mt must equal half the node size (sm 24px -> 12px, lg 36px -> 18px).
    const sizes = [
      { size: "sm" as const, node: "size-6", mt: "mt-3" },
      { size: "lg" as const, node: "size-9", mt: "mt-[18px]" },
    ]
    for (const { size, node, mt } of sizes) {
      const { container, unmount } = render(<StepNav steps={steps} current={1} size={size} />)
      const rail = container.querySelector("[data-rail]")
      const nodeEl = container.querySelector(`[data-slot="step-nav-step"]`)
      expect(nodeEl?.className).toContain(node)
      expect(rail?.className).toContain(mt)
      unmount()
    }
  })

  it("marks the current step with a brand border and expands clickable hit areas to 44px", () => {
    const { container } = render(<StepNav steps={steps} current={1} onStepClick={() => {}} />)
    const nodes = container.querySelectorAll('[data-slot="step-nav-step"]')
    // Current indicator carries --brand; the printed state word stays in the aria label.
    expect(nodes[1]?.className).toContain("border-brand/60")
    expect(nodes[1]?.getAttribute("aria-label")).toContain("current step")
    // Clickable (complete) node: press feedback plus an expanded hit area.
    const complete = screen.getByRole("button", { name: /account, completed/i })
    expect(complete.className).toContain("active:scale-[0.92]")
    expect(complete.className).toContain("after:-inset-2")
  })

  it("hides labels in compact mode", () => {
    const { container } = render(<StepNav steps={steps} current={0} showLabels={false} />)
    expect(container.querySelector('[data-slot="step-nav-label"]')).toBeNull()
    expect(container.querySelectorAll('[data-slot="step-nav-step"]')).toHaveLength(3)
  })
})
