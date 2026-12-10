import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ChatListItem } from "./chat-list-item"

describe("ChatListItem", () => {
  it("renders title, preview, time and unread badge", () => {
    render(<ChatListItem title="Mira Chen" preview="Final draft." time="09:12" unreadCount={2} />)
    expect(screen.getByText("Mira Chen")).toBeTruthy()
    expect(screen.getByText(/Final draft/)).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
    expect(screen.getByText("2")).toBeTruthy()
  })
  it("shows typing label and presence when given", () => {
    render(<ChatListItem title="Mira" presence="online" typingLabel="Mira is typing" preview="hidden" />)
    expect(screen.getByText("Mira is typing")).toBeTruthy()
    expect(screen.getByLabelText("online")).toBeTruthy()
  })
  it("fires onSelect as a button", () => {
    const onSelect = vi.fn()
    render(<ChatListItem title="Mira" preview="Hi" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Mira/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
  it("renders an unread dot without a count", () => {
    render(<ChatListItem title="Mira" preview="Hi" hasUnread />)
    expect(screen.getByLabelText("Unread")).toBeTruthy()
  })
})
