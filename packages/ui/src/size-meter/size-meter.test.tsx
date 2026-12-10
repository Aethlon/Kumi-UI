import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SizeMeter } from "./size-meter"
import { SizeMeterExample } from "./examples/size-meter"

describe("SizeMeter", () => {
  it("renders its label and exposes meter values", () => {
    render(<SizeMeter label="Bundle size" size={184} budget={250} />)
    expect(screen.getByText("Bundle size")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("184")
    expect(meter.getAttribute("aria-valuemax")).toBe("250")
    expect(meter.getAttribute("aria-label")).toBe("Bundle size")
  })

  it("exposes a data-slot and turns rose when over budget", () => {
    const { container } = render(<SizeMeter size={320} budget={250} />)
    const root = container.querySelector('[data-slot="size-meter"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText(/OVER BY/)).toBeTruthy()
  })

  it("updates the meter from the interactive example", () => {
    render(<SizeMeterExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase size" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
