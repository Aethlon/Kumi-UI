import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { SectionHeader } from "./section-header"
import { sectionHeaderVariants } from "./section-header.variants"

afterEach(cleanup)

describe("SectionHeader", () => {
  it("renders an h2 by default with eyebrow, description, meta and actions", () => {
    render(
      <SectionHeader
        eyebrow="Activity"
        title="Recent runs"
        description="The last seven days."
        meta="42 RUNS - UPDATED 08:42"
        actions={<button type="button">View all</button>}
      />,
    )
    expect(screen.getByRole("heading", { level: 2, name: "Recent runs" })).toBeTruthy()
    expect(screen.getByText("Activity")).toBeTruthy()
    expect(screen.getByText("The last seven days.")).toBeTruthy()
    expect(screen.getByText("42 RUNS - UPDATED 08:42")).toBeTruthy()
    expect(screen.getByRole("button", { name: "View all" })).toBeTruthy()
  })

  it("honours headingLevel 3 and size", () => {
    render(
      <SectionHeader headingLevel={3} size="lg" title="Nested section" />,
    )
    const heading = screen.getByRole("heading", { level: 3, name: "Nested section" })
    expect(heading.className).toContain("text-2xl")
  })

  it("renders children slot", () => {
    render(
      <SectionHeader title="Usage">
        <div>Filters</div>
      </SectionHeader>,
    )
    expect(screen.getByText("Filters")).toBeTruthy()
    expect(document.querySelector('[data-slot="section-header-content"]')).toBeTruthy()
  })

  it("surfaces map to token classes", () => {
    expect(sectionHeaderVariants({ surface: "card" })).toContain("border-border/35")
    expect(sectionHeaderVariants({ surface: "card" })).toContain("bg-card")
    expect(sectionHeaderVariants({ surface: "muted" })).toContain("bg-muted/50")
  })
})
