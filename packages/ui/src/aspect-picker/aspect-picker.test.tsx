import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AspectPicker } from "./aspect-picker"
import Example from "./examples/aspect-picker"

describe("AspectPicker", () => {
  it("selects a ratio and reports it", () => {
    const onValueChange = vi.fn()
    render(<AspectPicker onValueChange={onValueChange} />)
    const wide = screen.getByRole("radio", { name: "Aspect ratio 16:9" })
    fireEvent.click(wide)
    expect(onValueChange).toHaveBeenCalledWith("16:9")
    expect(wide.getAttribute("aria-checked")).toBe("true")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="aspect-picker"]')).toBeTruthy()
  })
})
