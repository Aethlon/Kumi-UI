import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TimerDisplay } from "./timer-display"
import Example from "./examples/timer-display"

afterEach(() => {
  vi.useRealTimers()
})

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms)
  })
}

describe("TimerDisplay", () => {
  it("starts, ticks in centiseconds, pauses, and resets", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    const { container } = render(<TimerDisplay label="Session" />)
    expect(container.querySelector('[data-slot="timer-display"]')).toBeTruthy()
    expect(screen.getByText("00:00.00")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /start timer/i }))
    advance(2_400)
    expect(screen.getByText("00:02.40")).toBeTruthy()
    expect(screen.getByRole("timer")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("running"),
    )

    fireEvent.click(screen.getByRole("button", { name: /pause timer/i }))
    advance(2_000)
    expect(screen.getByText("00:02.40")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /reset timer/i }))
    expect(screen.getByText("00:00.00")).toBeTruthy()
    expect(screen.getByRole("timer")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("paused"),
    )
  })

  it("caps at maxMs and fires onComplete once", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    const onComplete = vi.fn()
    render(<TimerDisplay label="Drill" maxMs={1000} onComplete={onComplete} autoStart />)
    advance(3_000)
    expect(screen.getByText("00:01.00")).toBeTruthy()
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it("hides centiseconds when showCentiseconds is false", () => {
    render(<TimerDisplay label="Plain" initialMs={65_000} showCentiseconds={false} />)
    expect(screen.getByText("01:05")).toBeTruthy()
  })

  it("example renders the stopwatch controls", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: /start timer/i })).toBeTruthy()
    expect(screen.getByRole("button", { name: /reset timer/i })).toBeTruthy()
  })
})
