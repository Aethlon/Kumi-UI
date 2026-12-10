import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { UnreadDivider } from "./unread-divider"
import { unreadDividerLineVariants, unreadDividerVariants } from "./unread-divider.variants"
import Example from "./examples/unread-divider"

afterEach(cleanup)

describe("UnreadDivider", () => {
  it("renders the unread count and separator label", () => {
    render(<UnreadDivider count={3} />)
    const divider = screen.getByRole("separator")
    expect(divider.getAttribute("aria-label")).toContain("3 unread messages")
    expect(screen.getByText("3 unread messages")).toBeTruthy()
    expect(divider.getAttribute("data-count")).toBe("3")
  })

  it("uses singular wording for one message", () => {
    render(<UnreadDivider count={1} />)
    expect(screen.getByText("1 unread message")).toBeTruthy()
  })

  it("falls back to the label at zero and hides the action", () => {
    render(<UnreadDivider count={0} label="Earlier today" onMarkRead={() => undefined} />)
    expect(screen.getByText("Earlier today")).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Mark read" })).toBeNull()
  })

  it("calls onMarkRead from the mark-read button", () => {
    const onMarkRead = vi.fn()
    render(<UnreadDivider count={2} onMarkRead={onMarkRead} />)
    fireEvent.click(screen.getByRole("button", { name: "Mark read" }))
    expect(onMarkRead).toHaveBeenCalledTimes(1)
  })

  it("exposes token-only variants", () => {
    expect(unreadDividerVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(unreadDividerLineVariants({ variant: "default" })).toContain("bg-brand/40")
    expect(unreadDividerLineVariants({ variant: "quiet" })).toContain("bg-border/35")
  })
})

describe("UnreadDividerExample", () => {
  it("adds and clears unread messages", () => {
    render(<Example />)
    expect(screen.getByText(/3 unread below/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Add message" }))
    expect(screen.getByText(/4 unread below/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mark read" }))
    expect(screen.getAllByText(/All caught up/).length).toBeGreaterThan(0)
    expect(screen.queryByRole("button", { name: "Mark read" })).toBeNull()
  })
})
