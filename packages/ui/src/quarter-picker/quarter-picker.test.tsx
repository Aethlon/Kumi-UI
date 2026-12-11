import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { QuarterPicker } from "./quarter-picker"

afterEach(cleanup)

describe("QuarterPicker", () => {
  it("renders a radiogroup with the current quarter checked", () => {
    render(<QuarterPicker label="Billing quarter" defaultValue={{ year: 2026, quarter: 3 }} />)
    expect(screen.getByRole("radiogroup", { name: "Billing quarter" })).toBeTruthy()
    const checked = screen.getAllByRole("radio").filter((r) => r.getAttribute("aria-checked") === "true")
    expect(checked).toHaveLength(1)
    expect(screen.getByText("2026 · Q3")).toBeTruthy()
  })

  it("emits the picked quarter and steps across years", () => {
    const onValueChange = vi.fn()
    render(<QuarterPicker label="Quarter" defaultValue={{ year: 2026, quarter: 4 }} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Next quarter" }))
    expect(onValueChange).toHaveBeenCalledWith({ year: 2027, quarter: 1 })
    fireEvent.click(screen.getByRole("radio", { name: /Q2 2027/ }))
    expect(onValueChange).toHaveBeenLastCalledWith({ year: 2027, quarter: 2 })
  })

  it("moves with arrow keys", () => {
    const onValueChange = vi.fn()
    render(<QuarterPicker label="Quarter" defaultValue={{ year: 2026, quarter: 2 }} onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByRole("radio", { name: /Q2 2026/ }), { key: "ArrowRight" })
    expect(onValueChange).toHaveBeenCalledWith({ year: 2026, quarter: 3 })
  })

  it("marks the active quarter, presses at 44px on coarse pointers, and animates the readout", () => {
    render(<QuarterPicker label="Quarter" defaultValue={{ year: 2026, quarter: 2 }} />)
    const active = screen.getByRole("radio", { name: /Q2 2026/ })
    expect(active.getAttribute("data-active")).toBe("true")
    expect(active.className).toContain("active:scale-[0.98]")
    expect(active.className).toContain("min-h-11")
    expect(screen.getByRole("radio", { name: /Q1 2026/ }).getAttribute("data-active")).toBeNull()
    const nav = screen.getByRole("button", { name: "Next quarter" })
    expect(nav.className).toContain("pointer-coarse:min-h-11")
    expect(nav.className).toContain("pointer-coarse:min-w-11")
    expect(nav.className).toContain("focus-visible:bg-accent")
    expect(screen.getByText("2026 · Q2").parentElement?.className).toContain("s02-list-in")
  })

  it("blocks selection while disabled", () => {
    const onValueChange = vi.fn()
    render(<QuarterPicker label="Quarter" defaultValue={{ year: 2026, quarter: 2 }} disabled onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: /Q4 2026/ }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
