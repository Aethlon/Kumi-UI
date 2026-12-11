import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MonthPicker } from "./month-picker"

describe("MonthPicker", () => {
  it("opens the grid and commits a YYYY-MM month", () => {
    const onValueChange = vi.fn()
    render(<MonthPicker label="Billing month" defaultValue="2027-01" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Billing month/ }))
    fireEvent.click(screen.getByRole("button", { name: "Mar" }))
    expect(onValueChange).toHaveBeenCalledWith("2027-03")
    expect(screen.getByRole("button", { name: /Billing month/ }).textContent).toContain("Mar 2027")
  })

  it("steps years and closes on Escape into its exit state", () => {
    vi.useFakeTimers()
    try {
      const { container } = render(<MonthPicker label="Month" defaultValue="2027-01" />)
      fireEvent.click(screen.getByRole("button", { name: /Month/ }))
      fireEvent.click(screen.getByRole("button", { name: "Next year" }))
      expect(screen.getByRole("dialog").textContent).toContain("2028")
      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" })
      const panel = container.querySelector('[data-slot="month-picker-panel"]')
      expect(panel?.getAttribute("data-closed")).toBe("true")
      expect(panel?.className).toContain("s02-menu-out")
      expect(screen.getByRole("button", { name: /Month/ }).getAttribute("aria-expanded")).toBe("false")
    } finally {
      vi.useRealTimers()
    }
  })

  it("disables out-of-range months and clears the value", () => {
    const onValueChange = vi.fn()
    render(<MonthPicker label="Month" defaultValue="2027-06" min="2027-03" max="2027-09" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Month/ }))
    expect((screen.getByRole("button", { name: "Jan" }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(onValueChange).toHaveBeenCalledWith(null)
  })
})
describe("MonthPicker panel states and touch targets", () => {
  it("opens the panel on data-open with the menu entrance and 44px month cells", () => {
    const { container } = render(<MonthPicker label="Month" defaultValue="2027-01" />)
    fireEvent.click(screen.getByRole("button", { name: /Month/ }))
    const panel = container.querySelector('[data-slot="month-picker-panel"]')
    expect(panel?.getAttribute("data-open")).toBe("true")
    expect(panel?.className).toContain("s02-menu-in")
    expect(screen.getByRole("button", { name: "Mar" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Next year" }).className).toContain("size-11")
  })

  it("plays the menu exit on data-closed after Escape instead of snapping away", () => {
    vi.useFakeTimers()
    try {
      const { container } = render(<MonthPicker label="Month" defaultValue="2027-01" />)
      fireEvent.click(screen.getByRole("button", { name: /Month/ }))
      fireEvent.keyDown(container.querySelector('[data-slot="month-picker-panel"]') as Element, { key: "Escape" })
      const panel = container.querySelector('[data-slot="month-picker-panel"]')
      expect(panel?.getAttribute("data-closed")).toBe("true")
      expect(panel?.className).toContain("s02-menu-out")
      expect(screen.getByRole("button", { name: /Month/ }).getAttribute("aria-expanded")).toBe("false")
    } finally {
      vi.useRealTimers()
    }
  })

  it("stages the hint reveal open below the trigger", () => {
    const { container } = render(<MonthPicker label="Month" hint="Step years with the arrows." />)
    const feedback = container.querySelector('[data-slot="month-picker-feedback"]')
    expect(feedback?.getAttribute("data-open")).toBe("true")
    expect(feedback?.className).toContain("[grid-template-rows:1fr]")
  })
})
