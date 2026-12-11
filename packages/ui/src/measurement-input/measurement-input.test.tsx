import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MeasurementInput } from "./measurement-input"

afterEach(cleanup)

describe("MeasurementInput", () => {
  it("renders a labelled numeric field with a unit select", () => {
    render(<MeasurementInput label="Length" units={["cm", "m", "mm"]} defaultValue="128" defaultUnit="cm" />)
    const input = screen.getByLabelText("Length") as HTMLInputElement
    expect(input.value).toBe("128")
    expect(input.inputMode).toBe("decimal")
    const select = screen.getByLabelText("Length unit") as HTMLSelectElement
    expect(select.value).toBe("cm")
    expect(document.querySelector('[data-slot="measurement-input"]')).toBeTruthy()
  })

  it("reports value + unit changes and unit changes", () => {
    const onValueChange = vi.fn()
    const onUnitChange = vi.fn()
    render(
      <MeasurementInput
        label="Mass"
        units={["kg", "g"]}
        defaultValue="72"
        defaultUnit="kg"
        onValueChange={onValueChange}
        onUnitChange={onUnitChange}
      />
    )
    fireEvent.change(screen.getByLabelText("Mass"), { target: { value: "5" } })
    expect(onValueChange).toHaveBeenCalledWith("5", "kg")
    fireEvent.change(screen.getByLabelText("Mass unit"), { target: { value: "g" } })
    expect(onUnitChange).toHaveBeenCalledWith("g")
    expect(onValueChange).toHaveBeenLastCalledWith("5", "g")
  })

  it("defaults the unit to the first option", () => {
    render(<MeasurementInput label="Width" units={["mm", "cm"]} defaultValue="10" />)
    expect((screen.getByLabelText("Width unit") as HTMLSelectElement).value).toBe("mm")
  })
})
describe("MeasurementInput feedback and unit touch target", () => {
  it("stages the error reveal open with the printed message", () => {
    const { container } = render(<MeasurementInput label="Length" error="Enter a length" />)
    const feedback = container.querySelector('[data-slot="measurement-input-feedback"]')
    expect(feedback?.getAttribute("data-open")).toBe("true")
    expect(feedback?.className).toContain("[grid-template-rows:1fr]")
    expect(screen.getByLabelText("Length unit").className).toContain("pointer-coarse:min-h-11")
  })

  it("keeps feedback closed with a hint staged open instead", () => {
    const { container } = render(<MeasurementInput label="Length" hint="Centimetres preferred" />)
    const feedback = container.querySelector('[data-slot="measurement-input-feedback"]')
    expect(feedback?.getAttribute("data-open")).toBe("true")
    expect(screen.getByText("Centimetres preferred")).toBeTruthy()
  })
})
