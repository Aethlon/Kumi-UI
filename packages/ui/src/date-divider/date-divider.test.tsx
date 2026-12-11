import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DateDivider } from "./date-divider"

describe("DateDivider", () => {
  it("renders the formatted date as a separator", () => {
    render(<DateDivider date="Today" />)
    expect(screen.getByRole("separator", { name: "Today" })).toBeTruthy()
    expect(screen.getByText("Today")).toBeTruthy()
  })

  it("prefers label, then children, over date", () => {
    const { rerender } = render(<DateDivider date="2026-06-10" label="Yesterday" />)
    expect(screen.getByText("Yesterday")).toBeTruthy()

    rerender(
      <DateDivider date="2026-06-10" label="Yesterday">
        Tue, Jun 9
      </DateDivider>,
    )
    expect(screen.getByText("Tue, Jun 9")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<DateDivider date="Today" />)
    expect(container.querySelector('[data-slot="date-divider"]')).toBeTruthy()
  })

  it("keeps long labels inside the row at narrow widths", () => {
    const { container } = render(<DateDivider label="Wednesday, September 30, 2026" />)
    const pill = container.querySelector('[data-slot="date-divider-pill"]')
    expect(pill?.className).toContain("max-w-full")
    expect(pill?.className).toContain("min-w-0")
    expect(pill?.textContent).toContain("September 30")
  })

  it("quiet variant drops the pill fill and the root enters motion-safely", () => {
    const { container } = render(<DateDivider date="Today" variant="quiet" />)
    const root = container.querySelector('[data-slot="date-divider"]')
    const pill = container.querySelector('[data-slot="date-divider-pill"]')
    expect(pill?.className).toContain("bg-transparent")
    expect(root?.className).toContain("motion-safe:s02-dialog-in")
  })

  it("keeps the calendar glyph decorative", () => {
    const { container } = render(<DateDivider date="Today" />)
    const glyph = container.querySelector('[data-slot="date-divider-pill"] svg')
    expect(glyph?.getAttribute("aria-hidden")).toBe("true")
  })
})
