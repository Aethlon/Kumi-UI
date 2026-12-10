import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LatticeLoader } from "./lattice-loader"
import Example from "./examples/lattice-loader"

describe("LatticeLoader", () => {
  it("renders exact cell counts across 3x3, 4x4, and 5x5 grids", () => {
    const { container, rerender } = render(<LatticeLoader grid={3} label="Thinking" />)
    expect(screen.getByRole("status", { name: "Thinking" })).toBeTruthy()
    expect(container.querySelectorAll(".s02-lattice-dot")).toHaveLength(9)

    rerender(<LatticeLoader grid={4} pattern="spiral" />)
    expect(container.querySelectorAll(".s02-lattice-dot")).toHaveLength(16)

    rerender(<LatticeLoader grid={5} pattern="ripple" />)
    expect(container.querySelectorAll(".s02-lattice-dot")).toHaveLength(25)
  })

  it("exposes a data-slot and pauses cleanly", () => {
    const { container } = render(<LatticeLoader grid={4} paused />)
    const root = container.querySelector('[data-slot="lattice-loader"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-paused")).toBe("true")
    expect(container.querySelectorAll(".s02-lattice-dot")).toHaveLength(0)
    expect(container.querySelectorAll('[data-slot="lattice-loader"] > span > span')).toHaveLength(16)
  })
})

describe("LatticeLoaderExample", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("3×3 · diagonal")).toBeTruthy()
    expect(container.querySelectorAll(".s02-lattice-dot").length).toBeGreaterThan(0)

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
