import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TimelineView } from "./timeline-view"
import type { TimelineViewEvent } from "./timeline-view.types"

const EVENTS: TimelineViewEvent[] = [
  { id: "e1", title: "Deploy started", time: "08:12", description: "Rolling out relay firmware", status: "complete", meta: "#A013F" },
  { id: "e2", title: "Canary healthy", time: "08:31", description: "Error rate flat for 10 minutes", status: "active" },
  { id: "e3", title: "Full rollout", time: "09:00", description: "All relays promoted", status: "pending" },
]

describe("TimelineView", () => {
  it("renders the event list with times and status badges", () => {
    render(<TimelineView title="Morning deploy" events={EVENTS} />)
    expect(screen.getByRole("heading", { name: "Morning deploy" })).toBeTruthy()
    expect(screen.getByText("Deploy started")).toBeTruthy()
    expect(screen.getAllByText("08:12").length).toBeGreaterThan(0)
    expect(screen.getByText("Complete")).toBeTruthy()
  })

  it("selects an event and shows its summary", () => {
    const onEventSelect = vi.fn()
    render(<TimelineView events={EVENTS} onEventSelect={onEventSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Canary healthy/ }))
    expect(screen.getAllByText(/Error rate flat for 10 minutes/).length).toBeGreaterThan(1)
    expect(onEventSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "e2" }))
    expect(screen.getByRole("button", { name: /Canary healthy/ }).getAttribute("aria-pressed")).toBe("true")
  })

  it("shows the empty message for no events", () => {
    render(<TimelineView events={[]} />)
    expect(screen.getByText("No events to show.")).toBeTruthy()
  })
})
