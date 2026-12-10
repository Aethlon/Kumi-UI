import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BookmarkedMessages } from "./bookmarked-messages"

const MESSAGES = [
  { id: "m1", author: "Agent", text: "The staging database resets nightly", meta: "07:15" },
  { id: "m2", author: "Priya", text: "Read the RFC before Thursday" },
]

describe("BookmarkedMessages", () => {
  it("renders bookmarked rows with a count and reports jumps", () => {
    const onJump = vi.fn()
    render(<BookmarkedMessages messages={MESSAGES} onJump={onJump} />)

    expect(screen.getByText("2 BOOKMARKED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /jump to bookmarked message: the staging/i }))
    expect(onJump).toHaveBeenCalledWith(MESSAGES[0])
  })

  it("reports unbookmarking and hides the button without onUnbookmark", () => {
    const onUnbookmark = vi.fn()
    const { rerender } = render(<BookmarkedMessages messages={MESSAGES} onUnbookmark={onUnbookmark} />)
    fireEvent.click(screen.getByRole("button", { name: /remove bookmark: read the rfc/i }))
    expect(onUnbookmark).toHaveBeenCalledWith(MESSAGES[1])

    rerender(<BookmarkedMessages messages={MESSAGES} />)
    expect(screen.queryByRole("button", { name: /remove bookmark/i })).toBeNull()
  })

  it("shows the empty label when nothing is bookmarked", () => {
    render(<BookmarkedMessages messages={[]} emptyLabel="No bookmarks yet." />)
    expect(screen.getByText("No bookmarks yet.")).toBeTruthy()
    expect(screen.getByText("0 BOOKMARKED")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<BookmarkedMessages messages={MESSAGES} />)
    expect(container.querySelector('[data-slot="bookmarked-messages"]')).toBeTruthy()
  })
})
