import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { TelemetryStrip } from "./telemetry-strip"

const CHANNELS = [
  { id: "cpu", label: "CPU", value: 42, unit: "%", min: 5, max: 95 },
  { id: "mem", label: "Memory", value: 61, unit: "%", min: 10, max: 95 },
]

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("TelemetryStrip", () => {
  it("ticks values forward on the interval", () => {
    const onTick = vi.fn()
    const { container } = render(
      <TelemetryStrip channels={CHANNELS} intervalMs={1000} onTick={onTick} />,
    )
    expect(container.querySelector('[data-slot="telemetry-strip"]')).toBeTruthy()
    expect(screen.getByText("42")).toBeTruthy()
    expect(screen.getByText("TICK 0000")).toBeTruthy()

    act(() => { vi.advanceTimersByTime(1000) })
    expect(onTick).toHaveBeenCalled()
    expect(screen.queryByText("42")).toBeNull()
    expect(screen.getByText("TICK 0001")).toBeTruthy()
  })

  it("holds values while paused and resumes on toggle", () => {
    const onRunningChange = vi.fn()
    render(
      <TelemetryStrip channels={CHANNELS} intervalMs={1000} onRunningChange={onRunningChange} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Pause updates" }))
    expect(onRunningChange).toHaveBeenCalledWith(false)
    expect(screen.getByText("Paused")).toBeTruthy()

    const held = screen.getByText(/TICK/)
    act(() => { vi.advanceTimersByTime(5000) })
    expect(screen.getByText(/TICK/)).toBe(held)

    fireEvent.click(screen.getByRole("button", { name: "Resume updates" }))
    act(() => { vi.advanceTimersByTime(1000) })
    expect(screen.getByText("TICK 0001")).toBeTruthy()
  })

  it("gives the toggle a 44px press target and fades ticked values in", () => {
    const { container } = render(<TelemetryStrip channels={CHANNELS} intervalMs={1000} />)
    const toggleButton = screen.getByRole("button", { name: "Pause updates" })
    expect(toggleButton.className).toContain("min-h-11")
    expect(toggleButton.className).toContain("active:scale-[0.98]")
    const value = container.querySelector('[data-telemetry-channel="cpu"] .s02-overlay-in')
    expect(value?.textContent).toBe("42")
  })

  it("clears its interval on unmount", () => {
    const clearSpy = vi.spyOn(globalThis, "clearInterval")
    const { unmount } = render(<TelemetryStrip channels={CHANNELS} intervalMs={1000} />)
    unmount()
    expect(clearSpy).toHaveBeenCalled()
  })

  it("respects a controlled paused state", () => {
    render(<TelemetryStrip channels={CHANNELS} running={false} intervalMs={1000} />)
    act(() => { vi.advanceTimersByTime(3000) })
    expect(screen.getByText("42")).toBeTruthy()
    expect(screen.getByText("TICK 0000")).toBeTruthy()
  })
})
