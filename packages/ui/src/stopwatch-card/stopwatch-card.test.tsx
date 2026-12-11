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
    expect(screen.getByRole("list", { name: "Laps" }).className).toContain("s02-list-in")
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

  it("example renders already running and counts up", () => {
    vi.useFakeTimers()
    render(<Example />)
    expect(screen.getByText("RUNNING")).toBeTruthy()
    expect(screen.getByRole("button", { name: /pause/i })).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(1_000)
    })
    expect(screen.getByText("00:01.0")).toBeTruthy()
  })

  it("running badge carries a breathing dot beside the printed word", () => {
    const { container } = render(<StopwatchCard label="Build" defaultRunning />)
    const badge = screen.getByText("RUNNING")
    expect(badge.className).toContain("transition-colors")
    expect(badge.querySelector(".s02-breathe")).toBeTruthy()
    expect(container.querySelector('[data-slot="stopwatch-card"]')?.getAttribute("data-running")).toBe("true")
  })

  it("cleans up its interval on unmount", () => {
    vi.useFakeTimers()
    const { unmount } = render(<StopwatchCard defaultRunning />)
    expect(vi.getTimerCount()).toBeGreaterThan(0)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
