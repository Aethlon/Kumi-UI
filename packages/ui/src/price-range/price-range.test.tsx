import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PriceRange } from "./price-range"

afterEach(cleanup)

describe("PriceRange", () => {
  it("renders min and max inputs with a readout", () => {
    render(<PriceRange defaultValue={{ min: 25, max: 250 }} maxLimit={500} />)
    expect((screen.getByLabelText("Min") as HTMLInputElement).value).toBe("25")
    expect((screen.getByLabelText("Max") as HTMLInputElement).value).toBe("250")
    expect(screen.getByText("$25 – $250")).toBeTruthy()
  })

  it("updates the range and fires onValueChange", () => {
    const onValueChange = vi.fn()
    render(<PriceRange defaultValue={{ min: 0, max: 100 }} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Max"), { target: { value: "300" } })
    expect(onValueChange).toHaveBeenCalledWith({ min: 0, max: 300 })
    expect(screen.getByText("$0 – $300")).toBeTruthy()
  })

  it("tweens the fill, pops the readout, and holds 44px inputs in a labelled group", () => {
    const { container } = render(<PriceRange defaultValue={{ min: 25, max: 250 }} maxLimit={500} />)
    const group = container.querySelector('[data-slot="price-range"]') as HTMLElement
    expect(group.getAttribute("role")).toBe("group")
    expect(group.getAttribute("aria-label")).toBe("Price range")
    const min = screen.getByLabelText("Min") as HTMLInputElement
    expect(min.className).toContain("min-h-11")
    const fill = container.querySelector('[data-slot="price-range-fill"]') as HTMLElement
    expect(fill.className).toContain("duration-300")
    expect(fill.className).toContain("ease-[var(--ease-smooth)]")
    expect(fill.style.left).toBe("5%")
    const readout = screen.getByText("$25 – $250").closest('[data-slot="price-range-readout"]') as HTMLElement
    expect(readout.className).toContain("s02-pop-in")
    fireEvent.change(screen.getByLabelText("Max"), { target: { value: "300" } })
    expect(screen.getByText("$25 – $300")).toBeTruthy()
  })

  it("clamps min so it cannot pass max", () => {
    const onValueChange = vi.fn()
    render(<PriceRange defaultValue={{ min: 10, max: 100 }} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Min"), { target: { value: "500" } })
    expect(onValueChange).toHaveBeenCalledWith({ min: 100, max: 100 })
  })
})
