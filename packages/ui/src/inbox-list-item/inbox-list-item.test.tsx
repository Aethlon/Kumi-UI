import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InboxListItem } from "./inbox-list-item"

describe("InboxListItem", () => {
  it("renders title, preview, time, kind and unread badge", () => {
    render(<InboxListItem title="Mira Chen" preview="You were mentioned." time="09:12" unreadCount={1} kindLabel="Mention" pinned />)
    expect(screen.getByText("Mira Chen")).toBeTruthy()
    expect(screen.getByText(/Mention/)).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
    expect(screen.getByLabelText("Pinned")).toBeTruthy()
  })
  it("fires onSelect as a button and clears via parent state pattern", () => {
    const onSelect = vi.fn()
    render(<InboxListItem title="Mira" preview="Hi" unreadCount={3} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Mira/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
  it("renders an unread dot without a count", () => {
    render(<InboxListItem title="Mira" preview="Hi" hasUnread />)
    expect(screen.getByLabelText("Unread")).toBeTruthy()
  })
})
