import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NavItem } from "./nav-item"

describe("NavItem", () => {
  it("renders a link row with label, description and badge", () => {
    render(
      <NavItem href="/inbox" description="3 unread conversations" badge={3}>
        Inbox
      </NavItem>,
    )
    const link = screen.getByRole("link", { name: /Inbox/ })
    expect(link.getAttribute("href")).toBe("/inbox")
    expect(screen.getByText("3 unread conversations")).toBeTruthy()
    expect(screen.getByText("3")).toBeTruthy()
  })

  it("marks the active item with aria-current=page", () => {
    render(
      <NavItem href="/inbox" active>
        Inbox
      </NavItem>,
    )
    expect(screen.getByRole("link", { name: "Inbox" }).getAttribute("aria-current")).toBe(
      "page",
    )
  })

  it("swallows clicks when disabled", () => {
    const onClick = vi.fn()
    const { container } = render(
      <NavItem href="/inbox" disabled onClick={onClick}>
        Inbox
      </NavItem>,
    )
    // No href, so it is not a link role — query the anchor element directly.
    const link = container.querySelector('a[data-slot="nav-item"]')
    expect(link).toBeTruthy()
    expect(link?.getAttribute("href")).toBeNull()
    if (link) fireEvent.click(link)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("renders trailing content after the label", () => {
    render(
      <NavItem href="/settings" trailing={<span className="font-dotmatrix text-xs">⌘,</span>}>
        Settings
      </NavItem>,
    )
    expect(screen.getByText("⌘,")).toBeTruthy()
  })
})
