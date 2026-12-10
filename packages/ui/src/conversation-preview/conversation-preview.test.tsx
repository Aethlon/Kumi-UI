import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ConversationPreview } from "./conversation-preview"

describe("ConversationPreview", () => {
  it("renders title, preview, participants and unread badge", () => {
    render(<ConversationPreview title="Launch room" preview="Shipping at noon." time="09:12" lastSender="Mira" participantCount={6} unreadCount={4} />)
    expect(screen.getByText("Launch room")).toBeTruthy()
    expect(screen.getByText(/Shipping at noon/)).toBeTruthy()
    expect(screen.getByText(/6 participants/)).toBeTruthy()
    expect(screen.getByText("4")).toBeTruthy()
  })
  it("fires onSelect as a button", () => {
    const onSelect = vi.fn()
    render(<ConversationPreview title="Launch room" preview="Hi" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Launch room/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
