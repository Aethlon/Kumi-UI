import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { HighlightPicker } from "./highlight-picker"
import Example from "./examples/highlight-picker"

afterEach(cleanup)

describe("HighlightPicker", () => {
  it("marks the demo clause with the selected mark", () => {
    const { container } = render(<HighlightPicker label="Highlight" defaultValue="amber" text="a highlighted clause here" highlightText="highlighted clause" />)
    const mark = container.querySelector("mark")
    expect(mark?.textContent).toBe("highlighted clause")
    expect(mark?.className).toContain("bg-rx-amber")
  })

  it("gives swatches a 44px touch target and press feedback, and tweens the mark colour", () => {
    const { container } = render(<HighlightPicker label="Highlight" defaultValue="amber" text="a highlighted clause here" highlightText="highlighted clause" />)
    const swatch = screen.getByRole("button", { name: "Highlight Needs review" })
    expect(swatch.className).toContain("min-h-11")
    expect(swatch.className).toContain("active:scale-[0.98]")
    expect(swatch.className).toContain("ease-[var(--ease-snappy)]")
    const mark = container.querySelector("mark")
    expect(mark?.getAttribute("data-mark")).toBe("amber")
    expect(mark?.className).toContain("transition-[background-color]")
    expect(mark?.className).toContain("ease-[var(--ease-smooth)]")
    // The printed word carries the meaning; colour is never alone.
    expect(container.textContent).toContain("Needs review")
  })

  it("moves aria-pressed and the mark when another swatch is picked", () => {
    const { container } = render(<HighlightPicker label="Highlight" defaultValue="amber" text="a highlighted clause here" highlightText="highlighted clause" />)
    fireEvent.click(screen.getByRole("button", { name: "Highlight Verified" }))
    expect(screen.getByRole("button", { name: "Highlight Verified" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "Highlight Needs review" }).getAttribute("aria-pressed")).toBe("false")
    expect(container.querySelector("mark")?.className).toContain("bg-rx-emerald")
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("fires onValueChange when a swatch is pressed", () => {
    const onValueChange = vi.fn()
    render(<HighlightPicker label="Highlight" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Highlight Verified" }))
    expect(onValueChange).toHaveBeenCalledWith("emerald")
  })

  it("clears the mark with the Clear button", () => {
    const onValueChange = vi.fn()
    render(<HighlightPicker label="Highlight" defaultValue="sky" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(onValueChange).toHaveBeenCalledWith("")
  })
})
