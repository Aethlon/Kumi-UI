import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Artboard } from "./artboard"
import Example from "./examples/artboard"

describe("Artboard", () => {
  it("renders the example with rulers and a 100% readout", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="artboard-ruler-top"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="artboard-ruler-left"]')).toBeTruthy()
    expect(screen.getByText("100%")).toBeTruthy()
  })

  it("zooms out and shrinks the canvas", () => {
    const { container } = render(<Artboard />)
    fireEvent.click(screen.getByRole("button", { name: "Zoom artboard out" }))
    expect(screen.getByText("75%")).toBeTruthy()
    const canvas = container.querySelector('[data-slot="artboard-canvas"]') as HTMLElement
    expect(canvas.style.width).toBe("75%")
  })

  it("hides rulers when rulers is false", () => {
    const { container } = render(<Artboard rulers={false} />)
    expect(container.querySelector('[data-slot="artboard-ruler-top"]')).toBeNull()
  })
})
