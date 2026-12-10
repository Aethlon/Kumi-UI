import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { HandoffPanel } from "./handoff-panel"
import Example from "./examples/handoff-panel"

const base = {
  fromName: "Atlas",
  fromRole: "planner",
  toName: "Scout",
  summary: "Plan is ready for execution.",
}

describe("handoff-panel", () => {
  it("renders from → to with the summary and meta", () => {
    render(<HandoffPanel {...base} meta="#H-221 · 09:41" />)
    expect(screen.getByText("Atlas")).toBeTruthy()
    expect(screen.getByText("Scout")).toBeTruthy()
    expect(screen.getByText("Plan is ready for execution.")).toBeTruthy()
    expect(screen.getByText("#H-221 · 09:41")).toBeTruthy()
  })

  it("reports accept and decline while pending", () => {
    const onAccept = vi.fn()
    const onDecline = vi.fn()
    render(<HandoffPanel {...base} onAccept={onAccept} onDecline={onDecline} />)
    fireEvent.click(screen.getByRole("button", { name: "Accept handoff" }))
    fireEvent.click(screen.getByRole("button", { name: "Decline" }))
    expect(onAccept).toHaveBeenCalledTimes(1)
    expect(onDecline).toHaveBeenCalledTimes(1)
  })

  it("hides actions once accepted or declined", () => {
    const { rerender } = render(
      <HandoffPanel {...base} state="accepted" onAccept={vi.fn()} />,
    )
    expect(screen.getByText("Accepted by Scout")).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Accept handoff" })).toBeNull()
    rerender(<HandoffPanel {...base} state="declined" onAccept={vi.fn()} />)
    expect(screen.getByText("Declined by Scout")).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Accept handoff" })).toBeNull()
  })

  it("example: accepting swaps the actions for a confirmation", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Accept handoff" }))
    expect(screen.getByText("Accepted by Scout")).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Accept handoff" })).toBeNull()
  })
})
