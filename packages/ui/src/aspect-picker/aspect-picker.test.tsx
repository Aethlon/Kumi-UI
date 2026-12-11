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

  it("moves selection with arrow keys and Home/End like a radiogroup", () => {
    const onValueChange = vi.fn()
    render(<AspectPicker onValueChange={onValueChange} />)
    const square = screen.getByRole("radio", { name: "Aspect ratio 1:1" })
    const classic = screen.getByRole("radio", { name: "Aspect ratio 4:3" })

    fireEvent.keyDown(square, { key: "ArrowRight" })
    expect(onValueChange).toHaveBeenCalledWith("4:3")
    expect(classic.getAttribute("aria-checked")).toBe("true")
    expect(document.activeElement).toBe(classic)

    fireEvent.keyDown(classic, { key: "End" })
    expect(onValueChange).toHaveBeenLastCalledWith("3:4")
    expect(screen.getByRole("radio", { name: "Aspect ratio 3:4" }).getAttribute("aria-checked")).toBe(
      "true",
    )

    fireEvent.keyDown(document.activeElement as Element, { key: "Home" })
    expect(onValueChange).toHaveBeenLastCalledWith("1:1")
    expect(square.getAttribute("aria-checked")).toBe("true")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="aspect-picker"]')).toBeTruthy()
  })
})
