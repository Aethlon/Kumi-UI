import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FrameSection } from "./frame-section"
import { frameSectionVariants } from "./frame-section.variants"
import Example from "./examples/frame-section"

describe("FrameSection", () => {
  it("renders a section with title, meta, actions and body slots", () => {
    const { container } = render(
      <FrameSection
        title="Runs"
        description="Recent executions"
        meta="12 today"
        actions={<button type="button">Toggle</button>}
      >
        <p>section body</p>
      </FrameSection>,
    )

    const root = container.querySelector('[data-slot="frame-section"]')
    expect(root?.tagName).toBe("SECTION")
    expect(screen.getByText("Runs")).toBeTruthy()
    expect(screen.getByText("Recent executions")).toBeTruthy()
    expect(screen.getByText("12 today")).toBeTruthy()
    expect(screen.getByText("section body")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-section-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-section-body"]')).toBeTruthy()
  })

  it("renders bare content without a header row", () => {
    const { container } = render(<FrameSection>bare</FrameSection>)

    expect(screen.getByText("bare")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-section-header"]')).toBeNull()
  })

  it("exposes token-only variant maps", () => {
    expect(frameSectionVariants({ variant: "divided" })).toContain("border-border/35")
    expect(frameSectionVariants({ density: "flush" })).toContain("p-0")
    expect(frameSectionVariants({ variant: "muted" })).toContain("bg-muted/30")
  })
})

describe("FrameSectionExample", () => {
  it("collapses and expands the runs section", () => {
    render(<Example />)

    fireEvent.click(screen.getByRole("button", { name: "Collapse runs section" }))

    expect(screen.getByText("Section collapsed")).toBeTruthy()
    expect(screen.getByText(/Runs collapsed/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Expand runs section" })).toBeTruthy()
  })
})
