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
  it("names the unread count in the button label and badge", () => {
    render(<ConversationPreview title="Launch room" preview="Hi" unreadCount={4} onSelect={vi.fn()} />)
    expect(screen.getByRole("button", { name: /4 unread/ })).toBeTruthy()
    expect(screen.getByText(/unread/).textContent).toContain("unread")
  })
  it("carries an eased press and a 44px minimum height", () => {
    render(<ConversationPreview title="Launch room" preview="Hi" onSelect={vi.fn()} />)
    const row = screen.getByRole("button", { name: /Launch room/ })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:bg-accent/70")
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.className).toContain("focus-visible:ring-3")
  })
})
