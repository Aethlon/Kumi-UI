import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SecondaryNav, SecondaryNavItem } from "./secondary-nav"
import Example from "./examples/secondary-nav"

function Fixture({ onClick }: { onClick?: () => void }) {
  return (
    <SecondaryNav
      aria-label="Section"
      end={<span className="font-dotmatrix text-xs">RUNS / 48</span>}
    >
      <SecondaryNavItem href="#overview" active onClick={onClick}>
        Overview
      </SecondaryNavItem>
      <SecondaryNavItem href="#runs" onClick={onClick}>
        Runs
      </SecondaryNavItem>
      <SecondaryNavItem href="#settings" onClick={onClick}>
        Settings
      </SecondaryNavItem>
    </SecondaryNav>
  )
}

describe("SecondaryNav", () => {
  it("renders a labelled nav landmark with a pinned trailing slot", () => {
    const { container } = render(<Fixture />)
    const nav = container.querySelector('[data-slot="secondary-nav"]')
    expect(nav?.tagName).toBe("NAV")
    expect(nav?.className).toContain("border-border/35")
    expect(screen.getByRole("navigation", { name: "Section" })).toBeTruthy()
    expect(screen.getByText("RUNS / 48")).toBeTruthy()
  })

  it("marks the active link with aria-current and a foreground underline", () => {
    render(<Fixture />)
    const active = screen.getByRole("link", { name: "Overview" })
    expect(active.getAttribute("aria-current")).toBe("page")
    expect(active.className).toContain("border-foreground")
    expect(screen.getByRole("link", { name: "Runs" }).getAttribute("aria-current")).toBeNull()
  })

  it("scrolls the link list internally and forwards clicks", () => {
    const onClick = vi.fn()
    const { container } = render(<Fixture onClick={onClick} />)
    const list = container.querySelector('[data-slot="secondary-nav-list"]')
    expect(list?.className).toContain("overflow-x-auto")
    expect(list?.className).toContain("flex-1")
    fireEvent.click(screen.getByRole("link", { name: "Runs" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("gives items a 44px touch target with hover and active equivalents", () => {
    render(<Fixture />)
    const runs = screen.getByRole("link", { name: "Runs" })
    expect(runs.className).toContain("min-h-11")
    expect(runs.className).toContain("hover:bg-accent/50")
    expect(runs.className).toContain("active:bg-accent")
    expect(runs.className).toContain("focus-visible:ring-3")
  })

  it("example readout follows selection and hands over on interaction", () => {
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("link", { name: "Deployments" }))
    expect(screen.getByText("SECTION / DEPLOYMENTS")).toBeTruthy()
    expect(
      screen.getByRole("link", { name: "Deployments" }).getAttribute("aria-current"),
    ).toBe("page")
    expect(loop.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
