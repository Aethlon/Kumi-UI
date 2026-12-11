import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DensitySwitcher } from "./density-switcher"
import Example from "./examples/density-switcher"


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

describe("DensitySwitcher", () => {
  it("renders the example and the default density readout", () => {
    render(<Example />)
    expect(screen.getByText("DENSITY · COMFORTABLE")).toBeTruthy()
  })

  it("emits compact and marks it pressed", () => {
    const onValueChange = vi.fn()
    render(<DensitySwitcher onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Compact" }))
    expect(onValueChange).toHaveBeenCalledWith("compact")
    expect(screen.getByRole("button", { name: "Compact" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("shows dotmatrix codes and is a no-op on the active item", () => {
    const onValueChange = vi.fn()
    render(<DensitySwitcher onValueChange={onValueChange} />)
    expect(screen.getAllByText("COMF").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Comfortable" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("honors controlled value + disabled and exposes data-slot", () => {
    const { container } = render(<DensitySwitcher value="cozy" disabled />)
    expect(container.querySelector('[data-slot="density-switcher"]')).toBeTruthy()
    expect((screen.getByRole("button", { name: "Cozy" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("marks the active density with a brand dot and a 44px touch target", () => {
    const { container } = render(<DensitySwitcher value="compact" />)
    const active = screen.getByRole("button", { name: "Compact" })
    expect(active.className).toContain("min-h-11")
    expect(active.className).toContain("active:scale-[0.98]")
    expect(active.querySelector(".bg-brand")).toBeTruthy()
    expect(container.querySelectorAll(".bg-brand").length).toBe(1)
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("cycles density every 2.6s", () => {
      vi.useFakeTimers()
      const motionSpy = motionEnabled()
      render(<Example />)
      expect(screen.getByText("DENSITY · COMFORTABLE")).toBeTruthy()
      ;[1, 2].forEach(() => {
        act(() => {
          vi.advanceTimersByTime(2600)
        })
      })
      expect(screen.getByText("DENSITY · COMPACT")).toBeTruthy()
      motionSpy.mockRestore()
    })
  })
})
