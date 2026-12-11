import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { TelemetryCard } from "./telemetry-card"

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("TelemetryCard", () => {
  it("renders the starting value, meter and live status", () => {
    const { container } = render(<TelemetryCard label="CPU load" value={64} unit="%" />)
    expect(container.querySelector('[data-slot="telemetry-card"]')).toBeTruthy()
    expect(screen.getByText("64")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
    const meter = container.querySelector("[data-telemetry-meter]") as HTMLElement
    expect(meter.style.width).toBe("64%")
    expect(screen.getByRole("meter", { name: "CPU load" })).toBeTruthy()
  })

  it("sizes the pause control for touch and tweens the status dot", () => {
    const { container } = render(<TelemetryCard label="CPU load" value={42} />)
    const toggle = screen.getByRole("button", { name: "Pause updates" })
    expect(toggle.className).toContain("size-11")
    expect(toggle.className).toContain("active:scale-[0.98]")
    const dot = container.querySelector("[data-telemetry-dot]")
    expect(dot?.className).toContain("transition-colors")
    expect(screen.getByText("Live")).toBeTruthy()
  })

  it("ticks, reports onTick and crosses into Warning", () => {
    const onTick = vi.fn()
    render(<TelemetryCard label="CPU load" value={86} unit="%" warnAt={85} onTick={onTick} />)
    expect(screen.getByText("Warning")).toBeTruthy()
    act(() => { vi.advanceTimersByTime(1200) })
    expect(onTick).toHaveBeenCalled()
    expect(screen.getByText(/T\+0001/)).toBeTruthy()
  })

  it("pauses from the icon button and clears the interval on unmount", () => {
    const clearSpy = vi.spyOn(globalThis, "clearInterval")
    const { unmount } = render(<TelemetryCard label="CPU load" value={50} intervalMs={1000} />)
    fireEvent.click(screen.getByRole("button", { name: "Pause updates" }))
    expect(screen.getByText("Paused")).toBeTruthy()
    act(() => { vi.advanceTimersByTime(5000) })
    expect(screen.getByText(/T\+0000/)).toBeTruthy()
    unmount()
    expect(clearSpy).toHaveBeenCalled()
  })
})
