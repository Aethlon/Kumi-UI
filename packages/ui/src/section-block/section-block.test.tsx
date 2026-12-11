import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SectionBlock } from "./section-block"
import Example from "./examples/section-block"

describe("SectionBlock", () => {
  it("renders its children in the content area", () => {
    render(<SectionBlock>section body content</SectionBlock>)
    expect(screen.getByText("section body content")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<SectionBlock />)
    expect(container.querySelector('[data-slot="section-block"]')).toBeTruthy()
  })

  it("renders eyebrow, heading, description, and dotmatrix section id", () => {
    render(
      <SectionBlock
        eyebrow="Overview"
        sectionId="01"
        heading="Section heading"
        description="Supporting description copy."
      >
        body
      </SectionBlock>,
    )
    expect(screen.getByText("Overview")).toBeTruthy()
    const heading = screen.getByRole("heading", { level: 2, name: "Section heading" })
    expect(heading).toBeTruthy()
    expect(screen.getByText("Supporting description copy.")).toBeTruthy()
    expect(screen.getByText("01")).toBeTruthy()
  })

  it("applies start alignment classes by default", () => {
    const { container } = render(<SectionBlock heading="Aligned start">body</SectionBlock>)
    const header = container.querySelector('[data-slot="section-block-header"]')
    expect(header?.className).toContain("items-start")
    expect(header?.className).toContain("text-left")
    expect(container.querySelector('[data-slot="section-block"]')?.getAttribute("data-align")).toBe(
      "start",
    )
  })

  it("applies center alignment classes when align is center", () => {
    const { container } = render(
      <SectionBlock align="center" heading="Aligned center">
        body
      </SectionBlock>,
    )
    const header = container.querySelector('[data-slot="section-block-header"]')
    expect(header?.className).toContain("items-center")
    expect(header?.className).toContain("text-center")
    expect(container.querySelector('[data-slot="section-block"]')?.getAttribute("data-align")).toBe(
      "center",
    )
  })

  it("applies the muted surface class and exposes data-surface", () => {
    const { container } = render(
      <SectionBlock surface="muted" heading="Muted surface">
        body
      </SectionBlock>,
    )
    const root = container.querySelector('[data-slot="section-block"]')
    expect(root?.className).toContain("bg-muted/50")
    expect(root?.getAttribute("data-surface")).toBe("muted")
  })

  it("passes the native id through for anchor targets", () => {
    const { container } = render(
      <SectionBlock id="overview" heading="Anchored">
        body
      </SectionBlock>,
    )
    expect(container.querySelector("section#overview")).toBeTruthy()
  })

  it("renders no header chrome when no header props are given", () => {
    const { container } = render(<SectionBlock>only content</SectionBlock>)
    expect(container.querySelector('[data-slot="section-block-header"]')).toBeNull()
    expect(container.querySelector('[data-slot="section-block-content"]')).toBeTruthy()
  })

  it("renders its living example with the default stage", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("heading", { name: "A page section, composed" })).toBeTruthy()
    expect(container.querySelector('[data-slot="section-block"]')?.getAttribute("data-align")).toBe(
      "start",
    )
    expect(screen.getByText(/ALIGN \/ START/)).toBeTruthy()
  })
})
