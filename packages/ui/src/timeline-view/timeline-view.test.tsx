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

  it("centers a per-event connector on the markers", () => {
    const { container } = render(<TimelineView events={EVENTS} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(EVENTS.length - 1)
    const marker = container.querySelector('[data-slot="timeline-view-marker"]')
    const button = marker?.closest("button")
    // Class math only (jsdom has no layout): marker mt-1.5 size-3 (12px) inside px-2/py-2 (8px).
    const markerSize = Number(marker?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4
    const insetX = Number(button?.className.match(/px-(\d+(?:\.\d+)?)/)?.[1]) * 4
    const centerY =
      Number(button?.className.match(/py-(\d+(?:\.\d+)?)/)?.[1]) * 4 +
      Number(marker?.className.match(/mt-(\d+(?:\.\d+)?)/)?.[1]) * 4 +
      markerSize / 2
    expect(Number(rails[0]?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(
      insetX + markerSize / 2,
    )
    expect(Number(rails[0]?.className.match(/top-(\d+(?:\.\d+)?)/)?.[1]) * 4).toBe(centerY)
    // Rows stack with no gap and pb-5 lives inside the row, so h-full ends on the next center.
    expect(rails[0]?.className).toContain("h-full")
  })

  it("gives rows a 44px target and animates the detail swap and marker", () => {
    const { container } = render(<TimelineView events={EVENTS} defaultSelectedId="e2" />)
    const row = screen.getByRole("button", { name: /Canary healthy/ })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:bg-accent")
    const detail = container.querySelector('[data-slot="timeline-view-detail"] .s02-overlay-in')
    expect(detail?.textContent).toContain("Canary healthy")
    const marker = row.querySelector('[data-slot="timeline-view-marker"]')
    expect(marker?.className).toContain("scale-110")
    expect(marker?.className).toContain("s02-breathe")
  })

  it("shows the empty message for no events", () => {
    render(<TimelineView events={[]} />)
    expect(screen.getByText("No events to show.")).toBeTruthy()
  })
})
