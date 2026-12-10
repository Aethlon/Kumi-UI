import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LayoutHeader } from "./layout-header"
import { layoutHeaderVariants } from "./layout-header.variants"
import Example from "./examples/layout-header"

describe("LayoutHeader", () => {
  it("renders title, description, meta and actions in a header element", () => {
    const { container } = render(
      <LayoutHeader
        title="Workspace"
        description="Page banner"
        meta="#WS-01"
        actions={<button type="button">Settings</button>}
      >
        <span>leading note</span>
      </LayoutHeader>,
    )

    const root = container.querySelector('[data-slot="layout-header"]')
    expect(root?.tagName).toBe("HEADER")
    expect(screen.getByText("Workspace")).toBeTruthy()
    expect(screen.getByText("Page banner")).toBeTruthy()
    expect(screen.getByText("#WS-01")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Settings" })).toBeTruthy()
    expect(screen.getByText("leading note")).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-header-title"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-header-meta"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-header-actions"]')).toBeTruthy()
  })

  it("omits empty slots and marks sticky mode", () => {
    const { container } = render(<LayoutHeader sticky>plain banner</LayoutHeader>)
    const root = container.querySelector('[data-slot="layout-header"]')

    expect(screen.getByText("plain banner")).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-header-title"]')).toBeNull()
    expect(container.querySelector('[data-slot="layout-header-actions"]')).toBeNull()
    expect(root?.getAttribute("data-sticky")).toBe("true")
    expect(root?.className).toContain("data-[sticky=true]:sticky")
  })

  it("exposes token-only variant maps", () => {
    expect(layoutHeaderVariants({})).toContain("border-border/35")
    expect(layoutHeaderVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(layoutHeaderVariants({ size: "lg" })).toContain("sm:py-5")
  })
})

describe("LayoutHeaderExample", () => {
  it("toggles sticky and hides the dotmatrix meta", () => {
    const { container } = render(<Example />)

    expect(screen.getByText("#WS-01 | 08:42")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Hide header meta" }))
    expect(screen.queryByText("#WS-01 | 08:42")).toBeNull()
    expect(screen.getByText(/Meta hidden/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Sticky" }))
    expect(screen.getByText(/sticky on/)).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-header"]')?.getAttribute("data-sticky")).toBe(
      "true",
    )
  })
})
