import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RangeInput } from "./range-input"

afterEach(cleanup)

describe("RangeInput", () => {
  it("renders a slider thumb and a synced number input", () => {
    render(<RangeInput label="Threshold" defaultValue={42} />)
    expect(screen.getAllByRole("slider", { hidden: true })).toHaveLength(1)
    expect((screen.getByLabelText("Threshold") as HTMLInputElement).value).toBe("42")
  })

  it("emits the typed value on change", () => {
    const onValueChange = vi.fn()
    render(<RangeInput label="Threshold" defaultValue={42} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Threshold"), { target: { value: "55" } })
    expect(onValueChange).toHaveBeenCalledWith(55)
  })

  it("clamps typed values to max", () => {
    const onValueChange = vi.fn()
    render(<RangeInput label="Threshold" defaultValue={42} max={100} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Threshold"), { target: { value: "500" } })
    expect(onValueChange).toHaveBeenCalledWith(100)
  })

  it("exposes the value on the root, animates the readout, and widens touch targets", () => {
    const { container } = render(<RangeInput label="Threshold" defaultValue={42} />)
    const root = container.querySelector('[data-slot="range-input"]')
    expect(root?.getAttribute("data-value")).toBe("42")
    expect(root?.querySelector('[data-slot="slider"]')?.className).toContain(
      "[&_[data-slot=slider-thumb]]:after:-inset-4",
    )
    const input = screen.getByLabelText("Threshold") as HTMLInputElement
    expect(input.className).toContain("pointer-coarse:min-h-11")
    expect(screen.getByText("42").parentElement?.className).toContain("s02-list-in")
  })

  it("blocks edits while disabled", () => {
    const onValueChange = vi.fn()
    render(<RangeInput label="Threshold" defaultValue={42} disabled onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Threshold"), { target: { value: "55" } })
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
