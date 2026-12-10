import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ApprovalChain } from "./approval-chain"
import type { Approver } from "./approval-chain.types"

const APPROVERS: Approver[] = [
  { id: "maya", name: "Maya Chen", role: "Tech lead", state: "approved", time: "09:14" },
  { id: "jonas", name: "Jonas Park", role: "Security", state: "waiting" },
  { id: "priya", name: "Priya Nair", role: "Release manager", state: "pending" },
]

describe("approval-chain", () => {
  it("renders approvers, progress and the waiting owner", () => {
    const { container } = render(<ApprovalChain approvers={APPROVERS} />)
    expect(container.querySelector('[data-slot="approval-chain"]')).toBeTruthy()
    expect(screen.getByText("Maya Chen")).toBeTruthy()
    expect(screen.getByText("Waiting on Jonas Park")).toBeTruthy()
    expect(screen.getByText("1/3")).toBeTruthy()
    expect(container.querySelector('[data-state="waiting"]')?.getAttribute("aria-current")).toBe("step")
  })

  it("reports approve and deny for the waiting approver", () => {
    const onApprove = vi.fn()
    const onDeny = vi.fn()
    render(<ApprovalChain approvers={APPROVERS} onApprove={onApprove} onDeny={onDeny} />)

    fireEvent.click(screen.getByRole("button", { name: "Approve as Jonas Park" }))
    expect(onApprove).toHaveBeenCalledWith("jonas")

    fireEvent.click(screen.getByRole("button", { name: "Deny as Jonas Park" }))
    expect(onDeny).toHaveBeenCalledWith("jonas")
  })

  it("marks the waiting row as live and keeps entrance motion on the list", () => {
    const { container } = render(<ApprovalChain approvers={APPROVERS} />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(container.querySelector(".s02-breathe")).toBeTruthy()
    expect(container.querySelector('[data-state="waiting"] [data-slot="badge"]')?.className).toContain("s02-pop-in")
  })

  it("shows the blocked state when a denial exists", () => {
    render(
      <ApprovalChain
        approvers={[{ id: "j", name: "Jonas Park", state: "denied" }]}
      />,
    )
    expect(screen.getByText(/Chain blocked/)).toBeTruthy()
  })
})
