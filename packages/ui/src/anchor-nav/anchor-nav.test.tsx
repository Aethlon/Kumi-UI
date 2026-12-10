import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AnchorNav } from "./anchor-nav"
import { anchorNavVariants } from "./anchor-nav.variants"
import Example from "./examples/anchor-nav"

const ITEMS = [
  { id: "summary", label: "Summary" },
  { id: "details", label: "Details" },
]

describe("AnchorNav", () => {
  it("renders in-page anchor pills and marks the first current", () => {
    render(<AnchorNav items={ITEMS} />)
    expect(screen.getByRole("navigation", { name: "Anchors" })).toBeTruthy()
    expect(screen.getByRole("link", { name: /Summary/ }).getAttribute("href")).toBe("#summary")
    expect(screen.getByRole("link", { name: /Summary/ }).getAttribute("aria-current")).toBe("location")
  })

  it("moves the active pill on click", () => {
    const onSelect = vi.fn()
    render(<AnchorNav items={ITEMS} showHash={false} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("link", { name: "Details" }))
    expect(screen.getByRole("link", { name: "Details" }).getAttribute("aria-current")).toBe("location")
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it("supports sticky positioning and panel variant", () => {
    const { container } = render(<AnchorNav items={ITEMS} sticky variant="panel" />)
    expect(container.querySelector('[data-slot="anchor-nav"]')?.className).toContain("sticky")
    expect(anchorNavVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("link", { name: /Comments/ }))
    expect(screen.getByText("ANCHOR / #comments")).toBeTruthy()
  })
})
