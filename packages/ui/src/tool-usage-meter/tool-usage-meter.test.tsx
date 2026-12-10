import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolUsageMeter } from "./tool-usage-meter"
import { ToolUsageMeterExample } from "./examples/tool-usage-meter"

describe("ToolUsageMeter", () => {
  it("renders its label and exposes meter values", () => {
    render(<ToolUsageMeter label="Tool calls" used={18} limit={25} />)
    expect(screen.getByText("Tool calls")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("18")
    expect(meter.getAttribute("aria-valuemax")).toBe("25")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-valuetext")).toContain("72%")
  })

  it("exposes a data-slot and turns amber near the limit", () => {
    const { container } = render(<ToolUsageMeter used={22} limit={25} />)
    expect(container.querySelector('[data-slot="tool-usage-meter"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="tool-usage-meter"]')?.getAttribute("data-tone")).toBe("amber")
    expect(screen.getByText(/Near limit/)).toBeTruthy()
  })

  it("updates the meter from the interactive example", () => {
    render(<ToolUsageMeterExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase calls" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
