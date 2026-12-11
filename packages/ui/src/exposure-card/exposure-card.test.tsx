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

  it("autoplays in the example and hands over on first pointer interaction", () => {
    const { container } = render(<ExposureCardExample />)
    expect(screen.getByText("32")).toBeTruthy()
    const shell = container.querySelector("[data-autoplay]")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(shell as Element)
    expect(shell?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toContain("32 exposed assets")
  })
})
