import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { HeaderNav } from "./header-nav"
import type { HeaderNavItem } from "./header-nav.types"
import { headerNavLinkVariants } from "./header-nav.variants"

const items: HeaderNavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs", badge: 2 },
  { id: "agents", label: "Agents", href: "/agents" },
]

describe("HeaderNav", () => {
  it("renders a labelled nav landmark with real anchors", () => {
    render(<HeaderNav items={items} />)
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeTruthy()
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/")
    expect(screen.getByText("2")).toBeTruthy()
  })

  it("marks the first item current by default and moves aria-current on click", () => {
    const onActiveChange = vi.fn()
    render(<HeaderNav items={items} onActiveChange={onActiveChange} />)
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe(
      "page",
    )
    fireEvent.click(screen.getByRole("link", { name: /Docs/ }))
    expect(onActiveChange).toHaveBeenCalledWith("docs")
    expect(screen.getByRole("link", { name: /Docs/ }).getAttribute("aria-current")).toBe(
      "page",
    )
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBeNull()
  })

  it("honours a per-item active override", () => {
    render(
      <HeaderNav
        items={[
          { id: "home", label: "Home", href: "/" },
          { id: "docs", label: "Docs", href: "/docs", active: true },
        ]}
        defaultActiveId="home"
      />,
    )
    expect(screen.getByRole("link", { name: "Docs" }).getAttribute("aria-current")).toBe(
      "page",
    )
  })

  it("gives links a 44px coarse-pointer target, a focus ring and a non-colour active cue", () => {
    expect(headerNavLinkVariants({})).toContain("pointer-coarse:min-h-11")
    expect(headerNavLinkVariants({})).toContain("focus-visible:ring-3")
    expect(headerNavLinkVariants({ variant: "quiet", active: true })).toContain("underline")
    render(<HeaderNav items={items} />)
    const active = screen.getByRole("link", { name: "Home" })
    expect(active.getAttribute("data-active")).toBe("true")
    expect(active.className).toContain("focus-visible:ring-3")
  })

  it("renders children instead of items when provided", () => {
    render(
      <HeaderNav>
        <a href="/custom">Custom</a>
      </HeaderNav>,
    )
    expect(screen.getByRole("link", { name: "Custom" })).toBeTruthy()
    expect(screen.queryByRole("link", { name: "Home" })).toBeNull()
  })
})
