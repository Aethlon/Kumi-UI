import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SideNav, SideNavItem, SideNavSection } from "./side-nav"

function Fixture({ collapsed = false, onClick }: { collapsed?: boolean; onClick?: () => void }) {
  return (
    <SideNav
      aria-label="Workspace"
      collapsed={collapsed}
      header={<span>Acme</span>}
      footer={<span className="font-dotmatrix text-xs">ENV / PROD</span>}
    >
      <SideNavSection label="General">
        <SideNavItem href="#home" active aria-label="Home" onClick={onClick}>
          Home
        </SideNavItem>
        <SideNavItem href="#runs" aria-label="Runs" onClick={onClick}>
          Runs
        </SideNavItem>
      </SideNavSection>
    </SideNav>
  )
}

describe("SideNav", () => {
  it("renders a labelled vertical nav landmark with header, sections and footer", () => {
    const { container } = render(<Fixture />)
    const nav = container.querySelector('[data-slot="side-nav"]')
    expect(nav?.tagName).toBe("NAV")
    expect(nav?.className).toContain("border-r")
    expect(nav?.className).toContain("border-border/35")
    expect(nav?.className).not.toContain("backdrop-blur")
    expect(screen.getByRole("navigation", { name: "Workspace" })).toBeTruthy()
    expect(screen.getByText("Acme")).toBeTruthy()
    expect(screen.getByText("General")).toBeTruthy()
    expect(screen.getByText("ENV / PROD")).toBeTruthy()
  })

  it("marks the active item with aria-current and forwards clicks", () => {
    const onClick = vi.fn()
    render(<Fixture onClick={onClick} />)
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByRole("link", { name: "Runs" }).getAttribute("aria-current")).toBeNull()
    fireEvent.click(screen.getByRole("link", { name: "Runs" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("gives items a 44px touch target and press feedback", () => {
    render(<Fixture />)
    const item = screen.getByRole("link", { name: "Runs" })
    expect(item.className).toContain("pointer-coarse:min-h-11")
    expect(item.className).toContain("active:scale-[0.98]")
    expect(item.className).toContain("focus-visible:ring-3")
  })

  it("collapses to an icon rail: narrow width and hidden labels", () => {
    const { container } = render(<Fixture collapsed />)
    const nav = container.querySelector('[data-slot="side-nav"]')
    expect(nav?.getAttribute("data-collapsed")).toBe("true")
    expect(nav?.className).toContain("w-16")
    expect(nav?.className).toContain("side-nav-item-label")
    // Labels stay addressable through aria-label while collapsed.
    expect(screen.getByRole("link", { name: "Home" })).toBeTruthy()
  })
})
