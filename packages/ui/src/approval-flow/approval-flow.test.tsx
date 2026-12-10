import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ApprovalFlow } from "./approval-flow"
import type { ApprovalFlowStep } from "./approval-flow.types"

const STEPS: ApprovalFlowStep[] = [
  { id: "requested", label: "Requested", state: "done", time: "09:12" },
  { id: "review", label: "Human review", state: "current" },
  { id: "approved", label: "Approved", state: "upcoming" },
]

describe("approval-flow", () => {
  it("renders every step with its state label and progress", () => {
    const { container } = render(<ApprovalFlow steps={STEPS} />)
    expect(container.querySelector('[data-slot="approval-flow"]')).toBeTruthy()
    expect(screen.getByText("Human review")).toBeTruthy()
    expect(screen.getByText("CURRENT")).toBeTruthy()
    expect(screen.getByText("33%")).toBeTruthy()
    expect(container.querySelector('[data-state="current"]')).toBeTruthy()
  })

  it("advances only while a step is current", () => {
    const onAdvance = vi.fn()
    const { rerender } = render(<ApprovalFlow steps={STEPS} onAdvance={onAdvance} />)
    fireEvent.click(screen.getByRole("button", { name: "Advance step" }))
    expect(onAdvance).toHaveBeenCalledTimes(1)

    rerender(
      <ApprovalFlow steps={STEPS.map((step) => ({ ...step, state: "done" as const }))} onAdvance={onAdvance} />,
    )
    const button = screen.getByRole("button", { name: "Advance step" }) as HTMLButtonElement
    expect(button.disabled).toBe(true)
    fireEvent.click(button)
    expect(onAdvance).toHaveBeenCalledTimes(1)
  })

  it("runs the connector through the step-node centers", () => {
    const { container } = render(<ApprovalFlow steps={STEPS} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(STEPS.length - 1)
    const node = container.querySelector('[data-state="done"] span[class*="size-7"]')
    // Class math only (jsdom has no layout): node size-7 (28px) at the row corner centers at 14px/14px.
    const nodeSize = Number(node?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4
    expect(Number(rails[0]?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(nodeSize / 2)
    expect(Number(rails[0]?.className.match(/top-(\d+(?:\.\d+)?)/)?.[1]) * 4).toBe(nodeSize / 2)
    // Rows stack with no gap (pb-4 lives inside the row), so h-full ends on the next center.
    expect(rails[0]?.className).toContain("h-full")
  })

  it("animates state glyphs and the live current step", () => {
    const { container } = render(<ApprovalFlow steps={STEPS} />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(container.querySelector('[data-state="done"] .s02-check-pop')).toBeTruthy()
    expect(container.querySelector('[data-state="current"] .s02-breathe')).toBeTruthy()
    expect(container.querySelector('[data-state="current"] span[class*="ring-brand"]')).toBeTruthy()
  })
})
