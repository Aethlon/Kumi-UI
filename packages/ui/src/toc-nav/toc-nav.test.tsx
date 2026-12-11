import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TocNav } from "./toc-nav"
import { tocNavVariants } from "./toc-nav.variants"
import Example from "./examples/toc-nav"

const ITEMS = [
  { id: "install", label: "Install", level: 1 },
  { id: "variants", label: "Variants", level: 2 },
] as const

describe("TocNav", () => {
  it("renders a contents list pointing at heading ids", () => {
    render(<TocNav items={[...ITEMS]} />)
    const nav = screen.getByRole("navigation", { name: "Table of contents" })
    expect(nav).toBeTruthy()
    expect(screen.getByText("On this page")).toBeTruthy()
    expect(screen.getByRole("link", { name: /Install/ }).getAttribute("href")).toBe("#install")
    expect(screen.getByRole("link", { name: /Install/ }).getAttribute("aria-current")).toBe("location")
  })

  it("updates the active heading on click", () => {
    const onSelect = vi.fn()
    render(<TocNav items={[...ITEMS]} showIndex={false} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("link", { name: "Variants" }))
    expect(screen.getByRole("link", { name: "Variants" }).getAttribute("aria-current")).toBe("location")
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it("tweens the brand indicator between rows instead of mounting it instantly", () => {
    const { container } = render(<TocNav items={[...ITEMS]} />)
    const indicators = container.querySelectorAll('[data-slot="toc-nav-indicator"]')
    expect(indicators).toHaveLength(ITEMS.length)
    expect(indicators[0]?.className).toContain("opacity-100")
    expect(indicators[0]?.className).toContain("scale-y-100")
    expect(indicators[1]?.className).toContain("opacity-0")
    expect(screen.getByRole("link", { name: /Install/ }).className).toContain(
      "pointer-coarse:min-h-11",
    )
  })

  it("supports controlled activeId and panel variant", () => {
    render(<TocNav items={[...ITEMS]} activeId="variants" variant="panel" />)
    expect(screen.getByRole("link", { name: /Variants/ }).getAttribute("aria-current")).toBe("location")
    expect(tocNavVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("link", { name: /Accessibility/ }))
    expect(screen.getByText("HEADING / #accessibility")).toBeTruthy()
  })
})
