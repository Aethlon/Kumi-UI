import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { HighlightPicker } from "./highlight-picker"

afterEach(cleanup)

describe("HighlightPicker", () => {
  it("marks the demo clause with the selected mark", () => {
    const { container } = render(<HighlightPicker label="Highlight" defaultValue="amber" text="a highlighted clause here" highlightText="highlighted clause" />)
    const mark = container.querySelector("mark")
    expect(mark?.textContent).toBe("highlighted clause")
    expect(mark?.className).toContain("bg-rx-amber")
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
