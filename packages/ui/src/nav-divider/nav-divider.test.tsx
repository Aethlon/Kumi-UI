import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NavDivider } from "./nav-divider"
import Example from "./examples/nav-divider"

describe("NavDivider", () => {
  it("renders a plain separator rule without a label", () => {
    const { container } = render(<NavDivider />)
    const divider = container.querySelector('[data-slot="nav-divider"]')
    expect(divider).toBeTruthy()
    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("horizontal")
  })

  it("renders a dotmatrix label between two rules, centred by default", () => {
    const { container } = render(<NavDivider label="Workspace" />)
    const divider = container.querySelector('[data-slot="nav-divider"]')
    expect(divider?.getAttribute("data-label-align")).toBe("center")
    expect(screen.getByText("Workspace").className).toContain("font-dotmatrix")
    expect(divider?.querySelectorAll('[data-slot="separator"]')).toHaveLength(2)
  })

  it("honours labelAlign start and renders children as the label", () => {
    const { container } = render(<NavDivider labelAlign="start">Library</NavDivider>)
    const divider = container.querySelector('[data-slot="nav-divider"]')
    expect(divider?.getAttribute("data-label-align")).toBe("start")
    expect(screen.getByText("Library")).toBeTruthy()
    expect(divider?.querySelectorAll('[data-slot="separator"]')).toHaveLength(1)
  })

  it("animates the label when its alignment changes", () => {
    const { rerender } = render(<NavDivider label="Workspace" labelAlign="center" />)
    const label = screen.getByText("Workspace")
    expect(label.className).toContain("s02-pop-in")
    expect(label.className).toContain("motion-reduce:animate-none")
    rerender(<NavDivider label="Workspace" labelAlign="end" />)
    const divider = screen.getByText("Workspace").closest('[data-slot="nav-divider"]')
    expect(divider?.getAttribute("data-label-align")).toBe("end")
    expect(divider?.querySelectorAll('[data-slot="separator"]')).toHaveLength(1)
  })

  it("renders the living example statically under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("ALIGN / CENTER")).toBeTruthy()
  })

  it("renders a decorative vertical rule that stretches", () => {
    const { container } = render(<NavDivider orientation="vertical" />)
    const divider = container.querySelector('[data-slot="nav-divider"]')
    expect(divider?.getAttribute("data-orientation")).toBe("vertical")
    expect(divider?.className).toContain("self-stretch")
    expect(divider?.getAttribute("aria-hidden")).toBe("true")
  })
})
