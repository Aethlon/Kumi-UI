import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RangeBar } from "./range-bar"
import Example from "./examples/range-bar"

afterEach(cleanup)

describe("RangeBar", () => {
  it("renders both handle readouts and the span width", () => {
    const { container } = render(
      <RangeBar
        label="Price range"
        value={[100, 300]}
        min={0}
        max={500}
        formatValue={(v) => `$${v}`}
        marks={[{ value: 150, label: "Starter" }]}
      />,
    )
    expect(screen.getByText("Price range")).toBeTruthy()
    expect(screen.getByText("$100 - $300")).toBeTruthy()
    expect(screen.getByText("40% of range")).toBeTruthy()
    expect(screen.getByText("Starter")).toBeTruthy()
    // Base UI thumbs are visibility-hidden in jsdom; count the range inputs.
    const inputs = container.querySelectorAll('input[type="range"]')
    expect(inputs.length).toBe(2)
    expect(inputs[0]?.getAttribute("aria-valuenow")).toBe("100")
    expect(inputs[1]?.getAttribute("aria-valuenow")).toBe("300")
  })

  it("normalizes inverted handles instead of rendering an invalid span", () => {
    render(<RangeBar label="Budget" value={[80, 20]} min={0} max={100} />)
    expect(screen.getByText("20 - 80")).toBeTruthy()
    expect(screen.getByText("60% of range")).toBeTruthy()
  })

  it("disables both handles when disabled", () => {
    const { container } = render(<RangeBar label="Budget" value={[10, 90]} disabled />)
    const inputs = Array.from(container.querySelectorAll<HTMLInputElement>('input[type="range"]'))
    expect(inputs.length).toBe(2)
    for (const input of inputs) {
      expect(input.disabled).toBe(true)
    }
  })

  it("exposes both controlled handle values on its range inputs", () => {
    const onValueChange = vi.fn()
    const { container } = render(
      <RangeBar label="Budget" value={[10, 90]} onValueChange={onValueChange} />,
    )
    const inputs = container.querySelectorAll('input[type="range"]')
    expect(inputs[0]?.getAttribute("aria-valuenow")).toBe("10")
    expect(inputs[1]?.getAttribute("aria-valuenow")).toBe("90")
    expect(screen.getByText("10 - 90")).toBeTruthy()
  })

  it("renders its interactive example and applies a preset", () => {
    render(<Example />)
    expect(screen.getByText("25/25 products in range")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Up to $150" }))
    expect(screen.getByText("$0 - $150")).toBeTruthy()
    expect(screen.getByText("11/25 products in range")).toBeTruthy()
  })
})
