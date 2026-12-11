import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TabBar } from "./tab-bar"

const items = [
  { id: "home", label: "Home" },
  { id: "search", label: "Search", href: "#/search" },
  { id: "alerts", label: "Alerts", badge: 3 },
  { id: "locked", label: "Locked", disabled: true },
]

describe("TabBar", () => {
  it("marks the active item with aria-current=page", () => {
    render(<TabBar items={items} value="home" />)
    expect(screen.getByRole("button", { name: /home/i })).toHaveAttribute(
      "aria-current",
      "page",
    )
    expect(screen.getByText("3")).toBeTruthy()
  })

  it("calls onValueChange when a button item is clicked", () => {
    const onValueChange = vi.fn()
    render(<TabBar items={items} value="home" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /alerts/i }))
    expect(onValueChange).toHaveBeenCalledWith("alerts")
  })

  it("tracks the active item when uncontrolled", () => {
    render(<TabBar items={items} defaultValue="home" />)
    fireEvent.click(screen.getByRole("button", { name: /alerts/i }))
    expect(screen.getByRole("button", { name: /alerts/i })).toHaveAttribute(
      "aria-current",
      "page",
    )
  })

  it("marks the active item with a brand indicator bar and safe-area padding on the bar", () => {
    const { container } = render(<TabBar items={items} value="home" />)
    const active = screen.getByRole("button", { name: /home/i })
    expect(active.className).toContain("before:bg-brand")
    expect(active.className).toContain("pointer-coarse:min-h-11")
    expect(active.className).toContain("active:scale-[0.97]")
    expect(container.querySelector('[data-slot="tab-bar"]')?.className).toContain(
      "safe-area-inset-bottom",
    )
  })

  it("renders href items as anchors and disables locked items", () => {
    render(<TabBar items={items} value="home" />)
    expect(screen.getByRole("link", { name: /search/i })).toHaveAttribute("href", "#/search")
    expect(screen.getByRole("button", { name: /locked/i })).toBeDisabled()
  })
})
