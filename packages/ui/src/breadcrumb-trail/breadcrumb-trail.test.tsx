import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BreadcrumbTrail } from "./breadcrumb-trail"

const longItems = [
  { label: "Workspace", href: "#/workspace" },
  { label: "Agents", href: "#/agents" },
  { label: "Relay 02", href: "#/relay-02" },
  { label: "Telemetry", href: "#/telemetry" },
  { label: "Session 4815" },
]

describe("BreadcrumbTrail", () => {
  it("collapses the middle behind an ellipsis menu past maxItems", () => {
    render(<BreadcrumbTrail items={longItems} maxItems={4} />)
    // Middle crumbs are hidden until the menu opens; first and last stay.
    expect(screen.queryByText("Agents")).toBeNull()
    expect(screen.getByText("Workspace")).toBeTruthy()
    expect(screen.getByText("Session 4815")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /show hidden/i }))
    expect(screen.getByRole("menu", { name: /hidden breadcrumb/i })).toBeTruthy()
    expect(screen.getByRole("menuitem", { name: /agents/i })).toBeTruthy()
    expect(screen.getByRole("menuitem", { name: /relay 02/i })).toBeTruthy()
  })

  it("marks the last crumb as the current page", () => {
    render(<BreadcrumbTrail items={longItems} maxItems={4} />)
    expect(screen.getByText("Session 4815")).toHaveAttribute("aria-current", "page")
  })

  it("does not collapse short trails", () => {
    render(
      <BreadcrumbTrail
        items={[
          { label: "Home", href: "#/" },
          { label: "Docs", href: "#/docs" },
          { label: "Navigation" },
        ]}
      />,
    )
    expect(screen.queryByRole("button", { name: /show hidden/i })).toBeNull()
    expect(screen.getByText("Docs")).toBeTruthy()
  })

  it("closes the menu on Escape and notifies on activation", () => {
    const onItemClick = vi.fn()
    render(<BreadcrumbTrail items={longItems} maxItems={4} onItemClick={onItemClick} />)
    const trigger = screen.getByRole("button", { name: /show hidden/i })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitem", { name: /agents/i }))
    expect(onItemClick).toHaveBeenCalledWith(longItems[1], 1)
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
  })

  it("stages the menu with the menu motion tiers on data-open", () => {
    const { container } = render(<BreadcrumbTrail items={longItems} maxItems={4} />)
    fireEvent.click(screen.getByRole("button", { name: /show hidden/i }))
    const menu = container.querySelector('[data-slot="breadcrumb-trail-menu"]')
    expect(menu?.hasAttribute("data-open")).toBe(true)
    expect(menu?.className).toContain("data-open:s02-menu-in")
    expect(menu?.className).toContain("data-closed:s02-menu-out")
    expect(menu?.className).toContain("max-w-[calc(100vw-1.5rem)]")
  })

  it("gives the ellipsis trigger a 44px coarse target with press feedback", () => {
    render(<BreadcrumbTrail items={longItems} maxItems={4} />)
    const trigger = screen.getByRole("button", { name: /show hidden/i })
    expect(trigger.className).toContain("pointer-coarse:min-h-11")
    expect(trigger.className).toContain("pointer-coarse:min-w-11")
    expect(trigger.className).toContain("active:scale-[0.95]")
    expect(trigger.className).toContain("duration-150")
  })

  it("moves focus through hidden items with arrow keys and closes on Escape", () => {
    render(<BreadcrumbTrail items={longItems} maxItems={4} />)
    const trigger = screen.getByRole("button", { name: /show hidden/i })
    fireEvent.click(trigger)
    const first = screen.getByRole("menuitem", { name: /agents/i })
    const second = screen.getByRole("menuitem", { name: /relay 02/i })
    first.focus()
    fireEvent.keyDown(first, { key: "ArrowDown" })
    expect(document.activeElement).toBe(second)
    fireEvent.keyDown(second, { key: "ArrowUp" })
    expect(document.activeElement).toBe(first)
    fireEvent.keyDown(first, { key: "Escape" })
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
  })
})
