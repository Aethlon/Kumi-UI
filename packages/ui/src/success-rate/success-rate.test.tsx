import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SuccessRate } from "./success-rate"
import { SuccessRateExample } from "./examples/success-rate"

describe("SuccessRate", () => {
  it("renders its label and exposes meter values", () => {
    render(<SuccessRate label="Success rate" value={96} outcomes={[true, true, false, true]} />)
    expect(screen.getByText("Success rate")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("96")
    expect(meter.getAttribute("aria-valuemax")).toBe("100")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Success rate")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<SuccessRate label="Success rate" value={96} outcomes={[true, true, false, true]} />)
    expect(container.querySelector('[data-slot="success-rate"]')).toBeTruthy()
  })

  it("derives counts from outcomes", () => {
    render(<SuccessRate label="Success rate" value={75} outcomes={[true, true, false, true]} />)
    expect(screen.getByText("3/4 SUCCEEDED")).toBeTruthy()
  })

  it("prints a tone word for the fill so colour is never the only signal", () => {
    const { container, rerender } = render(<SuccessRate value={100} />)
    expect(container.querySelector("[data-tone-word]")?.textContent).toContain("On target")
    expect(container.querySelector('[data-slot="success-rate"]')?.getAttribute("data-tone")).toBe("brand")
    rerender(<SuccessRate value={96} />)
    expect(container.querySelector("[data-tone-word]")?.textContent).toContain("Near target")
    rerender(<SuccessRate value={80} />)
    expect(container.querySelector("[data-tone-word]")?.textContent).toContain("Below target")
    expect(container.querySelector('[data-slot="success-rate"]')?.getAttribute("data-tone")).toBe("rose")
  })

  it("updates the meter from the interactive example", () => {
    render(<SuccessRateExample />)
    const meters = screen.getAllByRole("meter")
    const before = meters[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Record successful attempt" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
