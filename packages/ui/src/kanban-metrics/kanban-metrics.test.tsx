import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { KanbanMetrics } from "./kanban-metrics"
import type { KanbanColumnMetric } from "./kanban-metrics.types"
import Example from "./examples/kanban-metrics"

const COLUMNS: KanbanColumnMetric[] = [
  { id: "backlog", label: "Backlog", count: 42, wipLimit: 50 },
  { id: "progress", label: "In progress", count: 9, wipLimit: 8, throughput: 6, leadTimeDays: 4.2 },
  { id: "review", label: "Review", count: 6, wipLimit: 6 },
]

afterEach(cleanup)

describe("KanbanMetrics", () => {
  it("renders column counts and over-limit state as text", () => {
    render(<KanbanMetrics label="Sprint board" columns={COLUMNS} />)
    expect(screen.getByText("57 cards")).toBeTruthy()
    expect(screen.getByText("1 over WIP")).toBeTruthy()
    expect(screen.getByRole("button", { name: /In progress, 9 cards, WIP 9 of 8, over limit/ })).toBeTruthy()
    expect(screen.getByText("Over limit 100%")).toBeTruthy()
    const headerButton = screen.getByRole("button", { name: /In progress, 9 cards/ })
    expect(headerButton.className).toContain("min-h-11")
    expect(headerButton.className).toContain("active:scale-[0.98]")
    expect(headerButton.className).toContain("hover:bg-accent/70")
  })

  it("selects a column and reports it", () => {
    const onSelect = vi.fn()
    render(<KanbanMetrics label="Sprint board" columns={COLUMNS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Review, 6 cards/ }))
    expect(onSelect).toHaveBeenCalledWith(COLUMNS[2], 2)
    const detail = screen.getByRole("status")
    expect(detail.textContent).toContain("Review")
    expect(detail.className).toContain("s02-pop-in")
  })

  it("hides WIP meters when showWipLimit is false", () => {
    render(<KanbanMetrics label="Sprint board" columns={COLUMNS} showWipLimit={false} />)
    expect(screen.queryByText(/Over limit/)).toBeNull()
    expect(screen.queryByText("57 cards")).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<KanbanMetrics label="Sprint board" columns={[]} />)
    expect(screen.getByText("No columns yet.")).toBeTruthy()
  })

  it("renders its living example static under reduced motion and hands over on select", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("75 cards")).toBeTruthy()
    expect(screen.getByRole("status").textContent).toContain("In progress")
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Review, 6 cards/ }))
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByRole("status").textContent).toContain("Review")
  })
})
