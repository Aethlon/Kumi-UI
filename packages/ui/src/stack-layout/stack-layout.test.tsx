import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StackLayout } from "./stack-layout"
import Example from "./examples/stack-layout"

describe("StackLayout", () => {
  it("renders the example rows with default rhythm", () => {
    const { container } = render(<Example />)
    const stack = container.querySelector('[data-slot="stack-layout"]')
    expect(stack?.getAttribute("data-size")).toBe("default")
    expect(stack?.getAttribute("data-align")).toBe("stretch")
    expect(screen.getByText("Miko Kato")).toBeTruthy()
    expect(screen.getByText("Gap / default · Align / stretch")).toBeTruthy()
  })

  it("changes gap and alignment from the example controls", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Loose" }))
    fireEvent.click(screen.getByRole("button", { name: "Center rows" }))
    const stack = container.querySelector('[data-slot="stack-layout"]')
    expect(stack?.getAttribute("data-size")).toBe("lg")
    expect(stack?.getAttribute("data-align")).toBe("center")
    expect(screen.getByText("Gap / lg · Align / center")).toBeTruthy()
  })

  it("applies the divided variant classes", () => {
    const { container } = render(<StackLayout variant="divided" size="sm" align="start" />)
    const stack = container.querySelector('[data-slot="stack-layout"]')
    expect(stack?.className).toContain("divide-y")
    expect(stack?.className).toContain("items-start")
    expect(stack?.className).toContain("s02-list-in")
  })

  it("hands its living loop over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Loose" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
