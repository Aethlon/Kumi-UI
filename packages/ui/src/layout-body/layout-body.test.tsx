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
    expect(root?.getAttribute("tabindex")).toBeNull()
  })

  it("marks scroll mode with data-scroll, the overflow utility and a focus stop", () => {
    const { container } = render(<LayoutBody scroll>scrolling copy</LayoutBody>)
    const root = container.querySelector('[data-slot="layout-body"]')

    expect(root?.getAttribute("data-scroll")).toBe("true")
    expect(root?.getAttribute("tabindex")).toBe("0")
    expect(root?.className).toContain("overflow-y-auto")
    expect(root?.className).toContain("overscroll-contain")
  })

  it("exposes token-only variant maps", () => {
    expect(layoutBodyVariants({ density: "flush" })).toContain("p-0")
    expect(layoutBodyVariants({ density: "comfortable" })).toContain("sm:p-6")
    expect(layoutBodyVariants({ variant: "muted" })).toContain("bg-muted/30")
  })
})

describe("LayoutBodyExample", () => {
  it("composes a mini page, stays static under reduced motion and hands over", () => {
    const { container } = render(<Example />)

    expect(container.querySelector('[data-slot="layout-header"]')).toBeTruthy()
    expect(screen.getByText(/Scroll on \| Comfortable/)).toBeTruthy()
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
