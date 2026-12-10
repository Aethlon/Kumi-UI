import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RangePresets } from "./range-presets"

afterEach(cleanup)

describe("RangePresets", () => {
  it("renders default preset chips with none pressed initially", () => {
    render(<RangePresets />)
    for (const label of ["Under $50", "$50–$100", "$100–$250", "$250+"]) {
      expect(screen.getByRole("button", { name: label }).getAttribute("aria-pressed")).toBe("false")
    }
  })

  it("emits the preset range on click and marks it pressed", () => {
    const onValueChange = vi.fn()
    render(<RangePresets onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "$100–$250" }))
    expect(onValueChange).toHaveBeenCalledWith({ id: "100-250", label: "$100–$250", min: 100, max: 250 })
    expect(screen.getByRole("button", { name: "$100–$250" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("100 – 250")).toBeTruthy()
  })

  it("does not emit while disabled", () => {
    const onValueChange = vi.fn()
    render(<RangePresets disabled onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Under $50" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
