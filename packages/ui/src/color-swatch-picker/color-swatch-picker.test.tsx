import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ColorSwatchPicker } from "./color-swatch-picker"

afterEach(cleanup)

describe("ColorSwatchPicker", () => {
  it("renders a radiogroup of token swatches with one checked", () => {
    render(<ColorSwatchPicker label="Accent color" defaultValue="rx-emerald" />)
    expect(screen.getByRole("radiogroup", { name: "Accent color" })).toBeTruthy()
    expect(screen.getByRole("radio", { name: "Rx emerald" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("rx-emerald")).toBeTruthy()
  })

  it("emits the token value on click", () => {
    const onValueChange = vi.fn()
    render(<ColorSwatchPicker label="Accent color" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Rx rose" }))
    expect(onValueChange).toHaveBeenCalledWith("rx-rose")
  })

  it("moves with arrow keys", () => {
    const onValueChange = vi.fn()
    render(<ColorSwatchPicker label="Accent color" defaultValue="brand" onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByRole("radio", { name: "Brand" }), { key: "ArrowRight" })
    expect(onValueChange).toHaveBeenCalledWith("rx-sky")
  })

  it("gives swatches 44px touch targets, a 0.98 press and a popping check", () => {
    render(<ColorSwatchPicker label="Accent color" defaultValue="rx-emerald" />)
    const selected = screen.getByRole("radio", { name: "Rx emerald" })
    expect(selected.className).toContain("size-11")
    expect(selected.className).toContain("active:scale-[0.98]")
    expect(selected.querySelector(".s02-check-pop")).toBeTruthy()

    fireEvent.click(screen.getByRole("radio", { name: "Rx rose" }))
    const rose = screen.getByRole("radio", { name: "Rx rose" })
    expect(rose.getAttribute("aria-checked")).toBe("true")
    expect(rose.querySelector(".s02-check-pop")).toBeTruthy()
    expect(selected.querySelector(".s02-check-pop")).toBeNull()
  })

  it("blocks selection while disabled", () => {
    const onValueChange = vi.fn()
    render(<ColorSwatchPicker label="Accent color" disabled onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Rx rose" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
