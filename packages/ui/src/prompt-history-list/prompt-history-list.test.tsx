import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PromptHistoryList } from "./prompt-history-list"

const ITEMS = [
  { id: "p1", text: "Summarize the launch risks", meta: "09:14" },
  { id: "p2", text: "Rewrite this paragraph", meta: "08:57" },
]

describe("PromptHistoryList", () => {
  it("renders reuse rows and reports reuse", () => {
    const onReuse = vi.fn()
    render(<PromptHistoryList items={ITEMS} onReuse={onReuse} />)

    fireEvent.click(screen.getByRole("button", { name: /reuse prompt: summarize/i }))
    expect(onReuse).toHaveBeenCalledWith(ITEMS[0])
  })

  it("reports removal only when onRemove is provided", () => {
    const onRemove = vi.fn()
    const { rerender } = render(<PromptHistoryList items={ITEMS} onRemove={onRemove} />)
    fireEvent.click(screen.getByRole("button", { name: /remove from history: rewrite/i }))
    expect(onRemove).toHaveBeenCalledWith(ITEMS[1])

    rerender(<PromptHistoryList items={ITEMS} />)
    expect(screen.queryByRole("button", { name: /remove from history/i })).toBeNull()
  })

  it("shows the empty label when there is no history", () => {
    render(<PromptHistoryList items={[]} emptyLabel="History is empty." />)
    expect(screen.getByText("History is empty.")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<PromptHistoryList items={ITEMS} />)
    expect(container.querySelector('[data-slot="prompt-history-list"]')).toBeTruthy()
  })
})
