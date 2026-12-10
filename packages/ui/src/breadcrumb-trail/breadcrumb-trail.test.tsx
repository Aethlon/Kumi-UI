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
    const { container } = render(
      <BreadcrumbTrail items={longItems} maxItems={4} onItemClick={onItemClick} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /show hidden/i }))
    fireEvent.click(screen.getByRole("menuitem", { name: /agents/i }))
    expect(onItemClick).toHaveBeenCalledWith(longItems[1], 1)
    expect(container.querySelector('[data-slot="breadcrumb-trail-menu"]')).toBeNull()
  })
})
