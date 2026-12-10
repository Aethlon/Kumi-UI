import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MobileNav } from "./mobile-nav"
import type { MobileNavItem } from "./mobile-nav.types"

const items: MobileNavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "inbox", label: "Inbox", href: "/inbox", badge: 3 },
  { id: "settings", label: "Settings", href: "/settings" },
]

describe("MobileNav", () => {
  it("renders a labelled bottom bar with real anchors and a badge", () => {
    render(<MobileNav items={items} collapse={false} />)
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeTruthy()
    expect(screen.getByRole("link", { name: /Home/ }).getAttribute("href")).toBe("/")
    expect(screen.getByText("3")).toBeTruthy()
  })

  it("marks the first item current by default and moves aria-current on click", () => {
    const onActiveChange = vi.fn()
    render(<MobileNav items={items} collapse={false} onActiveChange={onActiveChange} />)
    expect(screen.getByRole("link", { name: /Home/ }).getAttribute("aria-current")).toBe("page")
    fireEvent.click(screen.getByRole("link", { name: /Inbox/ }))
    expect(onActiveChange).toHaveBeenCalledWith("inbox")
    expect(screen.getByRole("link", { name: /Inbox/ }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByRole("link", { name: /Home/ }).getAttribute("aria-current")).toBeNull()
  })

  it("collapses at md and up by default, and can pin to the viewport bottom", () => {
    const { container } = render(<MobileNav items={items} fixed />)
    const nav = container.querySelector('[data-slot="mobile-nav"]')
    expect(nav?.className).toContain("md:hidden")
    expect(nav?.className).toContain("fixed")
    expect(nav?.className).toContain("bottom-0")
  })

  it("renders children instead of items when provided", () => {
    render(
      <MobileNav collapse={false}>
        <a href="/custom">Custom</a>
      </MobileNav>,
    )
    expect(screen.getByRole("link", { name: "Custom" })).toBeTruthy()
    expect(screen.queryByRole("link", { name: /Home/ })).toBeNull()
  })
})
