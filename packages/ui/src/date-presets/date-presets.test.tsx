import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DatePresets } from "./date-presets"

const REFERENCE = new Date(2026, 5, 15, 12, 0, 0)

afterEach(cleanup)

describe("DatePresets", () => {
  it("renders the standard period chips", () => {
    render(<DatePresets referenceDate={REFERENCE} />)
    for (const label of ["Today", "Yesterday", "Last 7 days", "Last 30 days", "This month", "Year to date"]) {
      expect(screen.getByRole("button", { name: label })).toBeTruthy()
    }
  })

  it("emits the last-7-days range relative to the reference date", () => {
    const onValueChange = vi.fn()
    render(<DatePresets referenceDate={REFERENCE} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Last 7 days" }))
    expect(onValueChange).toHaveBeenCalledTimes(1)
    const selection = onValueChange.mock.calls[0][0]
    expect(selection.id).toBe("last-7-days")
    expect(selection.start.getFullYear()).toBe(2026)
    expect(selection.start.getMonth()).toBe(5)
    expect(selection.start.getDate()).toBe(9)
    expect(selection.end.getDate()).toBe(15)
    expect(selection.end.getHours()).toBe(23)
    expect(screen.getByRole("button", { name: "Last 7 days" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("emits this-month boundaries", () => {
    const onValueChange = vi.fn()
    render(<DatePresets referenceDate={REFERENCE} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "This month" }))
    const selection = onValueChange.mock.calls[0][0]
    expect(selection.start.getDate()).toBe(1)
    expect(selection.end.getDate()).toBe(30)
  })

  it("marks the selected chip with a brand dot beside its printed label and stages the readout", () => {
    const { container } = render(<DatePresets referenceDate={REFERENCE} defaultValue="last-7-days" />)
    const chip = screen.getByRole("button", { name: /Last 7 days/ })
    expect(chip.getAttribute("aria-pressed")).toBe("true")
    expect(chip.className).toContain("min-h-11")
    expect(chip.className).toContain("active:scale-[0.98]")
    expect(chip.innerHTML).toContain("bg-brand")
    const message = container.querySelector('[data-slot="date-presets-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(message.className).toContain("[grid-template-rows:1fr]")
    expect(message.innerHTML).toContain("bg-rx-emerald")
  })

  it("collapses the readout region before any selection", () => {
    const { container } = render(<DatePresets referenceDate={REFERENCE} />)
    const message = container.querySelector('[data-slot="date-presets-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBeNull()
    expect(message.className).toContain("[grid-template-rows:0fr]")
  })
})
