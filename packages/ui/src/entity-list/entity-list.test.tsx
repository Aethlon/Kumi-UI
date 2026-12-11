import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import "@testing-library/jest-dom/vitest"

import { EntityList } from "./entity-list"
import type { Entity } from "./entity-list.types"
import Example from "./examples/entity-list"

const ENTITIES: Entity[] = [
  { id: "E-1", label: "Atlas Agent", type: "product", mentions: 100 },
  { id: "E-2", label: "Berlin", type: "place", mentions: 500 },
  { id: "E-3", label: "Mira Chen", type: "person", mentions: 50 },
]

describe("EntityList", () => {
  it("ranks by mentions and shows the visible count", () => {
    const { container } = render(<EntityList entities={ENTITIES} />)
    const rows = container.querySelectorAll('[data-slot="entity-card"]')
    expect(rows[0].textContent).toContain("Berlin")
    expect(screen.getByText(/3 OF 3 ENTITIES/)).toBeTruthy()
  })

  it("filters by kind chip", () => {
    render(<EntityList entities={ENTITIES} />)
    fireEvent.click(screen.getByRole("button", { name: "People" }))
    expect(screen.getByText(/1 OF 3 ENTITIES/)).toBeTruthy()
    expect(screen.getByText("Mira Chen")).toBeTruthy()
    expect(screen.queryByText("Berlin")).toBeNull()
  })

  it("calls onFilterChange when controlled", () => {
    const onFilterChange = vi.fn()
    render(<EntityList entities={ENTITIES} filter="all" onFilterChange={onFilterChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Places" }))
    expect(onFilterChange).toHaveBeenCalledWith("place")
  })

  it("shows the empty label when nothing matches", () => {
    render(<EntityList entities={ENTITIES} filter="event" />)
    expect(screen.getByText("No entities match this filter.")).toBeTruthy()
  })

  it("example renders ranked entity cards", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="entity-card"]').length).toBe(5)
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
