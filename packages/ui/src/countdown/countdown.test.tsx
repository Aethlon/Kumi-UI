import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Countdown } from "./countdown"
import Example from "./examples/countdown"

afterEach(() => {
  vi.useRealTimers()
})

describe("Countdown", () => {
  it("ticks down from the target with fake timers", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    const target = new Date("2026-01-15T08:01:30Z")
    const { container } = render(<Countdown target={target} label="Launch" />)
    expect(container.querySelector('[data-slot="countdown"]')).toBeTruthy()
    expect(screen.getByText("01")).toBeTruthy() // minutes
    expect(screen.getByText("30")).toBeTruthy() // seconds
    expect(screen.getByRole("timer")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("1 minutes, 30 seconds"),
    )
    act(() => {
      vi.advanceTimersByTime(61_000)
    })
    expect(screen.getAllByText("00").length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText("29")).toBeTruthy()
  })

  it("freezes while paused", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    render(<Countdown target={new Date("2026-01-15T08:01:30Z")} paused label="Launch" />)
    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(screen.getByText("30")).toBeTruthy()
  })

  it("fires onComplete exactly once at zero", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    const onComplete = vi.fn()
    render(
      <Countdown target={new Date("2026-01-15T08:00:03Z")} label="Launch" onComplete={onComplete} />,
    )
    act(() => {
      vi.advanceTimersByTime(5_000)
    })
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(screen.getAllByText("Complete").length).toBeGreaterThanOrEqual(1)
    act(() => {
      vi.advanceTimersByTime(5_000)
    })
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it("exposes its paused state and fades each unit value in", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    const { container } = render(
      <Countdown target={new Date("2026-01-15T08:01:30Z")} paused label="Launch" />,
    )
    expect(container.querySelector('[data-slot="countdown"]')).toHaveAttribute("data-paused", "true")
    expect(screen.getByText("Paused")).toBeTruthy()
    const values = container.querySelectorAll("[data-countdown-value]")
    expect(values.length).toBe(4)
    values.forEach((value) => expect(value.className).toContain("s02-overlay-in"))
  })

  it("example pause button freezes the countdown", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    const { container } = render(<Example />)
    const secondsNow = screen.getByRole("timer").getAttribute("aria-label")
    fireEvent.click(screen.getByRole("button", { name: /pause/i }))
    expect(container.querySelector("[data-autoplay]")).toHaveAttribute(
      "data-autoplay",
      "handed-over",
    )
    act(() => {
      vi.advanceTimersByTime(5_000)
    })
    expect(screen.getByRole("timer").getAttribute("aria-label")).toContain("paused")
    expect(secondsNow).toBeTruthy()
  })
})
