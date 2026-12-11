import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FontPicker } from "./font-picker"

afterEach(cleanup)

describe("FontPicker", () => {
  it("renders a radiogroup with the default faces checked", () => {
    render(<FontPicker label="Typeface" defaultValue="serif" />)
    expect(screen.getByRole("radiogroup", { name: "Typeface" })).toBeTruthy()
    const checked = screen.getAllByRole("radio").filter((r) => r.getAttribute("aria-checked") === "true")
    expect(checked).toHaveLength(1)
  })

  it("fires onValueChange when a face is picked", () => {
    const onValueChange = vi.fn()
    render(<FontPicker label="Typeface" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: /Courier mono/ }))
    expect(onValueChange).toHaveBeenCalledWith("mono")
  })

  it("moves between faces with arrow keys", () => {
    const onValueChange = vi.fn()
    render(<FontPicker label="Typeface" defaultValue="serif" onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByRole("radio", { name: /Georgia serif/ }), { key: "ArrowDown" })
    expect(onValueChange).toHaveBeenCalledWith("times")
  })

  it("gives options 44px targets and tracks the value on the root", () => {
    const { container } = render(<FontPicker label="Typeface" defaultValue="serif" />)
    const root = container.querySelector('[data-slot="font-picker"]')
    expect(root?.getAttribute("data-value")).toBe("serif")
    const checked = screen.getByRole("radio", { name: /Georgia serif/ })
    expect(checked.className).toContain("min-h-11")
    expect(checked.className).toContain("active:scale-[0.98]")
    expect(checked.className).toContain("var(--brand)")
    fireEvent.click(screen.getByRole("radio", { name: /Courier mono/ }))
    // Uncontrolled picker follows the click (already covered) and the preview pops.
    expect(screen.getAllByText("The quick brown fox jumps over the lazy dog.").some((el) => el.className.includes("s02-pop-in"))).toBe(true)
  })

  it("blocks selection while disabled", () => {
    const onValueChange = vi.fn()
    render(<FontPicker label="Typeface" disabled onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: /Verdana/ }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
