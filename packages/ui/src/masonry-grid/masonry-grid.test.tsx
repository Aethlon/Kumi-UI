import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it } from "vitest"

import { MasonryGrid } from "./masonry-grid"
import { masonryGridVariants } from "./masonry-grid.variants"
import Example from "./examples/masonry-grid"

afterEach(cleanup)

describe("MasonryGrid", () => {
  it("wraps each child in a break-inside-avoid item", () => {
    const { container } = render(
      <MasonryGrid>
        <p>Short</p>
        <p>Tall card with more text</p>
        <p>Medium</p>
      </MasonryGrid>,
    )
    const items = container.querySelectorAll('[data-slot="masonry-grid-item"]')
    expect(items.length).toBe(3)
    expect(items[0]?.className).toContain("break-inside-avoid")
    expect(screen.getByText("Short")).toBeTruthy()
  })

  it("columns and gap variants map to multicol utilities", () => {
    expect(masonryGridVariants({ columns: "4" })).toContain("lg:columns-4")
    expect(masonryGridVariants({ columns: "2" })).toContain("columns-2")
    expect(masonryGridVariants({ gap: "lg" })).toContain("[&>*]:mb-6")
    expect(masonryGridVariants()).toContain("columns-2")
  })

  it("balance=false switches column-fill to auto", () => {
    render(
      <MasonryGrid balance={false}>
        <p>One</p>
      </MasonryGrid>,
    )
    const grid = document.querySelector('[data-slot="masonry-grid"]')
    expect(grid?.className).toContain("[column-fill:auto]")
    expect(grid?.getAttribute("data-columns")).toBe("3")
  })

  it("renders empty without items", () => {
    const { container } = render(<MasonryGrid />)
    expect(container.querySelector('[data-slot="masonry-grid"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="masonry-grid-item"]')).toBeNull()
  })

  it("interactive: add-card button appends an item", () => {
    function Demo() {
      const [count, setCount] = useState(1)
      return (
        <>
          <button type="button" onClick={() => setCount((value) => value + 1)}>
            Add card
          </button>
          <MasonryGrid>
            {Array.from({ length: count }, (_, index) => (
              <p key={index}>Card {index + 1}</p>
            ))}
          </MasonryGrid>
        </>
      )
    }
    render(<Demo />)
    expect(screen.getByText("Card 1")).toBeTruthy()
    expect(screen.queryByText("Card 2")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Add card" }))
    expect(screen.getByText("Card 2")).toBeTruthy()
  })

  it("staggers items in and parks the living example under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="masonry-grid"]')?.className).toContain(
      "s02-list-in",
    )

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
