import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NavDivider } from "./nav-divider"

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

  it("renders a decorative vertical rule that stretches", () => {
    const { container } = render(<NavDivider orientation="vertical" />)
    const divider = container.querySelector('[data-slot="nav-divider"]')
    expect(divider?.getAttribute("data-orientation")).toBe("vertical")
    expect(divider?.className).toContain("self-stretch")
    expect(divider?.getAttribute("aria-hidden")).toBe("true")
  })
})
