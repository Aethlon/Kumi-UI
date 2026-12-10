import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LayoutFooter } from "./layout-footer"
import { layoutFooterVariants } from "./layout-footer.variants"
import Example from "./examples/layout-footer"

describe("LayoutFooter", () => {
  it("renders content, meta and actions in a footer element", () => {
    const { container } = render(
      <LayoutFooter meta="3 runs | saved" actions={<button type="button">Open</button>}>
        Page summary line
      </LayoutFooter>,
    )

    const root = container.querySelector('[data-slot="layout-footer"]')
    expect(root?.tagName).toBe("FOOTER")
    expect(screen.getByText("Page summary line")).toBeTruthy()
    expect(screen.getByText("3 runs | saved")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Open" })).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-footer-content"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-footer-meta"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-footer-actions"]')).toBeTruthy()
  })

  it("omits meta and actions slots when not given", () => {
    const { container } = render(<LayoutFooter>bare footer</LayoutFooter>)

    expect(screen.getByText("bare footer")).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-footer-meta"]')).toBeNull()
    expect(container.querySelector('[data-slot="layout-footer-actions"]')).toBeNull()
  })

  it("exposes token-only variant maps", () => {
    expect(layoutFooterVariants({})).toContain("border-border/35")
    expect(layoutFooterVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(layoutFooterVariants({ size: "sm" })).toContain("px-3")
  })
})

describe("LayoutFooterExample", () => {
  it("increments the footer meta count, stays static and hands over", () => {
    const { container } = render(<Example />)

    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("2 items | saved")).toBeTruthy()
    expect(screen.getByText(/Variant default \| count 2/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Add item" }))
    expect(screen.getByText("3 items | saved")).toBeTruthy()
    expect(screen.getByText(/Variant default \| count 3/)).toBeTruthy()

    fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
