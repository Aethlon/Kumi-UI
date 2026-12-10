import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LayoutPanel } from "./layout-panel"
import {
  layoutPanelBodyVariants,
  layoutPanelVariants,
} from "./layout-panel.variants"
import Example from "./examples/layout-panel"

describe("LayoutPanel", () => {
  it("renders a section with padded header, body and footer rows", () => {
    const { container } = render(
      <LayoutPanel
        title="Runs today"
        description="Executions"
        meta="12 total"
        footer={<span>Live</span>}
        footerMeta="auto-refresh"
        actions={<button type="button">Record</button>}
      >
        <p>panel body</p>
      </LayoutPanel>,
    )

    const root = container.querySelector('[data-slot="layout-panel"]')
    expect(root?.tagName).toBe("SECTION")
    expect(screen.getByText("Runs today")).toBeTruthy()
    expect(screen.getByText("Executions")).toBeTruthy()
    expect(screen.getByText("12 total")).toBeTruthy()
    expect(screen.getByText("panel body")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
    expect(screen.getByText("auto-refresh")).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-panel-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-panel-body"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-panel-footer"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-panel-title"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-panel-footer-meta"]')).toBeTruthy()
  })

  it("omits header and footer rows when no props are given", () => {
    const { container } = render(<LayoutPanel>bare panel</LayoutPanel>)

    expect(screen.getByText("bare panel")).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-panel-header"]')).toBeNull()
    expect(container.querySelector('[data-slot="layout-panel-footer"]')).toBeNull()
  })

  it("stages the header and footer entrances", () => {
    const { container } = render(
      <LayoutPanel title="Runs" footer={<span>Live</span>}>
        body
      </LayoutPanel>,
    )

    expect(container.querySelector('[data-slot="layout-panel-header"]')?.className).toContain(
      "s02-pop-in",
    )
    expect(container.querySelector('[data-slot="layout-panel-footer"]')?.className).toContain(
      "s02-pop-in",
    )
  })

  it("exposes token-only variant maps", () => {
    expect(layoutPanelVariants({})).toContain("rounded-2xl")
    expect(layoutPanelVariants({})).toContain("border-border/35")
    expect(layoutPanelBodyVariants({ size: "sm" })).toContain("p-3")
  })
})

describe("LayoutPanelExample", () => {
  it("records runs inside a mini page body and switches variant", () => {
    const { container } = render(<Example />)

    expect(container.querySelector('[data-slot="layout-body"]')?.tagName).toBe("MAIN")
    expect(screen.queryByText("13 total")).toBeNull()
    expect(screen.getByText("12 total")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Record run" }))
    expect(screen.getByText("13 total")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "muted" }))
    expect(screen.getByText(/Variant muted/)).toBeTruthy()
  })

  it("autoplays only when motion is allowed and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")

    // The shared test setup reports prefers-reduced-motion, so the loop parks.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
