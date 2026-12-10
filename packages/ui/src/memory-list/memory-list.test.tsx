import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MemoryList } from "./memory-list"
import Example from "./examples/memory-list"

const ITEMS = [
  { id: "a", text: "Low salience note", kind: "episodic", importance: 12, updated: "1H AGO", timestamp: 900 },
  { id: "b", text: "High salience rule", kind: "semantic", importance: 95, updated: "9D AGO", timestamp: 100 },
]

describe("MemoryList", () => {
  it("renders importance first by default and prints values", () => {
    render(<MemoryList items={ITEMS} />)
    const rows = screen.getAllByRole("button", { name: /Memory:/ })
    expect(rows[0]?.getAttribute("aria-label")).toContain("High salience rule")
    expect(screen.getByText(/IMPORTANCE 95/)).toBeTruthy()
    expect(screen.getByRole("meter", { name: "Importance 95" })).toBeTruthy()
  })

  it("recent sort re-ranks rows and expansion shows source detail", () => {
    const onSelect = vi.fn()
    render(<MemoryList items={ITEMS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Recent" }))
    const rows = screen.getAllByRole("button", { name: /Memory:/ })
    expect(rows[0]?.getAttribute("aria-label")).toContain("Low salience note")
    fireEvent.click(rows[0]!)
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }))
    expect(screen.getByText(/UPDATED 1H AGO/)).toBeTruthy()
  })

  it("example expands the preselected row", () => {
    render(<Example />)
    expect(screen.getByText(/SOURCE settings/)).toBeTruthy()
  })

  it("reveals detail inline with grid rows instead of snapping", () => {
    const { container } = render(<MemoryList items={ITEMS} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const detail = () => container.querySelector('[data-slot="memory-list-detail"]')
    expect(detail()?.className).toContain("grid-rows-[0fr]")
    expect(detail()?.hasAttribute("inert")).toBe(true)

    fireEvent.click(screen.getAllByRole("button", { name: /Memory:/ })[0]!)
    expect(detail()?.className).toContain("grid-rows-[1fr]")
    expect(detail()?.hasAttribute("inert")).toBe(false)
    expect(container.innerHTML).toContain("motion-reduce:transition-none")
  })
})
