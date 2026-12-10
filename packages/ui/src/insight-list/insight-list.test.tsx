import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InsightList } from "./insight-list"
import { insightListRowVariants } from "./insight-list.variants"

const ITEMS = [
  { id: "i1", title: "Retries rose", description: "One region.", confidence: 87, time: "08:42" },
  { id: "i2", title: "Trials accelerated", confidence: 74, time: "09:15" },
]

afterEach(cleanup)

describe("InsightList", () => {
  it("renders dense rows with dotmatrix confidence and time", () => {
    const { container } = render(<InsightList items={ITEMS} />)
    expect(screen.getByText("Retries rose")).toBeTruthy()
    expect(screen.getByText("87%")).toBeTruthy()
    expect(screen.getByText("08:42")).toBeTruthy()
    expect(container.querySelector('[data-slot="insight-list"]')).toBeTruthy()
  })

  it("marks the selected row and reports clicks", () => {
    const onSelect = vi.fn()
    render(<InsightList items={ITEMS} selectedId="i2" onSelect={onSelect} />)
    const row = screen.getByRole("button", { name: /trials accelerated/i })
    expect(row.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(row)
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "i2" }))
  })

  it("renders the empty state", () => {
    render(<InsightList items={[]} emptyLabel="All clear." />)
    expect(screen.getByText("All clear.")).toBeTruthy()
  })

  it("row variants include the selected treatment", () => {
    expect(insightListRowVariants({ selected: true })).toContain("bg-accent")
    expect(insightListRowVariants({ selected: false })).toContain("hover:bg-accent/60")
  })
})
