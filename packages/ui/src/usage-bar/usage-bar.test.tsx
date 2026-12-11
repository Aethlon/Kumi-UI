import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { UsageBar } from "./usage-bar"
import { UsageBarExample } from "./examples/usage-bar"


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
describe("UsageBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<UsageBar label="API requests" value={640} max={1000} unit="requests" />)
    expect(screen.getByText("API requests")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("640")
    expect(meter.getAttribute("aria-valuemax")).toBe("1000")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("API requests")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<UsageBar label="API requests" value={640} max={1000} unit="requests" />)
    expect(container.querySelector('[data-slot="usage-bar"]')).toBeTruthy()
  })

  it("turns amber past the warning threshold and prints the tone word", () => {
    const { container } = render(<UsageBar label="API requests" value={920} max={1000} />)
    expect(container.querySelector('[data-slot="usage-bar"]')?.getAttribute("data-tone")).toBe("amber")
    expect(screen.getByText(/NEAR LIMIT/)).toBeTruthy()
    expect(container.querySelector('[data-slot="progress-indicator"]')?.className).toContain(
      "ease-[var(--ease-smooth)]",
    )
  })

  it("clamps the spoken value at the allowance", () => {
    render(<UsageBar label="API requests" value={1200} max={1000} />)
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuetext")).toContain("1,000 of 1,000")
    expect(screen.getByText(/LIMIT REACHED/)).toBeTruthy()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("example autoplay cycles the meter and hands over on press", () => {
    vi.useFakeTimers()
    const restoreMotion = allowMotion()
    const { container } = render(<UsageBarExample />)
    const loop = container.querySelector("[data-autoplay]")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("640")

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("760")

    if (loop) fireEvent.pointerDown(loop)
    expect(loop?.getAttribute("data-autoplay")).toBe("handed-over")
    restoreMotion()
  })
})
