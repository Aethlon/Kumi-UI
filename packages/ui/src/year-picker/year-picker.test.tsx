import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { YearPicker } from "./year-picker"

describe("YearPicker", () => {
  it("opens the grid and commits a year number", () => {
    const onValueChange = vi.fn()
    render(<YearPicker label="Fiscal year" defaultValue={2027} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Fiscal year/ }))
    fireEvent.click(screen.getByRole("button", { name: "2029" }))
    expect(onValueChange).toHaveBeenCalledWith(2029)
    expect(screen.getByRole("button", { name: /Fiscal year/ }).textContent).toContain("2029")
  })

  it("steps decades and closes on Escape", () => {
    render(<YearPicker label="Year" defaultValue={2027} />)
    fireEvent.click(screen.getByRole("button", { name: /Year/ }))
    fireEvent.click(screen.getByRole("button", { name: "Next decade" }))
    expect(screen.getByRole("dialog").textContent).toContain("2032–2043")
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" })
    expect(screen.queryByRole("dialog")).toBeFalsy()
  })

  it("disables out-of-range years and clears the value", () => {
    const onValueChange = vi.fn()
    render(<YearPicker label="Year" defaultValue={2027} min={2024} max={2028} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Year/ }))
    expect((screen.getByRole("button", { name: "2023" }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(onValueChange).toHaveBeenCalledWith(null)
  })

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    function allowMotion() {
      // tests/setup.ts reports reduced-motion as matching (immediate
      // unmount); opt into motion so the staged exit is observable.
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

    it("announces expanded state and stages the panel exit before unmount", () => {
      allowMotion()
      vi.useFakeTimers()
      render(<YearPicker label="Fiscal year" defaultValue={2027} />)
      const trigger = screen.getByRole("button", { name: /Fiscal year/ })
      expect(trigger.getAttribute("aria-expanded")).toBe("false")

      fireEvent.click(trigger)
      const panel = screen.getByRole("dialog")
      expect(trigger.getAttribute("aria-expanded")).toBe("true")
      expect(panel.getAttribute("data-open")).toBe("true")
      expect(panel.className).toContain("s02-menu-in")

      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" })
      expect(trigger.getAttribute("aria-expanded")).toBe("false")
      const closing = screen.getByRole("dialog")
      expect(closing.getAttribute("data-closed")).toBe("")
      expect(closing.className).toContain("s02-menu-out")

      act(() => {
        vi.advanceTimersByTime(200)
      })
      expect(screen.queryByRole("dialog")).toBeFalsy()
    })

    it("gives the trigger, year cells and footer actions 44px touch targets", () => {
      render(<YearPicker label="Fiscal year" defaultValue={2027} />)
      const trigger = screen.getByRole("button", { name: /Fiscal year/ })
      expect(trigger.className).toContain("min-h-11")

      fireEvent.click(trigger)
      const cell = screen.getByRole("button", { name: "2029" })
      expect(cell.className).toContain("min-h-11")
      expect(cell.className).toContain("active:scale-[0.98]")
      for (const name of ["Clear", "This year"]) {
        expect(screen.getByRole("button", { name }).className).toContain("min-h-11")
      }
    })

    it("stages the hint message open and pops the committed year on the trigger", () => {
      const { container } = render(<YearPicker label="Fiscal year" hint="Pick a year." defaultValue={2027} />)
      const message = container.querySelector('[data-slot="year-picker-message"]') as HTMLElement
      expect(message.getAttribute("data-open")).toBe("true")
      expect(message.className).toContain("[grid-template-rows:1fr]")
      const trigger = screen.getByRole("button", { name: /Fiscal year/ })
      expect(trigger.querySelector(".s02-pop-in")?.textContent).toContain("2027")
    })
  })
})
