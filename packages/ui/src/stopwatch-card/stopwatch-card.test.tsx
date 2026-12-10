import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { StopwatchCard } from "./stopwatch-card"
import Example from "./examples/stopwatch-card"

afterEach(() => {
  vi.useRealTimers()
})

describe("StopwatchCard", () => {
  it("counts up from zero while running", () => {
    vi.useFakeTimers()
    render(<StopwatchCard label="Build" />)
    expect(screen.getByText("00:00.0")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /start/i }))
    act(() => {
      vi.advanceTimersByTime(1_500)
    })
    expect(screen.getByText("00:01.5")).toBeTruthy()
    expect(screen.getByText("RUNNING")).toBeTruthy()
  })

  it("records laps with splits while running", () => {
    vi.useFakeTimers()
    const onLap = vi.fn()
    render(<StopwatchCard label="Build" onLap={onLap} />)
    fireEvent.click(screen.getByRole("button", { name: /start/i }))
    act(() => {
      vi.advanceTimersByTime(1_000)
    })
    fireEvent.click(screen.getByRole("button", { name: /lap/i }))
    expect(onLap).toHaveBeenCalledWith({ index: 1, elapsedMs: 1000, deltaMs: 1000 })
    expect(screen.getByText("Lap 1")).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    fireEvent.click(screen.getByRole("button", { name: /lap/i }))
    expect(screen.getByText("Lap 2")).toBeTruthy()
    expect(onLap).toHaveBeenLastCalledWith({ index: 2, elapsedMs: 1500, deltaMs: 500 })
  })

  it("disables Lap while paused and resets laps", () => {
    vi.useFakeTimers()
    render(<StopwatchCard label="Build" />)
    expect(screen.getByRole("button", { name: /lap/i })).toHaveProperty("disabled", true)
    fireEvent.click(screen.getByRole("button", { name: /start/i }))
    act(() => {
      vi.advanceTimersByTime(2_000)
    })
    fireEvent.click(screen.getByRole("button", { name: /lap/i }))
    expect(screen.getByText("Lap 1")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /reset/i }))
    expect(screen.getByText("00:00.0")).toBeTruthy()
    expect(screen.getByText("No laps yet")).toBeTruthy()
  })

  it("example renders and starts", () => {
    vi.useFakeTimers()
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /start/i }))
    act(() => {
      vi.advanceTimersByTime(1_000)
    })
    expect(screen.getByText("00:01.0")).toBeTruthy()
  })

  it("cleans up its interval on unmount", () => {
    vi.useFakeTimers()
    const { unmount } = render(<StopwatchCard defaultRunning />)
    expect(vi.getTimerCount()).toBeGreaterThan(0)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
