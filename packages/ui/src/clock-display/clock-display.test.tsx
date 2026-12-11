import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ClockDisplay } from "./clock-display"
import Example from "./examples/clock-display"

afterEach(() => {
  vi.useRealTimers()
})

describe("ClockDisplay", () => {
  it("ticks live with fake timers", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:42:30Z"))
    const { container } = render(
      <ClockDisplay label="Ops" locale="en-GB" timeZone="UTC" showDate={false} />,
    )
    expect(container.querySelector('[data-slot="clock-display"]')).toBeTruthy()
    expect(screen.getByText("08:42:30")).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(2_000)
    })
    expect(screen.getByText("08:42:32")).toBeTruthy()
    expect(screen.getByRole("timer")).toHaveAttribute("aria-label", expect.stringContaining("08:42:32"))
  })

  it("pins to a fixed `now` without ticking", () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-01-15T08:00:00Z"))
    render(
      <ClockDisplay
        label="Frozen"
        locale="en-GB"
        timeZone="UTC"
        showDate={false}
        now={new Date("2026-01-15T23:59:58Z")}
      />,
    )
    act(() => {
      vi.advanceTimersByTime(5_000)
    })
    expect(screen.getByText("23:59:58")).toBeTruthy()
  })

  it("example freeze toggle pins the clock", () => {
    const { unmount } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /freeze/i }))
    expect(screen.getByRole("button", { name: /resume live clock/i })).toBeTruthy()
    unmount()
  })

  it("prints a Live/Fixed word beside its indicator dot", () => {
    const { rerender } = render(
      <ClockDisplay label="Ops" locale="en-GB" timeZone="UTC" showDate={false} />,
    )
    const root = screen.getByRole("timer")
    expect(root).toHaveAttribute("data-live", "true")
    expect(screen.getByText("Live")).toBeTruthy()

    rerender(
      <ClockDisplay
        label="Ops"
        locale="en-GB"
        timeZone="UTC"
        showDate={false}
        now={new Date("2026-01-15T08:42:30Z")}
      />,
    )
    expect(root).toHaveAttribute("data-fixed", "true")
    expect(root).not.toHaveAttribute("data-live")
    expect(screen.getByText("Fixed")).toBeTruthy()
  })

  it("living example hands over permanently on freeze", () => {
    const { container, unmount } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    fireEvent.click(screen.getByRole("button", { name: /freeze/i }))
    expect(stage).toHaveAttribute("data-autoplay", "handed-over")
    unmount()
  })
})
