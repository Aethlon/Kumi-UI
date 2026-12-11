import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SubNav, SubNavItem } from "./sub-nav"

function Fixture({ onClick }: { onClick?: () => void }) {
  return (
    <SubNav aria-label="Project">
      <SubNavItem href="#overview" active onClick={onClick}>
        Overview
      </SubNavItem>
      <SubNavItem href="#activity" onClick={onClick}>
        Activity
      </SubNavItem>
      <SubNavItem href="#settings" onClick={onClick}>
        Settings
      </SubNavItem>
    </SubNav>
  )
}

describe("SubNav", () => {
  it("renders a labelled nav landmark on a hairline rule", () => {
    const { container } = render(<Fixture />)
    const nav = container.querySelector('[data-slot="sub-nav"]')
    expect(nav?.tagName).toBe("NAV")
    expect(nav?.className).toContain("border-b")
    expect(nav?.className).toContain("border-border/35")
    expect(screen.getByRole("navigation", { name: "Project" })).toBeTruthy()
  })

  it("marks the active link with aria-current and an underline", () => {
    render(<Fixture />)
    const active = screen.getByRole("link", { name: "Overview" })
    expect(active.getAttribute("aria-current")).toBe("page")
    expect(active.className).toContain("border-foreground")
    expect(screen.getByRole("link", { name: "Activity" }).getAttribute("aria-current")).toBeNull()
  })

  it("gives items a 44px touch target with press feedback", () => {
    render(<Fixture />)
    const item = screen.getByRole("link", { name: "Activity" })
    expect(item.className).toContain("pointer-coarse:min-h-11")
    expect(item.className).toContain("active:opacity-70")
    expect(item.className).toContain("focus-visible:ring-3")
  })

  it("scrolls its list inside the row and forwards clicks", () => {
    const onClick = vi.fn()
    const { container } = render(<Fixture onClick={onClick} />)
    const list = container.querySelector('[data-slot="sub-nav-list"]')
    expect(list?.className).toContain("overflow-x-auto")
    expect(list?.className).toContain("max-w-7xl")
    fireEvent.click(screen.getByRole("link", { name: "Activity" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
