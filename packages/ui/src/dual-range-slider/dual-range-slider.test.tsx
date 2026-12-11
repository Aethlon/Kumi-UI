import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DualRangeSlider } from "./dual-range-slider"

afterEach(cleanup)

describe("DualRangeSlider", () => {
  it("renders two slider thumbs", () => {
    render(<DualRangeSlider label="Price range" defaultValue={[20, 80]} />)
    expect(screen.getAllByRole("slider", { hidden: true })).toHaveLength(2)
    expect(screen.getByText("20 – 80")).toBeTruthy()
  })

  it("steps the first thumb with ArrowRight", () => {
    render(<DualRangeSlider label="Price range" defaultValue={[20, 80]} />)
    const [first] = screen.getAllByRole("slider", { hidden: true })
    const before = first.getAttribute("aria-valuenow")
    fireEvent.keyDown(first, { key: "ArrowRight" })
    expect(first.getAttribute("aria-valuenow")).not.toBe(before)
    expect(Number(first.getAttribute("aria-valuenow"))).toBe(Number(before) + 1)
  })

  it("emits sorted ranges from the number inputs and never crosses thumbs", () => {
    const onValueChange = vi.fn()
    render(<DualRangeSlider label="Price range" defaultValue={[20, 80]} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Minimum value"), { target: { value: "90" } })
    expect(onValueChange).toHaveBeenCalledWith([80, 80])
    fireEvent.change(screen.getByLabelText("Maximum value"), { target: { value: "120" } })
    expect(onValueChange).toHaveBeenLastCalledWith([80, 100])
  })

  it("blocks edits while disabled", () => {
    const onValueChange = vi.fn()
    render(<DualRangeSlider label="Price range" defaultValue={[20, 80]} disabled onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Minimum value"), { target: { value: "30" } })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("gives the number inputs 44px mobile targets and pairs the readout dot with printed values", () => {
    const { container } = render(<DualRangeSlider label="Price range" defaultValue={[20, 80]} />)
    for (const label of ["Minimum value", "Maximum value"]) {
      expect((screen.getByLabelText(label) as HTMLInputElement).className).toContain("min-h-11")
    }
    expect(container.innerHTML).toContain("bg-rx-sky")
    expect(screen.getByText("20 – 80").textContent).toContain("20")
  })
})
