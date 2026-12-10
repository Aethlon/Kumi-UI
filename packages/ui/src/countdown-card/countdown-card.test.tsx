import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CountdownCard } from "./countdown-card"
import Example from "./examples/countdown-card"

afterEach(() => {
  vi.useRealTimers()
})

function setup(targetIso: string) {
  vi.useFakeTimers()
  vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
  return render(<CountdownCard label="Launch" target={new Date(targetIso)} />)
}

describe("CountdownCard", () => {
  it("renders big day/hour/minute/second units and ticks down", () => {
    const { container } = setup("2026-01-16T09:01:30Z")
    expect(container.querySelector('[data-slot="countdown-card"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-countdown-value]").length).toBe(4)
    expect(screen.getAllByText("01").length).toBeGreaterThanOrEqual(3) // days, hours, minutes
    expect(screen.getByRole("timer")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("1 days, 1 hours, 1 minutes, 30 seconds remaining"),
    )
    act(() => {
      vi.advanceTimersByTime(61_000)
    })
    expect(screen.getByRole("timer").getAttribute("aria-label")).toContain("29 seconds")
  })

  it("pauses from its own control and resumes", () => {
    setup("2026-01-15T08:01:30Z")
    fireEvent.click(screen.getByRole("button", { name: /pause/i }))
    expect(screen.getByText("PAUSED")).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(screen.getByRole("timer").getAttribute("aria-label")).toContain("paused")
    expect(screen.getByRole("timer").getAttribute("aria-label")).toContain("30 seconds")
    fireEvent.click(screen.getByRole("button", { name: /resume/i }))
    act(() => {
      vi.advanceTimersByTime(1_000)
    })
    expect(screen.getByRole("timer").getAttribute("aria-label")).toContain("29 seconds")
  })

  it("fires onComplete exactly once", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    const onComplete = vi.fn()
    render(
      <CountdownCard
        label="Launch"
        target={new Date("2026-01-15T08:00:03Z")}
        onComplete={onComplete}
      />,
    )
    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(screen.getAllByText("Complete").length).toBeGreaterThanOrEqual(1)
  })

  it("example renders a fresh launch window on demand", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    render(<Example />)
    expect(screen.getByText("Launch window")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "New launch window" }))
    expect(screen.getByRole("timer").getAttribute("aria-label")).toContain("35 seconds")
  })
})
