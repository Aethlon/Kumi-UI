import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ApprovalRequestCard } from "./approval-request-card"

const BASE = {
  title: "Deploy to production?",
  description: "RELAY-0420 will restart.",
  command: "kumi deploy --relay RELAY-0420",
  requester: "Maya Chen",
  requesterRole: "On-call reviewer",
  requestedAt: "09:31",
  agent: "Atlas",
  expiresLabel: "Expires 09:46",
}

describe("approval-request-card", () => {
  it("renders the requester, expiry and nested approval prompt", () => {
    const { container } = render(<ApprovalRequestCard {...BASE} />)
    expect(container.querySelector('[data-slot="approval-request-card"]')).toBeTruthy()
    expect(screen.getByText("Maya Chen")).toBeTruthy()
    expect(screen.getByText("On-call reviewer")).toBeTruthy()
    expect(screen.getByText("EXPIRES 09:46")).toBeTruthy()
    expect(screen.getByText("From Atlas")).toBeTruthy()
    expect(container.querySelector('[data-slot="approval-card"]')).toBeTruthy()
  })

  it("reflects the nested decision on the request surface", () => {
    const onApprove = vi.fn()
    const onUndo = vi.fn()
    const { container } = render(
      <ApprovalRequestCard {...BASE} onApprove={onApprove} onUndo={onUndo} />,
    )
    const root = container.querySelector('[data-slot="approval-request-card"]')!
    expect(root.className).toContain("has-[[data-state=approved]]")

    fireEvent.click(screen.getByRole("button", { name: "Approve" }))
    expect(onApprove).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="approval-card"]')?.getAttribute("data-state")).toBe("approved")

    fireEvent.click(screen.getByRole("button", { name: /Undo/ }))
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="approval-card"]')?.getAttribute("data-state")).toBe("pending")
  })

  it("keeps the expiry badge in an entrance state", () => {
    render(<ApprovalRequestCard {...BASE} />)
    expect(screen.getByText("EXPIRES 09:46").className).toContain("s02-pop-in")
  })
})
