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

  it("clamps min so it cannot pass max", () => {
    const onValueChange = vi.fn()
    render(<PriceRange defaultValue={{ min: 10, max: 100 }} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Min"), { target: { value: "500" } })
    expect(onValueChange).toHaveBeenCalledWith({ min: 100, max: 100 })
  })
})
