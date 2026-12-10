import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ConversationListItem } from "./conversation-list-item"

describe("ConversationListItem", () => {
  it("renders title, clamped preview, time and unread badge", () => {
    render(<ConversationListItem title="Mira Chen" preview="Final draft is ready." time="09:12" unreadCount={2} />)
    expect(screen.getByText("Mira Chen")).toBeTruthy()
    expect(screen.getByText(/Final draft/)).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
    expect(screen.getByText("2")).toBeTruthy()
  })
  it("fires onSelect when interactive and shows selected state", () => {
    const onSelect = vi.fn()
    const { container } = render(<ConversationListItem title="Mira" preview="Hi" selected onSelect={onSelect} />)
    expect(container.querySelector('[data-selected="true"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Mira/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
  it("renders an unread dot without a count", () => {
    render(<ConversationListItem title="Mira" preview="Hi" hasUnread />)
    expect(screen.getByLabelText("Unread")).toBeTruthy()
  })
})
