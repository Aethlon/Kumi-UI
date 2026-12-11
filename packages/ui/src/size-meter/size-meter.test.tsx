import { act, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SizeMeter } from "./size-meter"
import { SizeMeterExample } from "./examples/size-meter"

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

describe("SizeMeter", () => {
  it("renders its label and exposes meter values", () => {
    render(<SizeMeter label="Bundle size" size={184} budget={250} />)
    expect(screen.getByText("Bundle size")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("184")
    expect(meter.getAttribute("aria-valuemax")).toBe("250")
    expect(meter.getAttribute("aria-label")).toBe("Bundle size")
  })

  it("exposes a data-slot and turns rose when over budget", () => {
    const { container } = render(<SizeMeter size={320} budget={250} />)
    const root = container.querySelector('[data-slot="size-meter"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText(/OVER BY/)).toBeTruthy()
  })

  it("turns amber past the warning threshold with a printed percent", () => {
    const { container } = render(<SizeMeter size={210} budget={250} />)
    const root = container.querySelector('[data-slot="size-meter"]')
    expect(root?.getAttribute("data-tone")).toBe("amber")
    expect(screen.getByText(/84% OF BUDGET/)).toBeTruthy()
  })

  it("cycles sizes in the living example when motion is allowed", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      const { container } = render(<SizeMeterExample />)
      expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("184")
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("140")
      expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("on")
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })

  it("living example stays static under reduced motion", () => {
    const { container } = render(<SizeMeterExample />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("184")
  })
})
