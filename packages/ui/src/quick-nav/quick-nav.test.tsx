import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { QuickNav } from "./quick-nav"
import { quickNavVariants } from "./quick-nav.variants"
import Example from "./examples/quick-nav"

const ITEMS = [
  { id: "today", label: "Today", shortcut: "1" },
  { id: "inbox", label: "Inbox", shortcut: "2" },
]

describe("QuickNav", () => {
  it("renders shortcut chips with kbd hints", () => {
    render(<QuickNav items={ITEMS} />)
    expect(screen.getByRole("navigation", { name: "Quick links" })).toBeTruthy()
    expect(screen.getByRole("link", { name: /Today/ }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByText("1")).toBeTruthy()
  })

  it("updates the active chip on click", () => {
    const onNavigate = vi.fn()
    render(<QuickNav items={ITEMS} onNavigate={onNavigate} />)
    fireEvent.click(screen.getByRole("link", { name: /Inbox/ }))
    expect(screen.getByRole("link", { name: /Inbox/ }).getAttribute("aria-current")).toBe("page")
    expect(onNavigate).toHaveBeenCalledTimes(1)
  })

  it("supports panel variant classes", () => {
    expect(quickNavVariants({ variant: "panel" })).toContain("border-border/35")
    expect(quickNavVariants({ size: "sm" })).toContain("text-xs")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("link", { name: /Reports/ }))
    expect(screen.getByText("SHORTCUT / REPORTS")).toBeTruthy()
  })
})
