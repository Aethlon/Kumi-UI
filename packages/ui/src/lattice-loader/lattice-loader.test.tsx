import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LatticeLoader } from "./lattice-loader"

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
    expect(container.querySelector('[data-slot="lattice-loader"]')).toBeTruthy()
    expect(container.querySelectorAll(".s02-lattice-dot")).toHaveLength(0)
  })
})
