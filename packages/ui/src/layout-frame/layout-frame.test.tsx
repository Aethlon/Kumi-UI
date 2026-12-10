import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LayoutFrame } from "./layout-frame"
import { layoutFrameVariants } from "./layout-frame.variants"
import Example from "./examples/layout-frame"

describe("LayoutFrame", () => {
  it("renders landmark slot children in the layout-frame slot", () => {
    const { container } = render(
      <LayoutFrame>
        <header>page banner</header>
        <main>page main</main>
        <footer>page foot</footer>
      </LayoutFrame>,
    )

    const root = container.querySelector('[data-slot="layout-frame"]')
    expect(screen.getByText("page banner")).toBeTruthy()
    expect(screen.getByText("page main")).toBeTruthy()
    expect(screen.getByText("page foot")).toBeTruthy()
    expect(root?.className).toContain("flex-col")
    expect(root?.getAttribute("data-fill")).toBeNull()
  })

  it("marks fillHeight with data-fill and the fill utilities", () => {
    const { container } = render(<LayoutFrame fillHeight>filled shell</LayoutFrame>)
    const root = container.querySelector('[data-slot="layout-frame"]')

    expect(root?.getAttribute("data-fill")).toBe("true")
    expect(root?.className).toContain("min-h-full")
  })

  it("exposes a token-only variant map", () => {
    expect(layoutFrameVariants({})).toContain("bg-background")
    expect(layoutFrameVariants({ variant: "muted" })).toContain("bg-muted/30")
    expect(layoutFrameVariants({ variant: "quiet" })).toContain("bg-transparent")
  })
})

describe("LayoutFrameExample", () => {
  it("composes a mini page and toggles its footer slot", () => {
    const { container } = render(<Example />)

    expect(container.querySelector('[data-slot="layout-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-body"]')).toBeTruthy()
    expect(screen.getByText("Page footer strip")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Footer" }))

    expect(screen.queryByText("Page footer strip")).toBeNull()
    expect(screen.getByText(/footer hidden/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "muted" }))
    expect(screen.getByText(/Variant muted/)).toBeTruthy()
  })
})
