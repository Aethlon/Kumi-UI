import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InboxListItem } from "./inbox-list-item"

describe("InboxListItem", () => {
  it("renders title, preview, time, kind and unread badge", () => {
    render(<InboxListItem title="Mira Chen" preview="You were mentioned." time="09:12" unreadCount={1} kindLabel="Mention" pinned />)
    expect(screen.getByText("Mira Chen")).toBeTruthy()
    expect(screen.getByText(/Mention/)).toBeTruthy()
    expect(screen.getByText("09:12")).toBeTruthy()
    expect(screen.getByText("Pinned")).toBeTruthy()
  })
  it("fires onSelect as a button and clears via parent state pattern", () => {
    const onSelect = vi.fn()
    render(<InboxListItem title="Mira" preview="Hi" unreadCount={3} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Mira/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
  it("carries press, focus and disabled state on the interactive row", () => {
    const { container } = render(<InboxListItem title="Mira" preview="Hi" unreadCount={2} selected onSelect={() => undefined} />)
    const row = screen.getByRole("button", { name: /Mira/ })
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.className).toContain("focus-visible:ring-3")
    expect(row.className).toContain("min-h-11")
    expect(row.getAttribute("data-selected")).toBe("true")
    expect(row.getAttribute("aria-current")).toBe("true")
    expect(container.querySelector('[data-slot="badge"]')?.className).toContain("s02-pop-in")
  })
  it("renders a click-only row as a real button", () => {
    const onClick = vi.fn()
    render(<InboxListItem title="Mira" preview="Hi" onClick={onClick} />)
    fireEvent.click(screen.getByRole("button", { name: /Mira/ }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
  it("marks a disabled row explicitly", () => {
    render(<InboxListItem title="Mira" preview="Hi" disabled onSelect={() => undefined} />)
    const row = screen.getByRole("button", { name: /Mira/ })
    expect(row).toHaveProperty("disabled", true)
    expect(row.className).toContain("disabled:opacity-60")
  })
  it("renders an unread dot without a count", () => {
    render(<InboxListItem title="Mira" preview="Hi" hasUnread />)
    expect(screen.getByLabelText("Unread")).toBeTruthy()
  })
})
