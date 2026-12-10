import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ExposureCard } from "./exposure-card"
import { ExposureCardExample } from "./examples/exposure-card"

describe("ExposureCard", () => {
  it("renders the exposed count, meter and derived level", () => {
    render(<ExposureCard exposedAssets={120} totalAssets={480} surface="Public" />)
    expect(screen.getByText("120")).toBeTruthy()
    expect(screen.getByText("assets exposed of 480")).toBeTruthy()
    expect(screen.getByText("High")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("25")
  })

  it("exposes a data-slot and a low level at small exposure", () => {
    const { container } = render (<ExposureCard exposedAssets={4} totalAssets={480} />)
    expect(container.querySelector('[data-slot="exposure-card"]')?.getAttribute("data-level")).toBe("low")
  })

  it("steps exposed assets in the interactive example", () => {
    render(<ExposureCardExample />)
    const before = screen.getByRole("meter").getAttribute("aria-valuetext")
    fireEvent.click(screen.getByRole("button", { name: "More exposed assets" }))
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).not.toBe(before)
  })
})
