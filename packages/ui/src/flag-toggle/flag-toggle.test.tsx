import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

function mockMotionAllowed() {
  vi.spyOn(window, "matchMedia").mockImplementation(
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
      }) as MediaQueryList,
  )
}

import { FlagToggle } from "./flag-toggle"
import { flagToggleVariants } from "./flag-toggle.variants"
import Example from "./examples/flag-toggle"

describe("FlagToggle", () => {
  it("toggles uncontrolled state and reports the change", () => {
    const onCheckedChange = vi.fn()
    render(<FlagToggle label="New checkout" flagKey="flags/checkout.v2" onCheckedChange={onCheckedChange} />)
    const sw = screen.getByRole("switch", { name: "New checkout" })
    expect(sw.getAttribute("aria-checked")).toBe("false")
    expect(screen.getByText("flags/checkout.v2")).toBeTruthy()
    fireEvent.click(sw)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("switch", { name: "New checkout" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("ON")).toBeTruthy()
  })

  it("respects controlled state and disabled", () => {
    render(<FlagToggle label="Locked flag" checked disabled />)
    const sw = screen.getByRole("switch", { name: "Locked flag" })
    expect(sw.getAttribute("data-disabled")).not.toBeNull()
    fireEvent.click(sw)
    expect(sw.getAttribute("aria-checked")).toBe("true")
    expect(flagToggleVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("example readout follows the switch", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("switch", { name: "New checkout flow" }))
    expect(screen.getByText("CHECKOUT.V2 / ON")).toBeTruthy()
  })

  it("root data-state and the printed word track the switch", () => {
    const { container } = render(<FlagToggle label="New checkout" />)
    const root = container.querySelector('[data-slot="flag-toggle"]')
    expect(root?.getAttribute("data-state")).toBe("off")
    expect(screen.getByText("OFF")).toBeTruthy()
    fireEvent.click(screen.getByRole("switch", { name: "New checkout" }))
    expect(root?.getAttribute("data-state")).toBe("on")
    expect(flagToggleVariants({})).toContain("hover:bg-muted/60")
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it("toggles the flag every 2.6s until handed over", () => {
      mockMotionAllowed()
      vi.useFakeTimers()
      const { container } = render(<Example />)
      expect(screen.getByText("CHECKOUT.V2 / OFF")).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("CHECKOUT.V2 / ON")).toBeTruthy()
      expect(
        container.querySelector('[data-slot="flag-toggle"]')?.getAttribute("data-state"),
      ).toBe("on")

      fireEvent.pointerDown(container.querySelector("[data-autoplay]") as Element)
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("CHECKOUT.V2 / ON")).toBeTruthy()
    })
  })
})
