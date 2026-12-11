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

  it("paints the active chip with a brand dot and 44px touch target", () => {
    const { container } = render(<QuickNav items={ITEMS} />)
    const active = screen.getByRole("link", { name: /Today/ })
    expect(active.className).toContain("min-h-11")
    expect(active.className).toContain("active:scale-[0.98]")
    expect(active.className).toContain("bg-accent")
    expect(active.querySelector(".bg-brand")).toBeTruthy()
    expect(container.querySelectorAll(".bg-brand").length).toBe(1)
  })

  it("example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("link", { name: /Inbox/ }))
    expect(loop.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
