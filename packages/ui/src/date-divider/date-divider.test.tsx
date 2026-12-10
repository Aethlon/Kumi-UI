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
})
