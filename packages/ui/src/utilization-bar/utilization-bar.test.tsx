import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { UtilizationBar } from "./utilization-bar"
import { UtilizationBarExample } from "./examples/utilization-bar"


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
describe("UtilizationBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<UtilizationBar label="CPU utilization" value={68} />)
    expect(screen.getByText("CPU utilization")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("68")
    expect(meter.getAttribute("aria-valuemax")).toBe("100")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("CPU utilization")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<UtilizationBar label="CPU utilization" value={68} />)
    expect(container.querySelector('[data-slot="utilization-bar"]')).toBeTruthy()
  })

  it("turns amber above the optimal band and eases the fill", () => {
    const { container } = render(<UtilizationBar label="CPU utilization" value={93} />)
    expect(container.querySelector('[data-slot="utilization-bar"]')?.getAttribute("data-tone")).toBe("amber")
    expect(screen.getByText("Above optimal")).toBeTruthy()
    expect(container.querySelector('[data-slot="progress-indicator"]')?.className).toContain(
      "ease-[var(--ease-smooth)]",
    )
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("example autoplay cycles the meter and hands over on press", () => {
    vi.useFakeTimers()
    const restoreMotion = allowMotion()
    const { container } = render(<UtilizationBarExample />)
    const loop = container.querySelector("[data-autoplay]")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("68")

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("82")

    if (loop) fireEvent.pointerDown(loop)
    expect(loop?.getAttribute("data-autoplay")).toBe("handed-over")
    restoreMotion()
  })
})
