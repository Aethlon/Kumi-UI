import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InsightPanel } from "./insight-panel"
import { insightPanelChipVariants } from "./insight-panel.variants"

const ITEMS = [
  { id: "i1", title: "Retries rose", category: "risk", confidence: 87, time: "08:42" },
  { id: "i2", title: "Trials accelerated", category: "growth", confidence: 74, time: "09:15" },
  { id: "i3", title: "Another risk", category: "risk", confidence: 40, time: "10:00" },
]

afterEach(cleanup)

describe("InsightPanel", () => {
  it("renders all items with a count badge", () => {
    const { container } = render(<InsightPanel items={ITEMS} />)
    expect(screen.getByText("Retries rose")).toBeTruthy()
    expect(screen.getByText("Trials accelerated")).toBeTruthy()
    expect(container.querySelector('[data-slot="insight-panel"]')).toBeTruthy()
    expect(screen.getByText("3 of 3")).toBeTruthy()
  })

  it("filters items by category chip", () => {
    render(<InsightPanel items={ITEMS} />)
    fireEvent.click(screen.getByRole("button", { name: /^risk/i }))
    expect(screen.getByText("Retries rose")).toBeTruthy()
    expect(screen.queryByText("Trials accelerated")).toBeNull()
    expect(screen.getByText("2 of 3")).toBeTruthy()
  })

  it("reports selection through onSelect", () => {
    const onSelect = vi.fn()
    render(<InsightPanel items={ITEMS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /trials accelerated/i }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "i2" }))
  })

  it("shows the empty label when nothing matches", () => {
    render(<InsightPanel items={ITEMS} filter="missing" emptyLabel="Nothing here." />)
    expect(screen.getByText("Nothing here.")).toBeTruthy()
  })

  it("chip variants carry the selected treatment", () => {
    expect(insightPanelChipVariants({ selected: true })).toContain("bg-foreground")
    expect(insightPanelChipVariants({ selected: false })).toContain("hover:bg-accent")
    expect(insightPanelChipVariants({ selected: false })).toContain("min-h-11")
    expect(insightPanelChipVariants({ selected: false })).toContain("active:scale-[0.98]")
  })

  it("marks the active filter on the panel root", () => {
    const { container } = render(<InsightPanel items={ITEMS} />)
    fireEvent.click(screen.getByRole("button", { name: /^risk/i }))
    expect(
      container.querySelector('[data-slot="insight-panel"]')?.getAttribute("data-active-filter"),
    ).toBe("risk")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", async () => {
    const { default: Example } = await import("./examples/insight-panel")
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/FILTER: ALL/i)).toBeTruthy()
  })
})
