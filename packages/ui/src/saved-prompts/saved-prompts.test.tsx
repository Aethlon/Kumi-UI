import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SavedPrompts } from "./saved-prompts"

const ITEMS = [
  { id: "s1", text: "Turn these notes into a status update", meta: "WORK" },
  { id: "s2", text: "Explain this error simply" },
]

describe("SavedPrompts", () => {
  it("renders saved rows, a count badge, and reports use", () => {
    const onUse = vi.fn()
    render(<SavedPrompts items={ITEMS} onUse={onUse} />)

    expect(screen.getByText("2 SAVED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /use saved prompt: turn/i }))
    expect(onUse).toHaveBeenCalledWith(ITEMS[0])
  })

  it("reports removal and hides the button without onRemove", () => {
    const onRemove = vi.fn()
    const { rerender } = render(<SavedPrompts items={ITEMS} onRemove={onRemove} />)
    fireEvent.click(screen.getByRole("button", { name: /remove saved prompt: explain/i }))
    expect(onRemove).toHaveBeenCalledWith(ITEMS[1])

    rerender(<SavedPrompts items={ITEMS} />)
    expect(screen.queryByRole("button", { name: /remove saved prompt/i })).toBeNull()
  })

  it("shows the empty label when nothing is saved", () => {
    render(<SavedPrompts items={[]} emptyLabel="Nothing saved yet." />)
    expect(screen.getByText("Nothing saved yet.")).toBeTruthy()
    expect(screen.getByText("0 SAVED")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<SavedPrompts items={ITEMS} />)
    expect(container.querySelector('[data-slot="saved-prompts"]')).toBeTruthy()
  })
})
