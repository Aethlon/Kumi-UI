import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TimerCard } from "./timer-card"
import Example from "./examples/timer-card"

afterEach(() => {
  vi.useRealTimers()
})

describe("TimerCard", () => {
  it("counts down while running and freezes on pause", () => {
    vi.useFakeTimers()
    render(<TimerCard label="Focus" durationMs={60_000} />)
    expect(screen.getByText("01:00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /start/i }))
    act(() => {
      vi.advanceTimersByTime(3_000)
    })
    expect(screen.getByText("00:57")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /pause/i }))
    act(() => {
      vi.advanceTimersByTime(5_000)
    })
    expect(screen.getByText("00:57")).toBeTruthy()
  })

  it("fires onComplete once and offers Restart", () => {
    vi.useFakeTimers()
    const onComplete = vi.fn()
    render(<TimerCard label="Sprint" durationMs={2_000} onComplete={onComplete} />)
    fireEvent.click(screen.getByRole("button", { name: /start/i }))
    act(() => {
      vi.advanceTimersByTime(5_000)
    })
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(screen.getByText("Complete")).toBeTruthy()
    expect(screen.getByRole("button", { name: /restart/i })).toBeTruthy()
  })

  it("reset restores the full duration", () => {
    vi.useFakeTimers()
    render(<TimerCard label="Focus" durationMs={60_000} defaultRunning />)
    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(screen.getByText("00:50")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /reset/i }))
    expect(screen.getByText("01:00")).toBeTruthy()
    expect(screen.getByText("Paused")).toBeTruthy()
  })

  it("example duration switch resets the timer", () => {
    vi.useFakeTimers()
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "30 sec" }))
    expect(screen.getByText("00:30")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /start/i }))
    act(() => {
      vi.advanceTimersByTime(2_000)
    })
    expect(screen.getByText("00:28")).toBeTruthy()
  })

  it("cleans up its interval on unmount", () => {
    vi.useFakeTimers()
    const { unmount } = render(<TimerCard durationMs={60_000} defaultRunning />)
    expect(vi.getTimerCount()).toBeGreaterThan(0)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
