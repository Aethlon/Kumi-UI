import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ThroughputBar } from "./throughput-bar"
import { ThroughputBarExample } from "./examples/throughput-bar"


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
describe("ThroughputBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<ThroughputBar label="Requests" value={1240} max={2000} delta={8} />)
    expect(screen.getByText("Requests")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("1240")
    expect(meter.getAttribute("aria-valuemax")).toBe("2000")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Requests")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<ThroughputBar label="Requests" value={1240} max={2000} delta={8} />)
    expect(container.querySelector('[data-slot="throughput-bar"]')).toBeTruthy()
  })

  it("shows the saturation caption and the printed tone word", () => {
    render(<ThroughputBar label="Requests" value={100} max={2000} />)
    expect(screen.getByText(/SATURATION 80%/)).toBeTruthy()
    expect(screen.getByText(/WITHIN PEAK/)).toBeTruthy()
  })

  it("prints the near-saturation word past the tick and eases the fill", () => {
    const { container } = render(<ThroughputBar label="Requests" value={1750} max={2000} />)
    expect(container.querySelector('[data-slot="throughput-bar"]')?.getAttribute("data-tone")).toBe("amber")
    expect(screen.getByText(/NEAR SATURATION/)).toBeTruthy()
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
    const { container } = render(<ThroughputBarExample />)
    const loop = container.querySelector("[data-autoplay]")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("1240")

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("1620")

    if (loop) fireEvent.pointerDown(loop)
    expect(loop?.getAttribute("data-autoplay")).toBe("handed-over")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("1620")
    restoreMotion()
  })
})
