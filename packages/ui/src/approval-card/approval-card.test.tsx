import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ApprovalCard } from "./approval-card"

describe("approval-card", () => {
  it("renders the pending prompt with risk and command", () => {
    const { container } = render(
      <ApprovalCard
        title="Deploy to production?"
        description="RELAY-0420 restarts."
        command="kumi deploy --relay RELAY-0420"
        risk="high"
      />,
    )
    expect(container.querySelector('[data-slot="approval-card"]')?.getAttribute("data-state")).toBe("pending")
    expect(screen.getByText("Deploy to production?")).toBeTruthy()
    expect(screen.getByText("HIGH RISK")).toBeTruthy()
    expect(screen.getByText("kumi deploy --relay RELAY-0420")).toBeTruthy()
  })

  it("approves, announces the result, then undoes back to pending", () => {
    const onApprove = vi.fn()
    const onUndo = vi.fn()
    const { container } = render(
      <ApprovalCard title="Deploy" onApprove={onApprove} onUndo={onUndo} />,
    )

    fireEvent.click(screen.getByRole("button", { name: "Approve" }))

    expect(onApprove).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="approval-card"]')?.getAttribute("data-state")).toBe("approved")
    const status = screen.getByRole("status")
    expect(status.textContent).toContain("Approved")
    expect(status.getAttribute("aria-live")).toBe("polite")
    expect(status.querySelector(".s02-check-pop")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Undo/ }))
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="approval-card"]')?.getAttribute("data-state")).toBe("pending")
    expect(screen.getByRole("button", { name: "Approve" })).toBeTruthy()
  })

  it("denies with the muted result state", () => {
    const onDeny = vi.fn()
    const { container } = render(<ApprovalCard title="Shell command" onDeny={onDeny} />)

    fireEvent.click(screen.getByRole("button", { name: "Deny" }))

    expect(onDeny).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="approval-card"]')?.getAttribute("data-state")).toBe("denied")
    expect(screen.getByRole("status").textContent).toContain("Denied")
  })

  it("collapses motion under the reduced-motion media query", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    const { container } = render(<ApprovalCard title="Deploy" />)
    expect(container.querySelector('[data-reduced-motion="true"]')).toBeTruthy()
  })
})
