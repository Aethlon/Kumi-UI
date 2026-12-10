import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SectionNav } from "./section-nav"
import { sectionNavVariants } from "./section-nav.variants"
import Example from "./examples/section-nav"

const SECTIONS = [
  { id: "start", label: "Getting started", description: "Install" },
  { id: "api", label: "API reference" },
]

describe("SectionNav", () => {
  it("renders section links with descriptions and marks one current", () => {
    render(<SectionNav sections={SECTIONS} title="Guide" />)
    expect(screen.getByRole("navigation", { name: "Sections" })).toBeTruthy()
    expect(screen.getByText("Guide")).toBeTruthy()
    expect(screen.getByText("Install")).toBeTruthy()
    expect(screen.getByRole("link", { name: /Getting started/ }).getAttribute("aria-current")).toBe("location")
  })

  it("moves the active section on click and calls onSelect", () => {
    const onSelect = vi.fn()
    render(<SectionNav sections={SECTIONS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("link", { name: /API reference/ }))
    expect(screen.getByRole("link", { name: /API reference/ }).getAttribute("aria-current")).toBe("location")
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it("supports controlled activeId and panel variant", () => {
    render(<SectionNav sections={SECTIONS} activeId="api" variant="panel" />)
    expect(screen.getByRole("link", { name: /API reference/ }).getAttribute("aria-current")).toBe("location")
    expect(sectionNavVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("link", { name: /Configuration/ }))
    expect(screen.getByText("SECTION / CONFIGURATION")).toBeTruthy()
  })
})
