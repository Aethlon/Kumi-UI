import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StarredMessages } from "./starred-messages"

const MESSAGES = [
  { id: "m1", author: "Priya", text: "The winning pricing line is option B", meta: "11:02" },
  { id: "m2", author: "You", text: "Ask Legal about the DPA clause" },
]

describe("StarredMessages", () => {
  it("renders starred rows with a count and reports jumps", () => {
    const onJump = vi.fn()
    render(<StarredMessages messages={MESSAGES} onJump={onJump} />)

    expect(screen.getByText("2 STARRED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /jump to starred message: the winning/i }))
    expect(onJump).toHaveBeenCalledWith(MESSAGES[0])
  })

  it("reports unstarring and hides the button without onUnstar", () => {
    const onUnstar = vi.fn()
    const { rerender } = render(<StarredMessages messages={MESSAGES} onUnstar={onUnstar} />)
    fireEvent.click(screen.getByRole("button", { name: /unstar message: ask legal/i }))
    expect(onUnstar).toHaveBeenCalledWith(MESSAGES[1])

    rerender(<StarredMessages messages={MESSAGES} />)
    expect(screen.queryByRole("button", { name: /unstar message/i })).toBeNull()
  })

  it("shows the empty label when nothing is starred", () => {
    render(<StarredMessages messages={[]} emptyLabel="No stars yet." />)
    expect(screen.getByText("No stars yet.")).toBeTruthy()
    expect(screen.getByText("0 STARRED")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<StarredMessages messages={MESSAGES} />)
    expect(container.querySelector('[data-slot="starred-messages"]')).toBeTruthy()
  })
})
