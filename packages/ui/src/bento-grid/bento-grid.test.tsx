import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it } from "vitest"

import { BentoGrid, BentoGridItem } from "./bento-grid"
import { bentoGridItemVariants, bentoGridVariants } from "./bento-grid.variants"

afterEach(cleanup)

describe("BentoGrid", () => {
  it("renders items inside the grid with data attributes", () => {
    const { container } = render(
      <BentoGrid columns="4">
        <BentoGridItem colSpan="2">Wide tile</BentoGridItem>
        <BentoGridItem>Normal tile</BentoGridItem>
      </BentoGrid>,
    )
    expect(container.querySelector('[data-slot="bento-grid"]')?.getAttribute("data-columns")).toBe("4")
    expect(screen.getByText("Wide tile").getAttribute("data-col-span")).toBe("2")
    expect(screen.getByText("Normal tile").getAttribute("data-col-span")).toBe("1")
  })

  it("colSpan 2 applies the responsive span class; full spans all tracks", () => {
    expect(bentoGridItemVariants({ colSpan: "2" })).toContain("sm:col-span-2")
    expect(bentoGridItemVariants({ colSpan: "full" })).toContain("col-span-full")
    expect(bentoGridItemVariants({ rowSpan: "2" })).toContain("sm:row-span-2")
  })

  it("columns/gap variants map to grid utilities", () => {
    expect(bentoGridVariants({ columns: "6" })).toContain("lg:grid-cols-6")
    expect(bentoGridVariants({ columns: "3" })).toContain("lg:grid-cols-3")
    expect(bentoGridVariants({ gap: "lg" })).toContain("sm:gap-6")
  })

  it("surfaces map to token backgrounds", () => {
    expect(bentoGridItemVariants({ surface: "muted" })).toContain("bg-muted/50")
    expect(bentoGridItemVariants({ surface: "accent" })).toContain("bg-accent/60")
    expect(bentoGridItemVariants({ surface: "outline" })).toContain("bg-transparent")
    expect(bentoGridItemVariants()).toContain("border-border/35")
  })

  it("interactive: shuffle rotates tile order", () => {
    function Demo() {
      const [order, setOrder] = useState(["Alpha", "Beta", "Gamma"])
      return (
        <>
          <button
            type="button"
            onClick={() => setOrder(([first, ...rest]) => [...rest, first!])}
          >
            Rotate tiles
          </button>
          <BentoGrid columns="3">
            {order.map((label) => (
              <BentoGridItem key={label}>{label}</BentoGridItem>
            ))}
          </BentoGrid>
        </>
      )
    }
    render(<Demo />)
    const items = document.querySelectorAll('[data-slot="bento-grid-item"]')
    expect(items[0]?.textContent).toBe("Alpha")
    fireEvent.click(screen.getByRole("button", { name: "Rotate tiles" }))
    const rotated = document.querySelectorAll('[data-slot="bento-grid-item"]')
    expect(rotated[0]?.textContent).toBe("Beta")
    expect(rotated[2]?.textContent).toBe("Alpha")
  })
})
