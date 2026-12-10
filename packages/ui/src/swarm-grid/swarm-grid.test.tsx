import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SwarmGrid } from "./swarm-grid"
import { swarmGridVariants } from "./swarm-grid.variants"
import Example from "./examples/swarm-grid"

describe("SwarmGrid", () => {
  it("renders a tile per agent with status and metric", () => {
    render(<SwarmGrid />)
    expect(screen.getByText("Researcher")).toBeTruthy()
    expect(screen.getByText("12 STEPS · $0.42")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
  })

  it("reports tile selection", () => {
    const onSelect = vi.fn()
    render(<SwarmGrid onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Scout/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ name: "Scout" }))
  })

  it("shows an empty state with no agents", () => {
    render(<SwarmGrid agents={[]} />)
    expect(screen.getByText("NO AGENTS IN THIS SWARM")).toBeTruthy()
  })

  it("wide variant adds the lg column", () => {
    expect(swarmGridVariants({ variant: "wide" })).toContain("lg:grid-cols-3")
    expect(swarmGridVariants({ variant: "default" })).toContain("grid-cols-1")
  })

  it("staggers the board and gives tiles press feedback", () => {
    const { container } = render(<SwarmGrid onSelect={() => {}} />)
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
    const tile = screen.getByRole("button", { name: /Researcher/ })
    expect(tile.className).toContain("active:scale-[0.99]")
    expect(tile.className).toContain("duration-200")
    expect(container.querySelectorAll('[data-motion="status"]')).toHaveLength(4)
  })

  it("example selection follows the clicked tile", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Archivist/ }))
    expect(screen.getByText("SELECTED / ARCHIVIST")).toBeTruthy()
  })
})
