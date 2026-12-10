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
  })

  it("selects a column and reports it", () => {
    const onSelect = vi.fn()
    render(<KanbanMetrics label="Sprint board" columns={COLUMNS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Review, 6 cards/ }))
    expect(onSelect).toHaveBeenCalledWith(COLUMNS[2], 2)
    expect(screen.getByRole("status").textContent).toContain("Review")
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

  it("renders its interactive example and toggles WIP limits", () => {
    render(<Example />)
    expect(screen.getByText("75 cards total")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "WIP limits shown" }))
    expect(screen.getByRole("button", { name: "WIP limits hidden" })).toBeTruthy()
    expect(screen.queryByText(/Over limit 100%/)).toBeNull()
  })
})
