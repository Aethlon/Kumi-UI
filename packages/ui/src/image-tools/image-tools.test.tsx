import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ImageTools, buildImageFilter } from "./image-tools"
import Example from "./examples/image-tools"

const SRC = "https://picsum.photos/seed/kumi-tools/640/360"

describe("image-tools", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="image-tools"]')).toBeTruthy()
    expect(screen.getByText("Brightness")).toBeTruthy()
  })

  it("builds the css filter from adjustments", () => {
    expect(
      buildImageFilter({ brightness: 110, contrast: 90, saturation: 120, blur: 2 }),
    ).toBe("brightness(110%) contrast(90%) saturate(120%) blur(2px)")
  })

  it("gives presets, per-control reset and end actions 44px targets", () => {
    render(<ImageTools src={SRC} alt="Generated frame" />)
    expect(screen.getByRole("button", { name: "Vivid" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Apply" }).className).toContain("min-h-11")
    fireEvent.click(screen.getByRole("button", { name: "Vivid" }))
    const saturationReset = screen.getByRole("button", { name: "Reset saturation" })
    expect(saturationReset.className).toContain("min-h-11")
    fireEvent.click(saturationReset)
    expect(screen.getByText(/saturate\(100%\)/)).toBeTruthy()
  })

  it("crossfades Apply to a printed Applied state", () => {
    render(<ImageTools src={SRC} alt="Generated frame" />)
    fireEvent.click(screen.getByRole("button", { name: "Vivid" }))
    fireEvent.click(screen.getByRole("button", { name: "Apply" }))
    expect(screen.getByRole("button", { name: "Applied" })).toBeTruthy()
  })

  it("applies a preset and updates the readout", () => {
    render(<ImageTools src={SRC} alt="Generated frame" />)
    fireEvent.click(screen.getByRole("button", { name: "Vivid" }))
    expect(screen.getByText(/saturate\(160%\)/)).toBeTruthy()
    expect(screen.getByText("160%")).toBeTruthy()
  })
})
