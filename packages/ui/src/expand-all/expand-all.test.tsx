import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ExpandAll } from "./expand-all"
import Example from "./examples/expand-all"


/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts);
   this lets a living-example test observe the motion-allowed loop without
   touching wall-clock timers. */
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

describe("ExpandAll", () => {
  it("renders the example with a count readout", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: /expand all \(1\/2 expanded\)/i })).toBeTruthy()
    expect(screen.getByText("OPEN · 1/2")).toBeTruthy()
  })

  it("fires onExpand on activation", () => {
    const onExpand = vi.fn()
    render(<ExpandAll onExpand={onExpand} />)
    fireEvent.click(screen.getByRole("button", { name: "Expand all" }))
    expect(onExpand).toHaveBeenCalledTimes(1)
  })

  it("expands every group in the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /expand all/i }))
    expect(screen.getByText("OPEN · 2/2")).toBeTruthy()
    expect(screen.getByText("Tokens")).toBeTruthy()
  })

  it("honors disabled and exposes data-slot", () => {
    const { container } = render(<ExpandAll disabled />)
    expect(container.querySelector('[data-slot="expand-all"]')).toBeTruthy()
    expect((screen.getByRole("button", { name: "Expand all" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("keeps a 44px target and animates count changes with a pop", () => {
    const { rerender } = render(<ExpandAll expandedCount={1} totalCount={3} />)
    const button = screen.getByRole("button", { name: /expand all \(1\/3 expanded\)/i })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("focus-visible:ring-3")
    expect(button.querySelector(".s02-pop-in")?.textContent).toBe("1/3")
    rerender(<ExpandAll expandedCount={2} totalCount={3} />)
    expect(
      screen.getByRole("button", { name: /expand all \(2\/3 expanded\)/i }).querySelector(".s02-pop-in")
        ?.textContent,
    ).toBe("2/3")
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("stages group reveals with grid rows and cycles expansion every 2.6s", () => {
      vi.useFakeTimers()
      const motionSpy = motionEnabled()
      const { container } = render(<Example />)
      motionSpy.mockRestore()
      const reveals = container.querySelectorAll('[data-slot="expand-all-group-reveal"]')
      expect((reveals[0] as HTMLElement).style.gridTemplateRows).toBe("1fr")
      expect((reveals[1] as HTMLElement).style.gridTemplateRows).toBe("0fr")
      expect(reveals[0]?.getAttribute("data-open")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("OPEN · 2/2")).toBeTruthy()
      expect((reveals[1] as HTMLElement).style.gridTemplateRows).toBe("1fr")
    })
  })
})
