import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { HandoffTimeline } from "./handoff-timeline"
import Example from "./examples/handoff-timeline"

const events = [
  { id: "h1", from: "Atlas", to: "Scout", time: "09:12", state: "accepted" as const },
  { id: "h2", from: "Scout", to: "Relay", time: "09:41", summary: "Payment step flagged." },
]

describe("handoff-timeline", () => {
  it("renders events in order with times, summaries, and state words", () => {
    render(<HandoffTimeline title="Handoffs" events={events} />)
    expect(screen.getByText("2 events")).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
    expect(screen.getByText("accepted")).toBeTruthy()
    expect(screen.getByText("Payment step flagged.")).toBeTruthy()
    const items = screen.getAllByRole("listitem")
    expect(items).toHaveLength(2)
    expect(items[0]?.textContent).toContain("Atlas")
    expect(items[1]?.textContent).toContain("Relay")
  })

  it("shows an empty state when there are no events", () => {
    render(<HandoffTimeline events={[]} />)
    expect(screen.getByText("No handoffs yet.")).toBeTruthy()
    expect(screen.getByText("0 events")).toBeTruthy()
  })

  it("example renders the three-event chain", () => {
    render(<Example />)
    expect(screen.getByText("3 events")).toBeTruthy()
    expect(screen.getByText("pending")).toBeTruthy()
  })
})
