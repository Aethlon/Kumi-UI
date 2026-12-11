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


/* jsdom's setup reports reduced motion; these tests exercise the live loop. */
function allowMotion() {
  const original = window.matchMedia
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  })
  return () =>
    Object.defineProperty(window, "matchMedia", { configurable: true, writable: true, value: original })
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

  it("example autostarts counting and stays user-driven after Pause", () => {
    vi.useFakeTimers()
    const restoreMotion = allowMotion()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    render(<Example />)
    expect(screen.getByRole("button", { name: /pause timer/i })).toBeTruthy()
    expect(screen.getByRole("button", { name: /reset timer/i })).toBeTruthy()

    advance(1_000)
    expect(screen.getByText("00:01.00")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /pause timer/i }))
    expect(screen.getByRole("button", { name: /start timer/i })).toBeTruthy()
    advance(1_000)
    expect(screen.getByText("00:01.00")).toBeTruthy()
    restoreMotion()
  })

  it("gives the controls 44px press targets", () => {
    render(<TimerDisplay label="Session" />)
    const startButton = screen.getByRole("button", { name: /start timer/i })
    expect(startButton.className).toContain("min-h-11")
    expect(startButton.className).toContain("active:scale-[0.98]")
    expect(startButton.className).toContain("focus-visible:ring-3")
  })
})
