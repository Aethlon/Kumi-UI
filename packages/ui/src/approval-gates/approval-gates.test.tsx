import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ApprovalGates } from "./approval-gates"
import type { ApprovalGateDecision, ApprovalGateItem } from "./approval-gates"

const GATES: ApprovalGateItem[] = [
  {
    id: "g1",
    agent: "Growth agent",
    tool: "mailer.send",
    action: "Email trial users",
    args: '{ "segment": "trial-14d" }',
    risk: "high",
    holdsSteps: 2,
    beforeThis: ["Updated pricing copy"],
    touches: ["campaigns/trial-14d"],
  },
  {
    id: "g2",
    agent: "Coder",
    tool: "git.apply",
    action: "Change prices",
    args: '{ "file": "pricing.ts" }',
    risk: "medium",
  },
]

const DECIDED: ApprovalGateDecision[] = [
  {
    id: "d-prev",
    agent: "Coder",
    action: "Run the database migration",
    decision: "approved",
    time: "6m ago",
    args: '{ "migration": "add_tier_limits" }',
  },
]

describe("approval-gates", () => {
  it("renders the top gate, the stack counter and the decided history", () => {
    const { container } = render(<ApprovalGates gates={GATES} decided={DECIDED} />)
    expect(container.querySelector('[data-slot="approval-gates"]')).toBeTruthy()
    expect(screen.getByText("Email trial users")).toBeTruthy()
    expect(screen.getByText("1 of 2")).toBeTruthy()
    expect(screen.getByText("Run the database migration")).toBeTruthy()
    expect(screen.getAllByText("Needs you").length).toBeGreaterThan(0)
  })

  it("pages between gates with previous and next", () => {
    render(<ApprovalGates gates={GATES} />)
    fireEvent.click(screen.getByRole("button", { name: "Next gate" }))
    expect(screen.getByText("Change prices")).toBeTruthy()
    expect(screen.getByText("2 of 2")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Previous gate" }))
    expect(screen.getByText("Email trial users")).toBeTruthy()
  })

  it("resolves a gate into history and reports it", () => {
    const onResolve = vi.fn()
    const { container } = render(<ApprovalGates gates={GATES} decided={DECIDED} onResolve={onResolve} />)

    fireEvent.click(screen.getByRole("button", { name: "Approve" }))

    expect(onResolve).toHaveBeenCalledWith("g1", "approved", undefined)
    expect(screen.getByText("Change prices")).toBeTruthy()
    expect(screen.getAllByText("Email trial users").length).toBe(1)
    expect(container.querySelectorAll('[data-slot="approval-gates-history-detail"]')).toHaveLength(2)
  })

  it("reveals context inline with an animated grid state that is inert when closed", () => {
    const { container } = render(<ApprovalGates gates={GATES} />)
    const toggle = screen.getByRole("button", { name: /Full context/ })
    const reveal = () => container.querySelector('[data-slot="approval-gates-context"]')!

    expect(reveal().getAttribute("data-state")).toBe("closed")
    expect(reveal().className).toContain("[grid-template-rows:0fr]")
    expect(reveal().hasAttribute("inert")).toBe(true)

    fireEvent.click(toggle)

    expect(reveal().getAttribute("data-state")).toBe("open")
    expect(reveal().className).toContain("[grid-template-rows:1fr]")
    expect(reveal().className).toContain("transition-[grid-template-rows,opacity]")
    expect(reveal().hasAttribute("inert")).toBe(false)
    expect(screen.getByText("Updated pricing copy")).toBeTruthy()
  })

  it("expands a decided entry and can undo it back into the stack", () => {
    const onUndo = vi.fn()
    const { container } = render(
      <ApprovalGates gates={GATES} decided={DECIDED} onUndo={onUndo} />,
    )
    const detail = () =>
      container.querySelector('[data-slot="approval-gates-history-detail"]')!

    expect(detail().getAttribute("data-state")).toBe("closed")
    expect(detail().hasAttribute("inert")).toBe(true)

    fireEvent.click(screen.getByText("Run the database migration"))

    expect(detail().getAttribute("data-state")).toBe("open")
    expect(detail().hasAttribute("inert")).toBe(false)
    expect(screen.getByText('{ "migration": "add_tier_limits" }')).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(onUndo).toHaveBeenCalledWith("d-prev")
    expect(screen.getByText("Run the database migration")).toBeTruthy()
  })

  it("keeps entrance motion on the gate card and the history list", () => {
    const { container } = render(<ApprovalGates gates={GATES} decided={DECIDED} />)
    expect(container.querySelector(".s02-pop-in")).toBeTruthy()
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Next gate" }).className).toContain("min-h-11")
  })
})
