import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MobileNav } from "./mobile-nav"
import type { MobileNavItem } from "./mobile-nav.types"
import Example from "./examples/mobile-nav"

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

  it("gives links a 44px coarse-pointer target and marks the active link", () => {
    render(<MobileNav items={items} collapse={false} />)
    const home = screen.getByRole("link", { name: /Home/ })
    expect(home.getAttribute("data-active")).toBe("true")
    expect(home.className).toContain("pointer-coarse:min-h-11")
    expect(home.className).toContain("focus-visible:ring-3")
  })

  it("renders the living example statically under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("ACTIVE / RUNS")).toBeTruthy()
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
