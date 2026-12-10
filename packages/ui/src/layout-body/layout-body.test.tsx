import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LayoutBody } from "./layout-body"
import { layoutBodyVariants } from "./layout-body.variants"
import Example from "./examples/layout-body"

describe("LayoutBody", () => {
  it("renders children in the main landmark slot", () => {
    const { container } = render(<LayoutBody>body copy</LayoutBody>)
    const root = container.querySelector('[data-slot="layout-body"]')

    expect(root?.tagName).toBe("MAIN")
    expect(screen.getByText("body copy")).toBeTruthy()
    expect(root?.getAttribute("data-scroll")).toBeNull()
  })

  it("marks scroll mode with data-scroll and the overflow utility", () => {
    const { container } = render(<LayoutBody scroll>scrolling copy</LayoutBody>)
    const root = container.querySelector('[data-slot="layout-body"]')

    expect(root?.getAttribute("data-scroll")).toBe("true")
    expect(root?.className).toContain("overflow-y-auto")
  })

  it("exposes token-only variant maps", () => {
    expect(layoutBodyVariants({ density: "flush" })).toContain("p-0")
    expect(layoutBodyVariants({ density: "comfortable" })).toContain("sm:p-6")
    expect(layoutBodyVariants({ variant: "muted" })).toContain("bg-muted/30")
  })
})

describe("LayoutBodyExample", () => {
  it("composes a mini page and toggles scroll and density", () => {
    const { container } = render(<Example />)

    expect(container.querySelector('[data-slot="layout-header"]')).toBeTruthy()
    expect(screen.getByText(/Scroll on/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Scroll" }))
    expect(screen.getByText(/Scroll off/)).toBeTruthy()
    expect(
      container.querySelector('[data-slot="layout-body"]')?.getAttribute("data-scroll"),
    ).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "Compact" }))
    const readout = container.querySelector('[aria-live="polite"]')
    expect(readout?.textContent).toContain("Scroll off")
    expect(readout?.textContent).toContain("Compact")
  })
})
