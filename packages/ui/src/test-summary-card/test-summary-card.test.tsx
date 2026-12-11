import { act, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TestSummaryCard } from "./test-summary-card"
import { TestSummaryCardExample } from "./examples/test-summary-card"

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed autoplay states. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("TestSummaryCard", () => {
  it("renders counts and a meter valuetext with all outcomes", () => {
    render(<TestSummaryCard passed={1281} failed={3} skipped={12} durationLabel="48s" />)
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("1281")
    expect(meter.getAttribute("aria-valuemax")).toBe("1296")
    expect(meter.getAttribute("aria-valuetext")).toContain("1281 passed, 3 failed, 12 skipped")
    expect(screen.getByText("48s")).toBeTruthy()
    expect(screen.getByText(/3 FAILING/)).toBeTruthy()
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<TestSummaryCard passed={0} failed={0} />)
    const root = container.querySelector('[data-slot="test-summary-card"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-state")).toBe("empty")
    expect(screen.getByText(/No tests ran yet/)).toBeTruthy()
  })

  it("reports failing and passing states from its counts", () => {
    const { container, rerender } = render(<TestSummaryCard passed={10} failed={2} />)
    const root = container.querySelector('[data-slot="test-summary-card"]')
    expect(root?.getAttribute("data-state")).toBe("failing")
    rerender(<TestSummaryCard passed={12} failed={0} />)
    expect(root?.getAttribute("data-state")).toBe("passing")
    expect(screen.getByText(/100% PASS RATE/)).toBeTruthy()
  })

  it("living example cycles failing to all-passing on its autoplay loop", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      const { container } = render(<TestSummaryCardExample />)
      const first = container.querySelectorAll('[data-slot="test-summary-card"]')[0]
      expect(first?.getAttribute("data-state")).toBe("failing")
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(first?.getAttribute("data-state")).toBe("passing")
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })

  it("living example stays static under reduced motion", () => {
    const { container } = render(<TestSummaryCardExample />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
    const first = container.querySelectorAll('[data-slot="test-summary-card"]')[0]
    expect(first?.getAttribute("data-state")).toBe("failing")
  })
})
