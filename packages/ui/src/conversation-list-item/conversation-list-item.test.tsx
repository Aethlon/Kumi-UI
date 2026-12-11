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
  it("carries press, disabled and 44px target state in its classes", () => {
    const onSelect = vi.fn()
    const { rerender } = render(
      <ConversationListItem title="Mira" preview="Hi" unreadCount={2} onSelect={onSelect} />,
    )
    const row = screen.getByRole("button", { name: /Mira/ })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.className).toContain("disabled:opacity-50")
    expect((row as HTMLButtonElement).disabled).toBe(false)

    rerender(<ConversationListItem title="Mira" preview="Hi" disabled onSelect={onSelect} />)
    expect((screen.getByRole("button", { name: /Mira/ }) as HTMLButtonElement).disabled).toBe(true)
  })
  it("tweens the selected background instead of snapping", () => {
    render(<ConversationListItem title="Mira" preview="Hi" selected onSelect={vi.fn()} />)
    const row = screen.getByRole("button", { name: /Mira/ })
    expect(row.className).toContain("bg-accent")
    expect(row.className).toContain("transition-[background-color,color,transform,opacity]")
    expect(row.className).toContain("ease-[var(--ease-snappy)]")
  })
})
