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

  it("marks the zoom state and shows the brand indicator away from 100%", () => {
    const { container } = render(<Artboard />)
    const root = container.querySelector('[data-slot="artboard"]') as HTMLElement
    expect(root.getAttribute("data-zoom")).toBe("100")
    expect(container.querySelector('[data-slot="artboard-zoom-indicator"]')).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "Zoom artboard in" }))

    expect(screen.getByText("125%")).toBeTruthy()
    expect(root.getAttribute("data-zoom")).toBe("125")
    expect(container.querySelector('[data-slot="artboard-zoom-indicator"]')).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("hides rulers when rulers is false", () => {
    const { container } = render(<Artboard rulers={false} />)
    expect(container.querySelector('[data-slot="artboard-ruler-top"]')).toBeNull()
  })
})
