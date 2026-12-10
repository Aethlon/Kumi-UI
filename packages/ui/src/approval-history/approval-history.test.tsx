import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ApprovalHistory } from "./approval-history"
import type { ApprovalDecision } from "./approval-history.types"

const DECISIONS: ApprovalDecision[] = [
  { id: "d1", title: "Deploy RELAY-0420", decision: "approved", actor: "Maya Chen", time: "09:14", detail: "Restart queued." },
  { id: "d2", title: "Write settings.json", decision: "denied", actor: "Jonas Park", time: "08:57" },
  { id: "d3", title: "Purge stale branches", decision: "expired", actor: "System", time: "08:40" },
]

describe("approval-history", () => {
  it("renders every decision with its badge", () => {
    const { container } = render(<ApprovalHistory decisions={DECISIONS} />)
    expect(container.querySelector('[data-slot="approval-history"]')).toBeTruthy()
    expect(screen.getByText("Deploy RELAY-0420")).toBeTruthy()
    expect(screen.getByText("APPROVED")).toBeTruthy()
    expect(screen.getByText("DENIED")).toBeTruthy()
    expect(screen.getByText("3 DECISIONS")).toBeTruthy()
  })

  it("filters the list and re-enters it with a staggered state", () => {
    const { container } = render(<ApprovalHistory decisions={DECISIONS} />)
    const list = () => container.querySelector("ol")

    fireEvent.click(screen.getByRole("button", { name: "Denied" }))

    expect(screen.queryByText("Deploy RELAY-0420")).toBeNull()
    expect(screen.getByText("Write settings.json")).toBeTruthy()
    expect(list()?.className).toContain("s02-list-in")
    expect(screen.getByRole("button", { name: "Denied" }).getAttribute("data-active")).toBe("true")
    expect(screen.getByText("1 decisions shown")).toBeTruthy()
  })

  it("selects a decision through its interactive row", () => {
    const onSelect = vi.fn()
    render(<ApprovalHistory decisions={DECISIONS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Deploy RELAY-0420, approved by Maya Chen" }))
    expect(onSelect).toHaveBeenCalledWith(DECISIONS[0])
  })

  it("shows an animated empty state when a filter has no matches", () => {
    const { container } = render(<ApprovalHistory decisions={DECISIONS} />)
    fireEvent.click(screen.getByRole("button", { name: "Pending" }))
    const empty = screen.getByText(/No pending decisions/)
    expect(empty.className).toContain("s02-pop-in")
    expect(container.querySelector("ol")).toBeNull()
  })
})
