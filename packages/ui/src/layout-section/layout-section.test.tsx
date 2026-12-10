import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LayoutSection } from "./layout-section"
import { layoutSectionVariants } from "./layout-section.variants"
import Example from "./examples/layout-section"

describe("LayoutSection", () => {
  it("renders a section with title, meta, actions and body slots", () => {
    const { container } = render(
      <LayoutSection
        title="Runs"
        description="Recent executions"
        meta="12 today"
        actions={<button type="button">Toggle</button>}
      >
        <p>section body</p>
      </LayoutSection>,
    )

    const root = container.querySelector('[data-slot="layout-section"]')
    expect(root?.tagName).toBe("SECTION")
    expect(screen.getByText("Runs")).toBeTruthy()
    expect(screen.getByText("Recent executions")).toBeTruthy()
    expect(screen.getByText("12 today")).toBeTruthy()
    expect(screen.getByText("section body")).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-section-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-section-body"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-section-title"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-section-meta"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-section-actions"]')).toBeTruthy()
  })

  it("renders bare content without a header row", () => {
    const { container } = render(<LayoutSection>bare</LayoutSection>)

    expect(screen.getByText("bare")).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-section-header"]')).toBeNull()
  })

  it("exposes token-only variant maps", () => {
    expect(layoutSectionVariants({ variant: "divided" })).toContain("border-border/35")
    expect(layoutSectionVariants({ density: "flush" })).toContain("p-0")
    expect(layoutSectionVariants({ variant: "muted" })).toContain("bg-muted/30")
  })
})

describe("LayoutSectionExample", () => {
  it("collapses the runs section inside a mini page body", () => {
    const { container } = render(<Example />)

    expect(container.querySelector('[data-slot="layout-body"]')?.tagName).toBe("MAIN")
    expect(container.querySelectorAll('[data-slot="layout-section"]').length).toBe(2)

    fireEvent.click(screen.getByRole("button", { name: "Collapse runs section" }))

    expect(screen.getByText("Section collapsed")).toBeTruthy()
    expect(screen.getByText(/Runs collapsed/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Expand runs section" })).toBeTruthy()
  })
})
