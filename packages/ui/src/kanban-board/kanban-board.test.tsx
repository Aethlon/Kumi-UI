import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { KanbanBoard } from "./kanban-board"
import type { KanbanColumn } from "./kanban-board"

const COLUMNS: KanbanColumn[] = [
  { id: "todo", title: "Todo", cards: [{ id: "1", title: "Cache frames" }] },
  { id: "doing", title: "Doing", cards: [{ id: "2", title: "Retry policy" }] },
  { id: "done", title: "Done", cards: [] },
]

describe("kanban-board", () => {
  it("renders columns, cards and an empty drop hint", () => {
    render(<KanbanBoard columns={COLUMNS} />)
    expect(screen.getByRole("region", { name: "Kanban board" })).toBeTruthy()
    expect(screen.getByText("Cache frames")).toBeTruthy()
    expect(screen.getByText("Drop cards here")).toBeTruthy()
  })

  it("moves a card with the arrow controls and announces the move", () => {
    const onMove = vi.fn()
    render(<KanbanBoard columns={COLUMNS} onMove={onMove} />)
    fireEvent.click(screen.getByRole("button", { name: "Move Cache frames right" }))
    expect(onMove).toHaveBeenCalledWith("1", "doing")
    expect(screen.getByText("Moved Cache frames to Doing")).toBeTruthy()
    expect(screen.getByRole("list", { name: "Doing cards" }).textContent).toContain("Cache frames")
  })

  it("keeps the arrow path visible on touch and 44px tall", () => {
    render(<KanbanBoard columns={COLUMNS} />)
    const right = screen.getByRole("button", { name: "Move Cache frames right" })
    expect(right.className).toContain("size-11")
    expect(right.parentElement?.className).toContain("opacity-100")
  })

  it("stages card entrances and reduced-motion-safe transitions", () => {
    const { container } = render(<KanbanBoard columns={COLUMNS} />)
    expect(container.querySelector('[data-slot="kanban-card"]')?.closest("li")?.className).toContain("s02-pop-in")
    expect(container.querySelector('[data-slot="kanban-board"]')?.className).toContain("overscroll-x-contain")
    expect(container.innerHTML).toContain("motion-reduce:transition-none")
  })
})
