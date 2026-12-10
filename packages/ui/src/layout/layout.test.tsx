import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Layout } from "./layout"
import { layoutMainVariants, layoutVariants } from "./layout.variants"
import Example from "./examples/layout"

describe("Layout", () => {
  it("renders header, sidebar, main, aside and footer regions", () => {
    const { container } = render(
      <Layout
        header={<span>Top bar</span>}
        sidebar={<span>Side nav</span>}
        aside={<span>Detail</span>}
        footer={<span>Bottom meta</span>}
      >
        <p>Main content</p>
      </Layout>,
    )
    expect(container.querySelector('[data-slot="layout-header"]')?.tagName).toBe("HEADER")
    expect(container.querySelector('[data-slot="layout-sidebar"]')?.tagName).toBe("ASIDE")
    expect(container.querySelector('[data-slot="layout-main"]')?.tagName).toBe("MAIN")
    expect(container.querySelector('[data-slot="layout-aside"]')?.tagName).toBe("ASIDE")
    expect(container.querySelector('[data-slot="layout-footer"]')?.tagName).toBe("FOOTER")
    expect(screen.getByText("Main content")).toBeTruthy()
    expect(screen.getByText("Side nav")).toBeTruthy()
  })

  it("places the sidebar after main for sidebar-right", () => {
    const { container } = render(
      <Layout arrangement="sidebar-right" sidebar={<span>Right rail</span>}>
        <p>Body</p>
      </Layout>,
    )
    const root = container.querySelector('[data-slot="layout"]')
    expect(root?.getAttribute("data-arrangement")).toBe("sidebar-right")
    const columns = container.querySelector('[data-slot="layout-columns"]')
    const order = Array.from(columns?.children ?? []).map((el) =>
      el.getAttribute("data-slot"),
    )
    expect(order.indexOf("layout-main")).toBeLessThan(order.indexOf("layout-sidebar"))
  })

  it("omits regions that are not given", () => {
    const { container } = render(<Layout>only main</Layout>)
    expect(container.querySelector('[data-slot="layout-header"]')).toBeNull()
    expect(container.querySelector('[data-slot="layout-sidebar"]')).toBeNull()
    expect(screen.getByText("only main")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(layoutVariants({ variant: "bordered" })).toContain("rounded-2xl")
    expect(layoutVariants({ variant: "bordered" })).toContain("border-border/35")
    expect(layoutMainVariants({ size: "sm" })).toContain("p-3")
  })
})

describe("LayoutExample", () => {
  it("switches arrangement and toggles the sidebar slot", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "sidebar-right" }))
    expect(screen.getByText(/Arrangement sidebar-right/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Sidebar on/ }))
    expect(screen.getByText(/sidebar off/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Border on/ }))
    expect(screen.getByRole("button", { name: /Border off/ })).toBeTruthy()
  })
})
