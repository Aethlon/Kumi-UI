import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LayoutWrapper } from "./layout-wrapper"
import { layoutWrapperVariants } from "./layout-wrapper.variants"
import Example from "./examples/layout-wrapper"

describe("LayoutWrapper", () => {
  it("renders children in the layout-wrapper slot", () => {
    const { container } = render(<LayoutWrapper>page copy</LayoutWrapper>)

    expect(screen.getByText("page copy")).toBeTruthy()
    const root = container.querySelector('[data-slot="layout-wrapper"]')
    expect(root?.getAttribute("data-width")).toBe("contained")
  })

  it("reflects the width axis", () => {
    const { container } = render(<LayoutWrapper width="narrow">narrow copy</LayoutWrapper>)
    const root = container.querySelector('[data-slot="layout-wrapper"]')

    expect(root?.getAttribute("data-width")).toBe("narrow")
    expect(root?.className).toContain("max-w-2xl")
  })

  it("exposes token-only variant maps", () => {
    expect(layoutWrapperVariants({ width: "full" })).toContain("max-w-none")
    expect(layoutWrapperVariants({ gutter: "flush" })).toContain("px-0")
    expect(layoutWrapperVariants({ gutter: "roomy" })).toContain("sm:px-10")
  })
})

describe("LayoutWrapperExample", () => {
  it("switches the wrapper width from the option buttons", () => {
    const { container } = render(<Example />)

    fireEvent.click(screen.getByRole("button", { name: "full" }))

    const root = container.querySelector('[data-slot="layout-wrapper"]')
    expect(root?.getAttribute("data-width")).toBe("full")
    expect(screen.getByText(/Width full/)).toBeTruthy()
  })

  it("crossfades the column content and hands the loop over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")

    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(container.querySelector('[data-slot="layout-wrapper-card"]')?.className).toContain(
      "s02-pop-in",
    )

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
