import { act, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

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

  it("staggers the event list and tweens the state dots", () => {
    const { container } = render(<HandoffTimeline title="Handoffs" events={events} />)
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
    const dot = container.querySelector("li[data-state='accepted'] [data-marker='state-dot']")
    expect(dot?.className).toContain("transition-colors")
    expect(container.querySelector("p.s02-check-pop")?.textContent).toBe("2 events")
    expect(screen.getByText("accepted").className).toContain("bg-rx-emerald/12")
  })

  it("runs the connector through the state-dot centers", () => {
    const { container } = render(<HandoffTimeline title="Handoffs" events={events} />)
    const rails = container.querySelectorAll("[data-rail]")
    expect(rails).toHaveLength(events.length - 1)
    const dot = container.querySelector("li [data-marker='state-dot']")
    // Class math only (jsdom has no layout): dot mt-1.5 size-2.5 (10px) centers at 5px/11px.
    const dotSize = Number(dot?.className.match(/size-(\d+(?:\.\d+)?)/)?.[1]) * 4
    const dotCenterY = Number(dot?.className.match(/mt-(\d+(?:\.\d+)?)/)?.[1]) * 4 + dotSize / 2
    expect(Number(rails[0]?.className.match(/left-\[(\d+(?:\.\d+)?)px\]/)?.[1]) + 0.5).toBe(dotSize / 2)
    expect(Number(rails[0]?.className.match(/top-\[(\d+(?:\.\d+)?)px\]/)?.[1])).toBe(dotCenterY)
    // +1rem crosses the gap-4 row gap, landing on the next dot center.
    expect(rails[0]?.className).toContain("h-[calc(100%+1rem)]")
    expect(container.querySelector("ol")?.className).toContain("gap-4")
  })

  it("autoplays the newest state, then cleans its timer up", () => {
    const media = window.matchMedia
    window.matchMedia = ((query: string) => ({ ...media(query), matches: false })) as typeof window.matchMedia
    vi.useFakeTimers()
    try {
      const { unmount } = render(<Example />)
      expect(screen.getByText(/Latest handoff/).textContent).toContain("pending")
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/Latest handoff/).textContent).toContain("accepted")
      unmount()
      expect(vi.getTimerCount()).toBe(0)
    } finally {
      vi.useRealTimers()
      window.matchMedia = media
    }
  })

  it("stays static under reduced motion", () => {
    vi.useFakeTimers()
    try {
      render(<Example />)
      act(() => {
        vi.advanceTimersByTime(9000)
      })
      expect(screen.getByText(/Latest handoff/).textContent).toContain("pending")
    } finally {
      vi.useRealTimers()
    }
  })

  it("reveals the empty state with motion", () => {
    render(<HandoffTimeline events={[]} />)
    expect(screen.getByText("No handoffs yet.").className).toContain("s02-reveal")
  })
})
