import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BoardView } from "./board-view"
import { boardViewVariants } from "./board-view.variants"
import Example from "./examples/board-view"

const COLUMNS = [
  {
    id: "todo",
    title: "To do",
    tone: "sky" as const,
    cards: [{ id: "c1", title: "Draft notes", labels: ["docs"], meta: "#B101", due: "FRI 12", priority: "high" as const, assignee: "JK" }],
  },
  { id: "done", title: "Done", tone: "emerald" as const, cards: [] },
]

describe("BoardView", () => {
  it("renders columns with counts and card meta", () => {
    render(<BoardView columns={COLUMNS} />)
    expect(screen.getByText("To do")).toBeTruthy()
    expect(screen.getByText("Draft notes")).toBeTruthy()
    expect(screen.getByText("#B101")).toBeTruthy()
    expect(screen.getByText("FRI 12")).toBeTruthy()
    expect(screen.getByText("No cards")).toBeTruthy()
    expect(screen.getByLabelText("high")).toBeTruthy()
  })

  it("reports card selection with its column", () => {
    const onSelect = vi.fn()
    render(<BoardView columns={COLUMNS} selectedId="c1" onSelect={onSelect} />)
    const card = screen.getByRole("button", { name: /Draft notes/ })
    expect(card.getAttribute("aria-current")).toBe("true")
    fireEvent.click(card)
    expect(onSelect).toHaveBeenCalledWith("c1", expect.objectContaining({ title: "Draft notes" }), expect.objectContaining({ id: "todo" }))
  })

  it("marks the selected card with brand border and a 44px press target", () => {
    render(<BoardView columns={COLUMNS} selectedId="c1" onSelect={() => undefined} />)
    const card = screen.getByRole("button", { name: /Draft notes/ })
    expect(card.className).toContain("min-h-11")
    expect(card.className).toContain("active:scale-[0.99]")
    expect(card.className).toContain("border-brand/60")
  })

  it("renders the empty state without columns", () => {
    render(<BoardView />)
    expect(screen.getByText("No columns yet")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(boardViewVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example readout follows clicks", () => {
    render(<Example />)
    expect(screen.getByText(/SELECTED \/ BOARD PROTOTYPE/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Draft launch notes/ }))
    expect(screen.getByText(/SELECTED \/ DRAFT LAUNCH NOTES/)).toBeTruthy()
  })
})
